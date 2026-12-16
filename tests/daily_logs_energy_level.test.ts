import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, describe, it } from 'node:test';
import { dailyLogSchema } from '../src/shared/validation.ts';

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
    location: {
      origin: 'http://localhost:3000',
      pathname: '/',
      search: '',
      hash: '',
      href: 'http://localhost:3000/',
    },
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

describe('CYCLEA — Correction daily_logs.energy_level & champs du journal', () => {
  it('ne référence plus la colonne daily_logs.energy dans les requêtes Supabase', () => {
    const supabaseDataCode = fs.readFileSync(
      path.resolve(process.cwd(), 'src/services/supabaseData.ts'),
      'utf8'
    );
    const serverCode = fs.readFileSync(path.resolve(process.cwd(), 'server.ts'), 'utf8');

    const dailyLogsSection = supabaseDataCode.slice(
      supabaseDataCode.indexOf('async getDailyLogs()'),
      supabaseDataCode.indexOf('async getCycleHistory()')
    );

    assert.ok(dailyLogsSection.includes('energy_level'));
    assert.ok(dailyLogsSection.includes('flow_intensity'));
    assert.ok(!/\benergy\s*:/.test(dailyLogsSection));
    assert.ok(!/\br\.energy\b/.test(dailyLogsSection));
    assert.ok(!/\bflow\s*:/.test(dailyLogsSection));
    assert.ok(!dailyLogsSection.includes('sleep_quality'));
    assert.ok(!dailyLogsSection.includes('sleep_hours'));

    const serverSyncSection = serverCode.slice(
      serverCode.indexOf('/rest/v1/daily_logs'),
      serverCode.indexOf('let sbPrefs:')
    );
    assert.ok(serverSyncSection.includes('r.energy_level'));
    assert.ok(serverSyncSection.includes('r.flow_intensity'));
    assert.ok(!/\br\.energy\b/.test(serverSyncSection));
    assert.ok(!/\br\.flow\b/.test(serverSyncSection));
  });

  it('valide energy entier 1..5 ou null et rejette les valeurs hors plage', () => {
    const base = {
      date: '2026-12-16',
      flow: 'light' as const,
      symptoms: ['cramps' as const],
      mood: 'calm' as const,
      sleepQuality: 3,
      sleepHours: 7.5,
      painLevel: 1,
      notes: '',
    };

    assert.equal(dailyLogSchema.safeParse({ ...base, energy: 3 }).success, true);
    assert.equal(dailyLogSchema.safeParse({ ...base, energy: null }).success, true);
    assert.equal(dailyLogSchema.safeParse({ ...base, energy: 0 }).success, false);
    assert.equal(dailyLogSchema.safeParse({ ...base, energy: 6 }).success, false);
    assert.equal(dailyLogSchema.safeParse({ ...base, energy: 3.5 }).success, false);
  });

  it('exécute INSERT, SELECT, UPDATE (3/5 -> 5/5 -> null), et tous les champs sur public.daily_logs en direct', async () => {
    const { supabase } = await import('../src/lib/supabase.ts');
    const { supabaseAuthService, supabaseDataService } = await import(
      '../src/services/supabaseData.ts'
    );

    const testEmail = `cyclea.energy.${Date.now()}.${Math.floor(Math.random() * 1000)}@example.com`;
    const testPassword = 'CycleaEnergy2026!';
    const targetDate = '2026-12-16';

    try {
      const authRes = await supabaseAuthService.signUpWithEmail({
        firstName: 'Nadia',
        email: testEmail,
        password: testPassword,
        confirmPassword: testPassword,
        acceptedPrivacy: true,
      });

      // 1. Enregistrer une journée avec énergie = 3/5 + autres champs
      const created = await supabaseDataService.upsertDailyLog({
        date: targetDate,
        flow: 'medium',
        symptoms: ['cramps', 'bloating'],
        mood: 'happy',
        energy: 3,
        sleepQuality: 3,
        sleepHours: 7.5,
        painLevel: 2,
        notes: 'Journée calme, énergie stable.',
      });
      assert.equal(created.energy, 3);
      assert.equal(created.flow, 'medium');
      assert.equal(created.mood, 'happy');
      assert.equal(created.painLevel, 2);
      assert.deepEqual(created.symptoms, ['cramps', 'bloating']);
      assert.equal(created.notes, 'Journée calme, énergie stable.');

      // 2. Vérification directe en base PostgreSQL que daily_logs.energy_level = 3
      const { data: dbRow1, error: dbErr1 } = await supabase
        .from('daily_logs')
        .select('log_date, energy_level, flow_intensity, mood, pain_level, symptoms, notes')
        .eq('user_id', authRes.user.id)
        .eq('log_date', targetDate)
        .single();
      assert.equal(dbErr1, null);
      assert.equal(dbRow1.energy_level, 3);
      assert.equal(dbRow1.flow_intensity, 'medium');
      assert.equal(dbRow1.mood, 'very_good');
      assert.equal(dbRow1.pain_level, 2);
      assert.deepEqual(dbRow1.symptoms, ['cramps', 'bloating']);
      assert.equal(dbRow1.notes, 'Journée calme, énergie stable.');

      // 3. Simuler le rechargement de l'écran via getDailyLogs() (SELECT) et vérifier 3/5 restauré
      const reloaded1 = await supabaseDataService.getDailyLogs();
      assert.equal(reloaded1.length, 1);
      assert.equal(reloaded1[0].date, targetDate);
      assert.equal(reloaded1[0].energy, 3);
      assert.equal(reloaded1[0].mood, 'happy');
      assert.equal(reloaded1[0].flow, 'medium');
      assert.equal(reloaded1[0].painLevel, 2);

      // 4. Modifier la valeur à 5/5 et changer humeur/flux/douleur (UPDATE / UPSERT)
      const updated = await supabaseDataService.upsertDailyLog({
        date: targetDate,
        flow: 'heavy',
        symptoms: ['headache'],
        mood: 'stressed',
        energy: 5,
        sleepQuality: 3,
        sleepHours: 7.5,
        painLevel: 4,
        notes: 'Beaucoup d’énergie en fin de journée.',
      });
      assert.equal(updated.energy, 5);
      assert.equal(updated.flow, 'heavy');
      assert.equal(updated.mood, 'stressed');
      assert.equal(updated.painLevel, 4);

      const { data: dbRow2, error: dbErr2 } = await supabase
        .from('daily_logs')
        .select('energy_level, flow_intensity, mood, pain_level, symptoms, notes')
        .eq('user_id', authRes.user.id)
        .eq('log_date', targetDate)
        .single();
      assert.equal(dbErr2, null);
      assert.equal(dbRow2.energy_level, 5);
      assert.equal(dbRow2.flow_intensity, 'heavy');
      assert.equal(dbRow2.mood, 'very_low');
      assert.equal(dbRow2.pain_level, 4);

      const reloaded2 = await supabaseDataService.getDailyLogs();
      assert.equal(reloaded2[0].energy, 5);
      assert.equal(reloaded2[0].mood, 'stressed');
      assert.equal(reloaded2[0].flow, 'heavy');

      // 5. Vérifier NULL si aucune valeur d'énergie n'est sélectionnée
      const nulled = await supabaseDataService.upsertDailyLog({
        date: targetDate,
        flow: 'none',
        symptoms: [],
        mood: 'sensitive',
        energy: null,
        sleepQuality: 3,
        sleepHours: 7.5,
        painLevel: 0,
        notes: '',
      });
      assert.equal(nulled.energy, null);

      const { data: dbRow3, error: dbErr3 } = await supabase
        .from('daily_logs')
        .select('energy_level, flow_intensity, mood, pain_level, notes')
        .eq('user_id', authRes.user.id)
        .eq('log_date', targetDate)
        .single();
      assert.equal(dbErr3, null);
      assert.equal(dbRow3.energy_level, null);
      assert.equal(dbRow3.mood, 'neutral');
      assert.equal(dbRow3.notes, null);

      const reloaded3 = await supabaseDataService.getDailyLogs();
      assert.equal(reloaded3[0].energy, null);
      assert.equal(reloaded3[0].mood, 'sensitive');

      // Nettoyage de l'entrée créée
      await supabaseDataService.deleteDailyLog(targetDate);
      const afterDelete = await supabaseDataService.getDailyLogs();
      assert.equal(afterDelete.length, 0);

      await supabaseAuthService.signOut();
    } finally {
      await supabase.auth.stopAutoRefresh();
    }
  });
});
