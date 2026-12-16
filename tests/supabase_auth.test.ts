import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, describe, it } from 'node:test';
import {
  CYCLEA_MOBILE_CALLBACK_URI,
  SUPABASE_PROJECT_REF,
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
} from '../src/shared/supabaseConfig.ts';
import { translateSupabaseError } from '../src/services/supabaseData.ts';
import { handleMobileAuthCallbackUrl } from '../src/services/mobileSupabaseAuth.ts';
import { createCycleaApp } from '../server.ts';

describe('CYCLEA — Supabase Auth Config & Error Translation', () => {
  it('targets exclusively project huvklixdrufgvmnhsmum with publishable key only', () => {
    assert.equal(SUPABASE_PROJECT_REF, 'huvklixdrufgvmnhsmum');
    assert.equal(SUPABASE_URL, 'https://huvklixdrufgvmnhsmum.supabase.co');
    assert.ok(SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_'));
    assert.equal(CYCLEA_MOBILE_CALLBACK_URI, 'cyclea://auth/callback');
  });

  it('contains zero service_role or private API secrets in client src/', () => {
    const walk = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      const files: string[] = [];
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) files.push(...walk(full));
        else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) files.push(full);
      }
      return files;
    };

    const clientFiles = walk(path.resolve(process.cwd(), 'src'));
    for (const file of clientFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert.ok(
        !content.includes('service_role'),
        `Forbidden service_role reference in client file: ${file}`
      );
      assert.ok(
        !content.includes('sb_secret_'),
        `Forbidden sb_secret_ reference in client file: ${file}`
      );
      assert.ok(
        !content.includes('GEMINI_API_KEY'),
        `Forbidden GEMINI_API_KEY reference in client file: ${file}`
      );
    }
  });

  it('translates Supabase Auth & RLS error codes cleanly into French messages', () => {
    const invalidCreds = translateSupabaseError(
      { message: 'Invalid login credentials', code: 'invalid_credentials' },
      'Erreur'
    );
    assert.equal(invalidCreds.status, 401);
    assert.match(invalidCreds.message, /incorrect/i);

    const unconfirmed = translateSupabaseError(
      { message: 'Email not confirmed', code: 'email_not_confirmed' },
      'Erreur'
    );
    assert.equal(unconfirmed.status, 403);
    assert.equal(unconfirmed.code, 'email_not_confirmed');

    const conflict = translateSupabaseError(
      { message: 'User already registered', code: 'user_already_exists' },
      'Erreur'
    );
    assert.equal(conflict.status, 409);

    const rlsDenied = translateSupabaseError(
      { message: 'permission denied for table profiles', code: '42501' },
      'Erreur'
    );
    assert.equal(rlsDenied.status, 403);
  });

  it('handles Expo deep-link OAuth error/cancellation callbacks cleanly', async () => {
    const fakeClient = { auth: {} } as never;
    const cancelled = await handleMobileAuthCallbackUrl(
      fakeClient,
      'cyclea://auth/callback?error=access_denied&error_description=User+cancelled'
    );
    assert.equal(cancelled.session, null);
    assert.match(cancelled.errorMessage || '', /annul/i);
  });
});

describe('CYCLEA — Server Supabase JWT Verification Guard', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cyclea-sb-guard-'));
  const app = createCycleaApp({ dataDir: tmpDir });
  const server = app.listen(0);
  const address = server.address();
  const baseUrl =
    typeof address === 'object' && address ? `http://127.0.0.1:${address.port}` : '';

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('rejects unauthenticated and forged Supabase-shaped JWT requests with 401', async () => {
    const noAuth = await fetch(`${baseUrl}/api/madova/state`);
    assert.equal(noAuth.status, 401);

    const forgedJwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJmYWtlIn0.invalid_sig';
    const badRes = await fetch(`${baseUrl}/api/madova/state`, {
      headers: { Authorization: `Bearer ${forgedJwt}` },
    });
    assert.equal(badRes.status, 401);
  });
});
