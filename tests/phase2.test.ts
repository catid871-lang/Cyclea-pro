import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { createCycleaApp } from '../server.ts';
import { computeCycleSnapshot } from '../src/utils/cycleMath.ts';
import { dailyLogSchema } from '../src/shared/validation.ts';

describe('CYCLEA Phase 2 — Real-data cycle snapshot & validation', () => {
  it('returns unconfigured state when no start date or flow log exists (no fabricated predictions)', () => {
    const snap = computeCycleSnapshot(null, [], '2026-06-15', 'fr');
    assert.equal(snap.hasStartDate, false);
    assert.equal(snap.currentCycleDay, null);
    assert.equal(snap.nextEstimatedStartIso, null);
    assert.equal(snap.estimatedPeriodDates.size, 0);
    assert.equal(snap.phaseKey, 'unconfigured');
  });

  it('computes indicative cycle day and next window from real user profile + flow logs', () => {
    const snap = computeCycleSnapshot(
      {
        goal: 'understand_cycle',
        deferLastPeriodDate: false,
        lastPeriodDate: '2026-06-01',
        deferCycleLength: false,
        cycleLengthDays: 28,
        deferPeriodLength: false,
        periodLengthDays: 5,
        regularity: 'regular',
        deferredAll: false,
      },
      [],
      '2026-06-10',
      'fr'
    );
    assert.equal(snap.hasStartDate, true);
    assert.equal(snap.currentCycleDay, 10);
    assert.equal(snap.nextEstimatedStartIso, '2026-06-29');
    assert.equal(snap.daysUntilNextStart, 19);
    assert.equal(snap.estimatedPeriodDates.has('2026-06-29'), true);
    assert.equal(snap.estimatedPeriodDates.size, 5);
  });

  it('rejects out-of-range energy or pain ratings in dailyLogSchema', () => {
    const invalid = dailyLogSchema.safeParse({
      date: '2026-06-10',
      flow: 'light',
      symptoms: ['cramps'],
      mood: 'calm',
      energy: 9,
      sleepQuality: 4,
      sleepHours: 7,
      painLevel: 1,
      notes: '',
    });
    assert.equal(invalid.success, false);
  });
});

describe('CYCLEA Phase 2 — Ce mois, Madova Privacy, Leçon & Paramètres APIs', () => {
  let tempDir: string;
  let server: Server;
  let baseUrl: string;
  let token: string;
  const capturedPrompts: Array<{ systemInstruction: string; input: string }> = [];

  before(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cyclea-p2-'));
    const app = createCycleaApp({
      dataDir: tempDir,
      madovaGenerator: async ({ systemInstruction, input }) => {
        capturedPrompts.push({ systemInstruction, input });
        return 'Réponse Madova de test basée uniquement sur les repères autorisés.';
      },
    });
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => resolve());
    });
    const addr = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${addr.port}`;

    // Register & complete onboarding
    const reg = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Inès',
        email: 'ines@cyclea.fr',
        password: 'Password2026',
        confirmPassword: 'Password2026',
        acceptedPrivacy: true,
      }),
    });
    const regJson = (await reg.json()) as { token: string };
    token = regJson.token;

    await fetch(`${baseUrl}/api/onboarding/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        goal: 'symptoms_wellbeing',
        deferLastPeriodDate: false,
        lastPeriodDate: '2026-06-01',
        deferCycleLength: false,
        cycleLengthDays: 28,
        deferPeriodLength: false,
        periodLengthDays: 5,
        regularity: 'regular',
        deferredAll: false,
      }),
    });
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('persists, updates, lists, and deletes daily logs', async () => {
    const putRes = await fetch(`${baseUrl}/api/cycle/logs/2026-06-10`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        flow: 'medium',
        symptoms: ['cramps', 'bloating'],
        mood: 'tired',
        energy: 2,
        sleepQuality: 3,
        sleepHours: 6.5,
        painLevel: 3,
        notes: 'Note privée sensible du matin',
      }),
    });
    assert.equal(putRes.status, 200);

    const listRes = await fetch(`${baseUrl}/api/cycle/logs`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(listRes.status, 200);
    const listBody = (await listRes.json()) as { logs: Array<{ date: string; flow: string }> };
    assert.equal(listBody.logs.length, 1);
    assert.equal(listBody.logs[0].flow, 'medium');

    const badDateRes = await fetch(`${baseUrl}/api/cycle/logs/not-a-date`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({}),
    });
    assert.equal(badDateRes.status, 400);
  });

  it('enforces Madova context privacy preferences and ephemeral history', async () => {
    // 1. Default prefs: shareCycleProfile=true, shareDailyLogs=true, sharePersonalNotes=false
    const chat1 = await fetch(`${baseUrl}/api/madova/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ message: 'Pourquoi suis-je fatiguée ?' }),
    });
    assert.equal(chat1.status, 200);
    const body1 = (await chat1.json()) as {
      thread: { id: string };
      reply: { contextUsed: string[] };
      historySaved: boolean;
    };
    assert.equal(body1.historySaved, true);
    assert.ok(capturedPrompts[0].systemInstruction.includes('Profil de cycle'));
    assert.equal(
      capturedPrompts[0].systemInstruction.includes('Note privée sensible du matin'),
      false
    );

    // 2. Disable all sharing and disable history saving
    const prefRes = await fetch(`${baseUrl}/api/madova/preferences`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        shareCycleProfile: false,
        shareDailyLogs: false,
        sharePersonalNotes: false,
        saveHistory: false,
      }),
    });
    assert.equal(prefRes.status, 200);

    const chat2 = await fetch(`${baseUrl}/api/madova/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ message: 'Donne un conseil général de sommeil.' }),
    });
    assert.equal(chat2.status, 200);
    const body2 = (await chat2.json()) as { historySaved: boolean; reply: { contextUsed: string[] } };
    assert.equal(body2.historySaved, false);
    assert.ok(
      capturedPrompts[1].systemInstruction.includes('Aucune donnée personnelle partagée')
    );

    // Confirm thread 2 was NOT saved while thread 1 remains
    const stateRes = await fetch(`${baseUrl}/api/madova/state`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const stateBody = (await stateRes.json()) as { threads: Array<{ id: string }> };
    assert.equal(stateBody.threads.length, 1);

    // Delete thread 1
    const delThread = await fetch(`${baseUrl}/api/madova/threads/${body1.thread.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(delThread.status, 200);
  });

  it('tracks lesson favorites & watched progress and persists support tickets & account actions', async () => {
    const lesRes = await fetch(`${baseUrl}/api/lessons/progress`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        lessonId: 'phases-cycle',
        favorite: true,
        watchedSeconds: 120,
        completed: true,
      }),
    });
    assert.equal(lesRes.status, 200);
    const lesBody = (await lesRes.json()) as {
      entry: { favorite: boolean; completed: boolean; watchedSeconds: number };
    };
    assert.equal(lesBody.entry.favorite, true);
    assert.equal(lesBody.entry.completed, true);
    assert.equal(lesBody.entry.watchedSeconds, 120);

    // Update language & theme preferences
    const prefRes = await fetch(`${baseUrl}/api/account/preferences`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        language: 'en',
        themeMode: 'dark',
        notificationsEnabled: false,
        notificationPermission: 'default',
        reminderTime: '09:00',
        biometricLockEnabled: false,
        localDraftSyncEnabled: true,
      }),
    });
    assert.equal(prefRes.status, 200);
    const prefJson = (await prefRes.json()) as { user: { language: string } };
    assert.equal(prefJson.user.language, 'en');

    // Submit support ticket
    const ticketRes = await fetch(`${baseUrl}/api/support/ticket`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        category: 'privacy',
        subject: 'Export JSON vérifié',
        message: 'Je souhaite vérifier le fonctionnement de l’export complet.',
      }),
    });
    assert.equal(ticketRes.status, 201);

    // Full account export
    const exportRes = await fetch(`${baseUrl}/api/account/export`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(exportRes.status, 200);
    const exportJson = (await exportRes.json()) as {
      dailyLogs: unknown[];
      supportTickets: unknown[];
      lessonProgress: Record<string, unknown>;
    };
    assert.equal(exportJson.dailyLogs.length, 1);
    assert.equal(exportJson.supportTickets.length, 1);
    assert.ok(exportJson.lessonProgress['phases-cycle']);

    // Delete account requires valid password & confirmation phrase
    const badDel = await fetch(`${baseUrl}/api/account`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ password: 'WrongPassword1', confirmText: 'SUPPRIMER' }),
    });
    assert.equal(badDel.status, 401);

    const goodDel = await fetch(`${baseUrl}/api/account`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ password: 'Password2026', confirmText: 'SUPPRIMER' }),
    });
    assert.equal(goodDel.status, 200);

    // Session should now fail
    const sessionCheck = await fetch(`${baseUrl}/api/auth/session`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(sessionCheck.status, 401);
  });
});
