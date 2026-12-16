// CYCLEA — Shared Supabase Configuration (Web Vite + Mobile Expo)
// Strictly public client parameters (URL + Publishable Key only).
// NEVER store or reference privileged admin keys or private secrets in client code.

export const SUPABASE_PROJECT_REF = 'huvklixdrufgvmnhsmum';
const DEFAULT_SUPABASE_URL = 'https://huvklixdrufgvmnhsmum.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_l8LWvtr0Mw8OFNCAVWJTzg_lsbeCmBe';

function readViteOrProcessEnv(): { url: string; publishableKey: string } {
  // Static property reads allow Vite to inline VITE_* variables at build time,
  // while process.env.* supports Expo (EXPO_PUBLIC_*) and Node SSR/server routes.
  let viteUrl: string | undefined;
  let viteKey: string | undefined;
  try {
    viteUrl = import.meta.env?.VITE_SUPABASE_URL;
    viteKey = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY;
  } catch {
    // Ignore when import.meta.env is unavailable
  }

  let nodeUrl: string | undefined;
  let nodeKey: string | undefined;
  if (typeof process !== 'undefined' && process.env) {
    nodeUrl =
      process.env.EXPO_PUBLIC_SUPABASE_URL ||
      process.env.VITE_SUPABASE_URL ||
      process.env.SUPABASE_URL;
    nodeKey =
      process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY;
  }

  const url = (viteUrl || nodeUrl || DEFAULT_SUPABASE_URL).trim();
  const publishableKey = (viteKey || nodeKey || DEFAULT_SUPABASE_PUBLISHABLE_KEY).trim();

  return { url, publishableKey };
}

export const { url: SUPABASE_URL, publishableKey: SUPABASE_PUBLISHABLE_KEY } =
  readViteOrProcessEnv();

export const CYCLEA_MOBILE_SCHEME = 'cyclea';
export const CYCLEA_MOBILE_CALLBACK_URI = 'cyclea://auth/callback';

export function resolveWebAuthRedirectUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/`;
  }
  return DEFAULT_SUPABASE_URL;
}

export function resolveMobileAuthRedirectUrl(): string {
  return CYCLEA_MOBILE_CALLBACK_URI;
}
