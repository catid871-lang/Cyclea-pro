import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { createCycleaApp } from '../server.ts';
import {
  registerSchema,
  cycleProfileSchema,
  finalSetupSchema,
} from '../src/shared/validation.ts';

describe('CYCLEA Validation Schemas', () => {
  it('rejects weak passwords and missing privacy consent', () => {
    const res = registerSchema.safeParse({
      firstName: 'Camille',
      email: 'camille@cyclea.fr',
      password: 'weak',
      confirmPassword: 'weak',
      acceptedPrivacy: false,
    });
    assert.equal(res.success, false);
  });

  it('accepts valid registration data', () => {
    const res = registerSchema.safeParse({
      firstName: 'Camille',
      email: 'Camille@Cyclea.fr',
      password: 'Password123',
      confirmPassword: 'Password123',
      acceptedPrivacy: true,
    });
    assert.equal(res.success, true);
    if (res.success) {
      assert.equal(res.data.email, 'camille@cyclea.fr');
    }
  });

  it('allows deferring optional cycle profile fields', () => {
    const res = cycleProfileSchema.safeParse({
      goal: 'later',
      deferLastPeriodDate: true,
      lastPeriodDate: '',
      deferCycleLength: true,
      cycleLengthDays: null,
      deferPeriodLength: true,
      periodLengthDays: null,
      regularity: 'unknown',
      deferredAll: true,
    });
    assert.equal(res.success, true);
  });

  it('requires healthDataConsentConfirmed in final setup', () => {
    const res = finalSetupSchema.safeParse({
      themeMode: 'dark',
      notificationsEnabled: false,
      notificationPermission: 'default',
      reminderTime: '09:00',
      biometricLockEnabled: false,
      biometricAvailable: false,
      localDraftSyncEnabled: true,
      healthDataConsentConfirmed: false,
    });
    assert.equal(res.success, false);
  });
});

describe('CYCLEA Auth & Onboarding API', () => {
  let tempDir: string;
  let server: Server;
  let baseUrl: string;
  let issuedToken: string;

  before(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cyclea-test-'));
    const app = createCycleaApp({ dataDir: tempDir });
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => resolve());
    });
    const addr = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('registers, authenticates, persists cycle preferences, exports, and logs out', async () => {
    // 1. Health check
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);

    // 2. Register user
    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Léa',
        email: 'lea@cyclea.fr',
        password: 'Cyclea2026',
        confirmPassword: 'Cyclea2026',
        acceptedPrivacy: true,
      }),
    });
    assert.equal(regRes.status, 201);
    const regBody = (await regRes.json()) as { token: string; user: { firstName: string } };
    assert.ok(regBody.token);
    assert.equal(regBody.user.firstName, 'Léa');
    issuedToken = regBody.token;

    // 3. Reject duplicate email
    const dupRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Léa',
        email: 'lea@cyclea.fr',
        password: 'Cyclea2026',
        confirmPassword: 'Cyclea2026',
        acceptedPrivacy: true,
      }),
    });
    assert.equal(dupRes.status, 409);

    // 4. Reject bad password on login
    const badLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'lea@cyclea.fr',
        password: 'WrongPassword1',
      }),
    });
    assert.equal(badLogin.status, 401);

    // 5. Save cycle personalization (with deferred fields)
    const profRes = await fetch(`${baseUrl}/api/onboarding/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${issuedToken}`,
      },
      body: JSON.stringify({
        goal: 'understand_cycle',
        deferLastPeriodDate: true,
        lastPeriodDate: '',
        deferCycleLength: false,
        cycleLengthDays: 29,
        deferPeriodLength: false,
        periodLengthDays: 5,
        regularity: 'regular',
        deferredAll: false,
      }),
    });
    assert.equal(profRes.status, 200);

    // 6. Complete final setup
    const compRes = await fetch(`${baseUrl}/api/onboarding/complete`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${issuedToken}`,
      },
      body: JSON.stringify({
        themeMode: 'dark',
        notificationsEnabled: false,
        notificationPermission: 'default',
        reminderTime: '09:00',
        biometricLockEnabled: false,
        biometricAvailable: false,
        localDraftSyncEnabled: true,
        healthDataConsentConfirmed: true,
      }),
    });
    assert.equal(compRes.status, 200);
    const compBody = (await compRes.json()) as {
      user: { onboardingCompleted: boolean; cycleProfile: { cycleLengthDays: number } };
    };
    assert.equal(compBody.user.onboardingCompleted, true);
    assert.equal(compBody.user.cycleProfile.cycleLengthDays, 29);

    // 7. Export JSON
    const expRes = await fetch(`${baseUrl}/api/onboarding/export`, {
      headers: { Authorization: `Bearer ${issuedToken}` },
    });
    assert.equal(expRes.status, 200);

    // 8. Forgot password returns non-enumerating confirmation
    const forgotRes = await fetch(`${baseUrl}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'unknown@cyclea.fr' }),
    });
    assert.equal(forgotRes.status, 200);

    // 9. Logout revokes Bearer token
    const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${issuedToken}` },
    });
    assert.equal(logoutRes.status, 200);

    const afterLogout = await fetch(`${baseUrl}/api/auth/session`, {
      headers: { Authorization: `Bearer ${issuedToken}` },
    });
    assert.equal(afterLogout.status, 401);
  });
});
