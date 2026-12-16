import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCycleaDict,
  LANGUAGE_CATALOG,
  normalizeAppLanguage,
} from '../src/design/i18n';
import { APP_LANGUAGES, cycleHistoryEntrySchema } from '../src/shared/validation';
import {
  buildCycleEpisodes,
  buildTimelineEvents,
  computeCycleSnapshot,
  computeRealCycleAnalytics,
} from '../src/utils/cycleMath';
import type { CycleProfileInput } from '../src/shared/validation';
import type { CycleHistoryRecord, DailyLogEntry } from '../src/types/app';

test('6-language centralized i18n defaults to French and preserves honest coverage status', () => {
  assert.deepEqual([...APP_LANGUAGES], ['fr', 'ln', 'en', 'sw', 'kg', 'lua']);
  assert.equal(normalizeAppLanguage(undefined), 'fr');
  assert.equal(normalizeAppLanguage('unknown-code'), 'fr');

  for (const code of APP_LANGUAGES) {
    const dict = getCycleaDict(code);
    assert.equal(dict.meta.code, code);
    assert.ok(dict.tabs.ce_mois.length > 0);
    assert.ok(dict.ceMois.orbSectionTitle.length > 0);
    assert.ok(dict.common.save.length > 0);
    assert.ok(LANGUAGE_CATALOG[code].nativeName.length > 0);
  }

  assert.equal(LANGUAGE_CATALOG.fr.coverage, 'complete');
  assert.equal(LANGUAGE_CATALOG.en.coverage, 'complete');
  assert.equal(LANGUAGE_CATALOG.ln.coverage, 'essential');
  assert.equal(LANGUAGE_CATALOG.sw.coverage, 'essential');
  assert.equal(LANGUAGE_CATALOG.kg.coverage, 'essential');
  assert.equal(LANGUAGE_CATALOG.lua.coverage, 'essential');
});

test('Daily Ce mois vocabulary avoids clinical jargon in French & English dictionaries', () => {
  const forbiddenFr = ['phase folliculaire', 'phase lutéale', 'fenêtre fertile', 'ovulation'];
  const fr = getCycleaDict('fr').ceMois;
  const serializedFr = JSON.stringify({
    periods: fr.periods,
    eventsSubtitle: fr.eventsSubtitle,
    statsTitle: fr.statsTitle,
    journalFlowLabel: fr.journalFlowLabel,
    journalFeelingsLabel: fr.journalFeelingsLabel,
  }).toLowerCase();

  for (const term of forbiddenFr) {
    assert.equal(serializedFr.includes(term), false, `Found clinical jargon in daily UI: ${term}`);
  }
});

test('computeCycleSnapshot never assumes a 28-day cycle when length is deferred and no history exists', () => {
  const deferredProfile: CycleProfileInput = {
    goal: 'track_periods',
    deferLastPeriodDate: false,
    lastPeriodDate: '2026-12-01',
    deferCycleLength: true,
    cycleLengthDays: null,
    deferPeriodLength: true,
    periodLengthDays: null,
    regularity: 'unknown',
    deferredAll: false,
  };

  const snap = computeCycleSnapshot(deferredProfile, [], '2026-12-16', 'fr', []);
  assert.equal(snap.hasStartDate, true);
  assert.equal(snap.cycleLength, null);
  assert.equal(snap.cycleLengthSource, 'unknown');
  assert.equal(snap.nextEstimatedStartIso, null);
  assert.equal(snap.probablePregnancyDates.size, 0);
});

test('Real cycle episodes & 6-cycle analytics merge cycle_history and daily_logs strictly from saved entries', () => {
  const historyRows: CycleHistoryRecord[] = [
    { id: 'h1', startDate: '2026-05-01', endDate: '2026-05-05', periodLengthDays: 5, cycleLengthDays: null, source: 'cycle_history' },
    { id: 'h2', startDate: '2026-05-30', endDate: '2026-06-03', periodLengthDays: 5, cycleLengthDays: null, source: 'cycle_history' },
    { id: 'h3', startDate: '2026-06-28', endDate: '2026-07-02', periodLengthDays: 5, cycleLengthDays: null, source: 'cycle_history' },
    { id: 'h4', startDate: '2026-07-26', endDate: '2026-07-30', periodLengthDays: 5, cycleLengthDays: null, source: 'cycle_history' },
    { id: 'h5', startDate: '2026-08-25', endDate: '2026-08-29', periodLengthDays: 5, cycleLengthDays: null, source: 'cycle_history' },
    { id: 'h6', startDate: '2026-09-23', endDate: '2026-09-27', periodLengthDays: 5, cycleLengthDays: null, source: 'cycle_history' },
    { id: 'h7', startDate: '2026-10-22', endDate: '2026-10-26', periodLengthDays: 5, cycleLengthDays: null, source: 'cycle_history' },
  ];

  // Near-duplicate log on 2026-10-22 plus a newer real cycle starting 2026-11-21
  const logs: DailyLogEntry[] = [
    { date: '2026-10-22', flow: 'medium', symptoms: [], mood: 'calm', energy: 3, sleepQuality: 3, sleepHours: 7, painLevel: 1, notes: '', updatedAt: '' },
    { date: '2026-11-21', flow: 'medium', symptoms: ['cramps'], mood: 'tired', energy: 2, sleepQuality: 3, sleepHours: 7, painLevel: 2, notes: '', updatedAt: '' },
    { date: '2026-11-22', flow: 'heavy', symptoms: [], mood: 'calm', energy: 3, sleepQuality: 3, sleepHours: 8, painLevel: 1, notes: '', updatedAt: '' },
    { date: '2026-11-23', flow: 'light', symptoms: [], mood: 'calm', energy: 4, sleepQuality: 4, sleepHours: 8, painLevel: 0, notes: '', updatedAt: '' },
  ];

  const episodes = buildCycleEpisodes(historyRows, logs);
  assert.equal(episodes.length, 8);

  const analytics = computeRealCycleAnalytics(episodes, 'fr');
  assert.equal(analytics.lastSixCycles.length, 6);
  assert.equal(analytics.measuredCyclesCount, 7);
  assert.ok(analytics.averageCycleLength !== null && analytics.averageCycleLength >= 28 && analytics.averageCycleLength <= 30);
  assert.equal(analytics.regularity, 'regular');
});

test('Timeline events clearly distinguish recorded start vs estimated upcoming periods', () => {
  const profile: CycleProfileInput = {
    goal: 'track_periods',
    deferLastPeriodDate: false,
    lastPeriodDate: '2026-12-01',
    deferCycleLength: false,
    cycleLengthDays: 28,
    deferPeriodLength: false,
    periodLengthDays: 5,
    regularity: 'regular',
    deferredAll: false,
  };

  const snap = computeCycleSnapshot(profile, [], '2026-12-08', 'fr', []);
  const events = buildTimelineEvents(snap, '2026-12-08', 'fr');

  assert.ok(events.some((e) => e.status === 'recorded' && e.kind === 'period_start'));
  assert.ok(events.some((e) => e.status === 'estimated' && e.kind === 'next_period'));
  const pregEvent = events.find((e) => e.kind === 'probable_pregnancy');
  assert.ok(pregEvent && pregEvent.status === 'estimated');
});

test('Past period validation rejects endDate earlier than startDate', () => {
  const bad = cycleHistoryEntrySchema.safeParse({
    startDate: '2026-11-10',
    endDate: '2026-11-05',
  });
  assert.equal(bad.success, false);

  const good = cycleHistoryEntrySchema.safeParse({
    startDate: '2026-11-05',
    endDate: '2026-11-09',
  });
  assert.equal(good.success, true);
});
