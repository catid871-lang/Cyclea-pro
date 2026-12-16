import { createClient, type AuthChangeEvent, type Session } from '@supabase/supabase-js';
import {
  resolveWebAuthRedirectUrl,
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
} from '../shared/supabaseConfig';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    flowType: 'pkce',
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: 'cyclea_supabase_auth',
  },
});

export interface OAuthCallbackInspectResult {
  errorMessage: string | null;
  isRecoveryUrl: boolean;
  hasAuthParams: boolean;
}

/**
 * Inspects current URL query/hash for OAuth errors, cancellations, or recovery tokens
 * without wiping PKCE `code` before Supabase client finishes exchanging it.
 */
export function inspectAuthCallbackUrl(): OAuthCallbackInspectResult {
  if (typeof window === 'undefined') {
    return { errorMessage: null, isRecoveryUrl: false, hasAuthParams: false };
  }

  const searchParams = new URLSearchParams(window.location.search);
  const hashRaw = window.location.hash.startsWith('#')
    ? window.location.hash.slice(1)
    : window.location.hash;
  const hashParams = new URLSearchParams(hashRaw);

  const error = searchParams.get('error') || hashParams.get('error');
  const errorCode = searchParams.get('error_code') || hashParams.get('error_code');
  const errorDescription =
    searchParams.get('error_description') || hashParams.get('error_description');
  const type = searchParams.get('type') || hashParams.get('type');
  const hasCode = searchParams.has('code');
  const hasAccessToken = hashParams.has('access_token');

  if (error) {
    const desc = (errorDescription || '').toLowerCase();
    let friendly = 'La connexion avec Google n’a pas pu aboutir. Veuillez réessayer.';
    if (error === 'access_denied' || desc.includes('cancel') || desc.includes('denied')) {
      friendly = 'Connexion avec Google annulée. Vous pouvez réessayer ou utiliser votre e-mail.';
    } else if (errorCode === 'otp_expired' || desc.includes('expired')) {
      friendly = 'Ce lien de vérification a expiré. Veuillez demander un nouveau lien.';
    } else if (errorDescription) {
      friendly = decodeURIComponent(errorDescription.replace(/\+/g, ' '));
    }

    return {
      errorMessage: friendly,
      isRecoveryUrl: type === 'recovery',
      hasAuthParams: true,
    };
  }

  return {
    errorMessage: null,
    isRecoveryUrl: type === 'recovery',
    hasAuthParams: hasCode || hasAccessToken || type === 'recovery',
  };
}

/**
 * Strips auth callback parameters from browser address bar after Supabase processes them.
 */
export function cleanAuthCallbackUrl(): void {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  const url = new URL(window.location.href);
  const authKeys = [
    'code',
    'state',
    'error',
    'error_code',
    'error_description',
    'type',
    'token_hash',
  ];
  let changed = false;
  for (const key of authKeys) {
    if (url.searchParams.has(key)) {
      url.searchParams.delete(key);
      changed = true;
    }
  }
  if (
    url.hash &&
    (url.hash.includes('access_token=') ||
      url.hash.includes('error=') ||
      url.hash.includes('type=recovery'))
  ) {
    url.hash = '';
    changed = true;
  }
  if (changed) {
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState({}, document.title, nextUrl || '/');
  }
}

export async function startGoogleOAuthWeb(): Promise<void> {
  const redirectTo = resolveWebAuthRedirectUrl();
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: {
        prompt: 'select_account',
      },
    },
  });

  if (error) {
    throw error;
  }
}

export function subscribeToSupabaseAuth(
  callback: (event: AuthChangeEvent, session: Session | null) => void
) {
  return supabase.auth.onAuthStateChange(callback);
}
