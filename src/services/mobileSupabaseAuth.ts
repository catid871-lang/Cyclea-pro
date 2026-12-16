import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js';
import {
  CYCLEA_MOBILE_CALLBACK_URI,
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
} from '../shared/supabaseConfig';

/**
 * Mobile Expo SecureStore contract (compatible with expo-secure-store).
 * Pass SecureStore.{getItemAsync,setItemAsync,deleteItemAsync} from the Expo app.
 */
export interface MobileSecureStorageAdapter {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
}

/**
 * Creates the Supabase client configured for Expo React Native using SecureStore
 * and PKCE deep-link flow (`cyclea://auth/callback`).
 */
export function createExpoSupabaseClient(
  storage: MobileSecureStorageAdapter,
  options?: { url?: string; publishableKey?: string }
): SupabaseClient {
  const url = (options?.url || SUPABASE_URL).trim();
  const key = (options?.publishableKey || SUPABASE_PUBLISHABLE_KEY).trim();

  return createClient(url, key, {
    auth: {
      storage,
      flowType: 'pkce',
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      storageKey: 'cyclea_expo_supabase_auth',
    },
  });
}

export interface MobileOAuthBrowserLauncher {
  openAuthSessionAsync: (
    authUrl: string,
    redirectUrl: string
  ) => Promise<{ type: 'success' | 'cancel' | 'dismiss' | 'locked'; url?: string }>;
}

/**
 * Exchanges or restores a Supabase session from an Expo deep link callback URL:
 * e.g. `cyclea://auth/callback?code=...` or `cyclea://auth/callback#access_token=...`
 */
export async function handleMobileAuthCallbackUrl(
  client: SupabaseClient,
  callbackUrl: string
): Promise<{ session: Session | null; isRecovery: boolean; errorMessage: string | null }> {
  const parsed = new URL(callbackUrl);
  const hashRaw = parsed.hash.startsWith('#') ? parsed.hash.slice(1) : parsed.hash;
  const hashParams = new URLSearchParams(hashRaw);

  const err = parsed.searchParams.get('error') || hashParams.get('error');
  const errDesc =
    parsed.searchParams.get('error_description') || hashParams.get('error_description');
  const type = parsed.searchParams.get('type') || hashParams.get('type');

  if (err) {
    return {
      session: null,
      isRecovery: type === 'recovery',
      errorMessage:
        err === 'access_denied'
          ? 'Connexion avec Google annulée.'
          : decodeURIComponent((errDesc || err).replace(/\+/g, ' ')),
    };
  }

  const code = parsed.searchParams.get('code');
  if (code) {
    const { data, error } = await client.auth.exchangeCodeForSession(code);
    if (error) {
      return {
        session: null,
        isRecovery: type === 'recovery',
        errorMessage: error.message,
      };
    }
    return {
      session: data.session,
      isRecovery: type === 'recovery',
      errorMessage: null,
    };
  }

  const accessToken = hashParams.get('access_token');
  const refreshToken = hashParams.get('refresh_token');
  if (accessToken && refreshToken) {
    const { data, error } = await client.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    if (error) {
      return {
        session: null,
        isRecovery: type === 'recovery',
        errorMessage: error.message,
      };
    }
    return {
      session: data.session,
      isRecovery: type === 'recovery',
      errorMessage: null,
    };
  }

  return {
    session: null,
    isRecovery: type === 'recovery',
    errorMessage: 'Paramètres de session absents de l’URL de retour.',
  };
}

/**
 * Initiates Google OAuth on Expo Android/iOS using WebBrowser.openAuthSessionAsync
 * and the `cyclea://auth/callback` deep-link redirect.
 */
export async function signInWithGoogleMobile(params: {
  client: SupabaseClient;
  browser: MobileOAuthBrowserLauncher;
  redirectTo?: string;
}): Promise<{ session: Session | null; cancelled: boolean }> {
  const redirectTo = params.redirectTo || CYCLEA_MOBILE_CALLBACK_URI;
  const { data, error } = await params.client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      skipBrowserRedirect: true,
      queryParams: {
        prompt: 'select_account',
      },
    },
  });

  if (error) throw error;
  if (!data?.url) {
    throw new Error('URL Google OAuth indisponible.');
  }

  const result = await params.browser.openAuthSessionAsync(data.url, redirectTo);
  if (result.type === 'cancel' || result.type === 'dismiss') {
    return { session: null, cancelled: true };
  }
  if (result.type !== 'success' || !result.url) {
    throw new Error('Authentification Google interrompue sur cet appareil.');
  }

  const exchanged = await handleMobileAuthCallbackUrl(params.client, result.url);
  if (exchanged.errorMessage) {
    throw new Error(exchanged.errorMessage);
  }
  return { session: exchanged.session, cancelled: false };
}
