import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { createCycleaApp } from '../server.ts';
import {
  accountProfileUpdateSchema,
  appearanceSettingsSchema,
  localeSettingsSchema,
  notificationsSettingsSchema,
  privacyConsentsSchema,
} from '../src/shared/validation.ts';

describe('CYCLEA Paramètres — Schemas & Security Validation', () => {
  it('accepts safe raster avatar data URLs and rejects SVG / script payloads', () => {
    const valid = accountProfileUpdateSchema.safeParse({
      firstName: 'Camille',
      lastName: 'Laurent',
      birthDate: '1994-05-12',
      avatarDataUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRg==',
      email: 'camille@cyclea.fr',
    });
    assert.equal(valid.success, true);

    const svgAttack = accountProfileUpdateSchema.safeParse({
      firstName: 'Camille',
      avatarDataUrl: 'data:image/svg+xml;base64,PHN2Zy8+',
      email: 'camille@cyclea.fr',
    });
    assert.equal(svgAttack.success, false);
  });

  it('validates appearance, locale, notification, and privacy consent schemas', () => {
    assert.equal(
      appearanceSettingsSchema.safeParse({
        themeMode: 'dark',
        textScale: 'large',
        reducedMotion: true,
        highContrast: false,
      }).success,
      true
    );

    assert.equal(
      localeSettingsSchema.safeParse({
        language: 'en',
        dateFormat: 'yyyy-mm-dd',
        timeFormat: '12h',
      }).success,
      true
    );

    assert.equal(
      notificationsSettingsSchema.safeParse({
        notificationsEnabled: true,
        notificationPermission: 'granted',
        reminderTime: '08:30',
        periodReminder: true,
        periodReminderDaysBefore: 3,
        dailyTrackingReminder: true,
        madovaReminder: false,
        lessonReminder: true,
      }).success,
      true
    );

    assert.equal(
      privacyConsentsSchema.safeParse({
        localDraftSyncEnabled: false,
        productImprovementOptIn: false,
      }).success,
      true
    );
  });
});

describe('CYCLEA Paramètres — Control Center API Lifecycle', () => {
  let tempDir: string;
  let server: Server;
  let baseUrl: string;
  let tokenA: string;
  let tokenB: string;
  const capturedSystemPrompts: string[] = [];

  before(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cyclea-settings-'));
    const app = createCycleaApp({
      dataDir: tempDir,
      madovaGenerator: async ({ systemInstruction }) => {
        capturedSystemPrompts.push(systemInstruction);
        return 'Réponse Madova personnalisée.';
      },
    });
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => resolve());
    });
    const addr = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${addr.port}`;

    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Nora',
        email: 'nora@cyclea.fr',
        password: 'Password2026',
        confirmPassword: 'Password2026',
        acceptedPrivacy: true,
      }),
    });
    const regJson = (await regRes.json()) as { token: string };
    tokenA = regJson.token;

    // Second login creates a second active session
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Android 14; Mobile)',
      },
      body: JSON.stringify({
        email: 'nora@cyclea.fr',
        password: 'Password2026',
      }),
    });
    const loginJson = (await loginRes.json()) as { token: string };
    tokenB = loginJson.token;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('updates extended profile fields (lastName, birthDate, avatarDataUrl) and persists them', async () => {
    const res = await fetch(`${baseUrl}/api/account/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({
        firstName: 'Nora',
        lastName: 'Bensaid',
        birthDate: '1996-08-21',
        avatarDataUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRg==',
        email: 'nora@cyclea.fr',
      }),
    });
    assert.equal(res.status, 200);
    const body = (await res.json()) as {
      user: { lastName?: string; birthDate?: string; avatarDataUrl?: string | null };
    };
    assert.equal(body.user.lastName, 'Bensaid');
    assert.equal(body.user.birthDate, '1996-08-21');
    assert.equal(body.user.avatarDataUrl, 'data:image/jpeg;base64,/9j/4AAQSkZJRg==');
  });

  it('saves cycle trackingPreferences and full app settings (appearance, locale, notifications, privacy)', async () => {
    const cycleRes = await fetch(`${baseUrl}/api/onboarding/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({
        goal: 'understand_cycle',
        deferLastPeriodDate: false,
        lastPeriodDate: '2026-12-01',
        deferCycleLength: false,
        cycleLengthDays: 29,
        deferPeriodLength: false,
        periodLengthDays: 5,
        regularity: 'regular',
        deferredAll: false,
        trackingPreferences: {
          showOvulationWindow: true,
          showFertileWindow: false,
          showCycleDayNumbers: true,
          highlightFlowDays: false,
        },
      }),
    });
    assert.equal(cycleRes.status, 200);
    const cycleBody = (await cycleRes.json()) as {
      user: { cycleProfile: { trackingPreferences?: { showFertileWindow: boolean } } };
    };
    assert.equal(cycleBody.user.cycleProfile.trackingPreferences?.showFertileWindow, false);

    const prefRes = await fetch(`${baseUrl}/api/account/preferences`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({
        language: 'fr',
        themeMode: 'light',
        notificationsEnabled: true,
        notificationPermission: 'granted',
        reminderTime: '20:15',
        biometricLockEnabled: true,
        localDraftSyncEnabled: false,
        notificationSettings: {
          notificationsEnabled: true,
          notificationPermission: 'granted',
          reminderTime: '20:15',
          periodReminder: true,
          periodReminderDaysBefore: 2,
          dailyTrackingReminder: true,
          madovaReminder: true,
          lessonReminder: false,
        },
        appearanceSettings: {
          themeMode: 'light',
          textScale: 'large',
          reducedMotion: true,
          highContrast: true,
        },
        localeSettings: {
          language: 'fr',
          dateFormat: 'long',
          timeFormat: '24h',
        },
        privacyConsents: {
          localDraftSyncEnabled: false,
          productImprovementOptIn: true,
        },
      }),
    });
    assert.equal(prefRes.status, 200);
    const prefBody = (await prefRes.json()) as {
      user: {
        appearanceSettings?: { textScale: string; reducedMotion: boolean; highContrast: boolean };
        localeSettings?: { dateFormat: string };
        notificationSettings?: { madovaReminder: boolean };
        privacyConsents?: { productImprovementOptIn: boolean };
      };
    };
    assert.equal(prefBody.user.appearanceSettings?.textScale, 'large');
    assert.equal(prefBody.user.appearanceSettings?.reducedMotion, true);
    assert.equal(prefBody.user.appearanceSettings?.highContrast, true);
    assert.equal(prefBody.user.localeSettings?.dateFormat, 'long');
    assert.equal(prefBody.user.notificationSettings?.madovaReminder, true);
    assert.equal(prefBody.user.privacyConsents?.productImprovementOptIn, true);
  });

  it('applies Madova responseStyle and customFocus inside systemInstruction', async () => {
    const saveMadova = await fetch(`${baseUrl}/api/madova/preferences`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({
        shareCycleProfile: true,
        shareDailyLogs: false,
        sharePersonalNotes: false,
        saveHistory: true,
        responseStyle: 'concise',
        customFocus: 'Prioriser le sommeil et la récupération douce',
      }),
    });
    assert.equal(saveMadova.status, 200);

    const chatRes = await fetch(`${baseUrl}/api/madova/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({ message: 'Comment aborder cette semaine ?' }),
    });
    assert.equal(chatRes.status, 200);
    const lastPrompt = capturedSystemPrompts[capturedSystemPrompts.length - 1] || '';
    assert.ok(lastPrompt.includes('Format court et synthétique'));
    assert.ok(lastPrompt.includes('Prioriser le sommeil et la récupération douce'));
  });

  it('lists active sessions, revokes other sessions, and executes selective purges without deleting the account', async () => {
    // Seed a daily log and lesson progress first
    await fetch(`${baseUrl}/api/cycle/logs/2026-12-10`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({
        flow: 'light',
        symptoms: ['cramps'],
        mood: 'calm',
        energy: 3,
        sleepQuality: 4,
        sleepHours: 7.5,
        painLevel: 1,
        notes: 'Test log',
      }),
    });
    await fetch(`${baseUrl}/api/lessons/progress`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({
        lessonId: 'phases-cycle',
        favorite: true,
        watchedSeconds: 45,
        completed: false,
      }),
    });

    // Export summary reflects real counts
    const exportBefore = await fetch(`${baseUrl}/api/account/export`, {
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    const exportJson = (await exportBefore.json()) as {
      summary: { dailyLogsCount: number; lessonsTrackedCount: number; madovaThreadsCount: number };
    };
    assert.equal(exportJson.summary.dailyLogsCount, 1);
    assert.equal(exportJson.summary.lessonsTrackedCount, 1);
    assert.equal(exportJson.summary.madovaThreadsCount, 1);

    // Check active sessions (2 sessions: tokenA and tokenB)
    const sessRes = await fetch(`${baseUrl}/api/account/sessions`, {
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    assert.equal(sessRes.status, 200);
    const sessBody = (await sessRes.json()) as {
      sessions: Array<{ id: string; isCurrent?: boolean }>;
    };
    assert.ok(sessBody.sessions.length >= 2);
    assert.equal(sessBody.sessions.filter((s) => s.isCurrent).length, 1);

    // Revoke other sessions -> tokenA invalidated, returned token works
    const revokeRes = await fetch(`${baseUrl}/api/account/sessions/revoke-others`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    assert.equal(revokeRes.status, 200);
    const revokeBody = (await revokeRes.json()) as { token: string; sessions: unknown[] };
    assert.equal(revokeBody.sessions.length, 1);

    const oldTokenCheck = await fetch(`${baseUrl}/api/auth/session`, {
      headers: { Authorization: `Bearer ${tokenA}` },
    });
    assert.equal(oldTokenCheck.status, 401);

    const newToken = revokeBody.token;
    const newTokenCheck = await fetch(`${baseUrl}/api/auth/session`, {
      headers: { Authorization: `Bearer ${newToken}` },
    });
    assert.equal(newTokenCheck.status, 200);

    // Selective purge of daily logs and lesson progress
    const purgeLogs = await fetch(`${baseUrl}/api/cycle/logs`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${newToken}` },
    });
    assert.equal(purgeLogs.status, 200);

    const purgeLessons = await fetch(`${baseUrl}/api/lessons/progress`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${newToken}` },
    });
    assert.equal(purgeLessons.status, 200);

    const exportAfter = await fetch(`${baseUrl}/api/account/export`, {
      headers: { Authorization: `Bearer ${newToken}` },
    });
    const exportAfterJson = (await exportAfter.json()) as {
      summary: { dailyLogsCount: number; lessonsTrackedCount: number };
    };
    assert.equal(exportAfterJson.summary.dailyLogsCount, 0);
    assert.equal(exportAfterJson.summary.lessonsTrackedCount, 0);
  });
});
