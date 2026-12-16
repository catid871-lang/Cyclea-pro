import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, describe, it } from 'node:test';
import { createClient } from '@supabase/supabase-js';
import {
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
} from '../src/shared/supabaseConfig.ts';

// Install an in-memory localStorage BEFORE importing src/lib/supabase.ts so Supabase Auth
// persists the real session identically to closing and reopening the web app.
const openedChannels: BroadcastChannel[] = [];
const OrigBroadcastChannel = globalThis.BroadcastChannel;
if (typeof OrigBroadcastChannel === 'function') {
  globalThis.BroadcastChannel = class extends OrigBroadcastChannel {
    constructor(name: string) {
      super(name);
      openedChannels.push(this);
    }
  } as unknown as typeof BroadcastChannel;
}

const backingStore = new Map<string, string>();
const memoryStorage: Storage = {
  get length() {
    return backingStore.size;
  },
  clear() {
    backingStore.clear();
  },
  getItem(key: string) {
    return backingStore.has(key) ? backingStore.get(key)! : null;
  },
  key(index: number) {
    return Array.from(backingStore.keys())[index] ?? null;
  },
  removeItem(key: string) {
    backingStore.delete(key);
  },
  setItem(key: string, value: string) {
    backingStore.set(key, String(value));
  },
};

Object.defineProperty(globalThis, 'localStorage', {
  value: memoryStorage,
  configurable: true,
  writable: true,
});
Object.defineProperty(globalThis, 'window', {
  value: {
    localStorage: memoryStorage,
    location: { origin: 'http://localhost:3000', pathname: '/', search: '', hash: '', href: 'http://localhost:3000/' },
  },
  configurable: true,
  writable: true,
});
Object.defineProperty(globalThis, 'document', {
  value: {},
  configurable: true,
  writable: true,
});

after(() => {
  for (const ch of openedChannels) {
    try {
      ch.close();
    } catch {
      // Ignore
    }
  }
});

describe('CYCLEA — Parcours d’inscription direct sans confirmation e-mail ni OTP', () => {
  it('supprime toute étape de confirmation e-mail / OTP dans le code client et affiche le message d’accueil sur Ce mois', () => {
    const read = (rel: string) => fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');

    const signUpCode = read('src/screens/SignUpScreen.tsx');
    const loginCode = read('src/screens/LoginScreen.tsx');
    const contextCode = read('src/context/OnboardingContext.tsx');
    const ceMoisCode = read('src/screens/app/CeMoisTab.tsx');
    const sbDataCode = read('src/services/supabaseData.ts');

    assert.ok(!signUpCode.includes('confirmationEmail'));
    assert.ok(!signUpCode.includes('Vérifiez votre boîte'));
    assert.ok(!signUpCode.includes('resendConfirmation'));
    assert.ok(!loginCode.includes('resendConfirmation'));
    assert.ok(!contextCode.includes('requiresEmailConfirmation'));
    assert.ok(!contextCode.includes('resendConfirmationEmail'));
    assert.ok(contextCode.includes('Votre compte est prêt. Bienvenue sur Cyclea.'));
    assert.ok(contextCode.includes('forceMainApp: true'));
    assert.ok(ceMoisCode.includes('welcomeBanner'));
    assert.ok(!sbDataCode.includes('requiresEmailConfirmation'));
    assert.ok(!sbDataCode.includes('resendConfirmationEmail'));
    // Ensure signUpWithEmail does not configure emailRedirectTo
    const signUpBlock = sbDataCode.slice(
      sbDataCode.indexOf('async signUpWithEmail'),
      sbDataCode.indexOf('async loginWithEmail')
    );
    assert.ok(!signUpBlock.includes('emailRedirectTo'));
  });

  it('traduit proprement les erreurs réseau, mot de passe invalide et adresse déjà utilisée', async () => {
    const { translateSupabaseError } = await import('../src/services/supabaseData.ts');

    const netErr = translateSupabaseError(new TypeError('Failed to fetch'), 'Erreur');
    assert.equal(netErr.status, 503);
    assert.equal(netErr.code, 'network_unavailable');
    assert.match(netErr.message, /réseau indisponible/i);

    const dupErr = translateSupabaseError(
      { message: 'User already registered', code: 'user_already_exists' },
      'Erreur'
    );
    assert.equal(dupErr.status, 409);
    assert.match(dupErr.message, /existe déjà/i);

    const weakErr = translateSupabaseError(
      { message: 'Password should be at least 6 characters', code: 'weak_password' },
      'Erreur'
    );
    assert.equal(weakErr.status, 400);
    assert.match(weakErr.message, /mot de passe/i);
  });

  it('exécute les 6 tests obligatoires en direct contre Supabase Auth + public.profiles', async () => {
    const { supabase } = await import('../src/lib/supabase.ts');
    const { supabaseAuthService, fetchSupabaseUserProfile, SupabaseServiceError } = await import(
      '../src/services/supabaseData.ts'
    );

    const uniqueSuffix = `${Date.now()}.${Math.floor(Math.random() * 10000)}`;
    const testEmail = `cyclea.direct.${uniqueSuffix}@example.com`;
    const testPassword = 'CycleaDirect2026!';

    // 1 & 6. Inscription avec un nouvel e-mail sans lien ni code OTP
    const signupRes = await supabaseAuthService.signUpWithEmail({
      firstName: 'Amina',
      email: testEmail,
      password: testPassword,
      confirmPassword: testPassword,
      acceptedPrivacy: true,
    });

    assert.equal(signupRes.email, testEmail);
    assert.ok(signupRes.token.length > 20, 'Un jeton de session Supabase doit être retourné');
    assert.equal(signupRes.user.firstName, 'Amina');
    assert.equal(signupRes.user.onboardingCompleted, true);

    // 2. Connexion automatique après inscription + initialisation public.profiles sous auth.uid() RLS
    const { data: activeSessionData } = await supabase.auth.getSession();
    assert.ok(activeSessionData.session, 'La session Supabase doit être immédiatement active');
    assert.equal(activeSessionData.session.user.id, signupRes.user.id);

    const { data: profileRow, error: profileErr } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', signupRes.user.id)
      .maybeSingle();
    assert.equal(profileErr, null);
    assert.ok(profileRow, 'Le profil public.profiles doit exister pour auth.uid()');
    assert.equal(profileRow.display_name, 'Amina');
    assert.equal(profileRow.locale, 'fr');

    const { data: notifRow, error: notifErr } = await supabase
      .from('notification_settings')
      .select('*')
      .eq('user_id', signupRes.user.id)
      .maybeSingle();
    assert.equal(notifErr, null);
    assert.ok(notifRow, 'Les préférences de notification associées doivent être initialisées');

    const { data: madovaRow, error: madovaErr } = await supabase
      .from('madova_preferences')
      .select('*')
      .eq('user_id', signupRes.user.id)
      .maybeSingle();
    assert.equal(madovaErr, null);
    assert.ok(madovaRow, 'Les préférences Madova associées doivent être initialisées');

    // 3. Fermeture et réouverture de l'application : session conservée depuis le stockage persistant
    const rawStoredSession = memoryStorage.getItem('cyclea_supabase_auth');
    assert.ok(rawStoredSession, 'La session doit être persistée dans cyclea_supabase_auth');

    const reopenedClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        flowType: 'pkce',
        persistSession: true,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        storageKey: 'cyclea_supabase_auth',
        storage: memoryStorage,
      },
    });
    try {
      const { data: restoredData, error: restoreErr } = await reopenedClient.auth.getSession();
      assert.equal(restoreErr, null);
      assert.ok(restoredData.session, 'La session doit être restaurée à la réouverture');
      assert.equal(restoredData.session.user.id, signupRes.user.id);

      const restoredProfile = await fetchSupabaseUserProfile(restoredData.session.user);
      assert.equal(restoredProfile.onboardingCompleted, true);
      assert.equal(restoredProfile.firstName, 'Amina');

      // 4. Connexion avec un compte existant (après déconnexion)
      await supabaseAuthService.signOut();
      const { data: afterLogout } = await supabase.auth.getSession();
      assert.equal(afterLogout.session, null);

      const loginRes = await supabaseAuthService.loginWithEmail({
        email: testEmail,
        password: testPassword,
      });
      assert.equal(loginRes.user.id, signupRes.user.id);
      assert.equal(loginRes.user.email, testEmail);
      assert.ok(loginRes.token.length > 20);

      // 5. Tentative d'inscription avec un e-mail déjà utilisé
      await assert.rejects(
        () =>
          supabaseAuthService.signUpWithEmail({
            firstName: 'Amina',
            email: testEmail,
            password: testPassword,
            confirmPassword: testPassword,
            acceptedPrivacy: true,
          }),
        (err: unknown) => {
          assert.ok(err instanceof SupabaseServiceError);
          assert.equal(err.status, 409);
          assert.equal(err.code, 'user_already_exists');
          return true;
        }
      );

      // Clean client session after test
      await supabaseAuthService.signOut();
    } finally {
      await supabase.auth.stopAutoRefresh();
      await reopenedClient.auth.stopAutoRefresh();
    }
  });
});
