import type { CycleProfileInput } from '../shared/validation';
import type { DailyLogEntry } from '../types/app';

export interface CycleSnapshot {
  hasStartDate: boolean;
  startDateIso: string | null;
  cycleLength: number | null;
  periodLength: number | null;
  currentCycleDay: number | null;
  phaseKey: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal' | 'unconfigured';
  phaseLabel: string;
  phaseNote: string;
  nextEstimatedStartIso: string | null;
  daysUntilNextStart: number | null;
  estimatedPeriodDates: Set<string>;
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseIsoLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDaysIso(iso: string, days: number): string {
  const dt = parseIsoLocal(iso);
  dt.setDate(dt.getDate() + days);
  return toIsoDate(dt);
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const a = parseIsoLocal(fromIso);
  const b = parseIsoLocal(toIso);
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatReadableDate(iso: string, lang: 'fr' | 'en' = 'fr'): string {
  const dt = parseIsoLocal(iso);
  return dt.toLocaleDateString(lang === 'en' ? 'en-US' : 'fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });
}

/**
 * Computes transparent cycle indicators strictly from user-entered data.
 * Never fabricates medical certainty or fake logs.
 */
export function computeCycleSnapshot(
  profile: CycleProfileInput | null,
  logs: DailyLogEntry[],
  todayIso: string,
  lang: 'fr' | 'en' = 'fr'
): CycleSnapshot {
  const explicitStart =
    profile && !profile.deferLastPeriodDate && profile.lastPeriodDate ? profile.lastPeriodDate : null;

  // Detect most recent flow start from user logs if no explicit start is newer
  const flowDaysAsc = logs
    .filter((l) => l.flow !== 'none')
    .map((l) => l.date)
    .sort((a, b) => a.localeCompare(b));

  let latestLogCycleStart: string | null = null;
  for (let i = 0; i < flowDaysAsc.length; i += 1) {
    const cur = flowDaysAsc[i];
    const prev = i > 0 ? flowDaysAsc[i - 1] : null;
    if (!prev || diffDaysIso(prev, cur) > 3) {
      latestLogCycleStart = cur;
    }
  }

  let effectiveStart = explicitStart;
  if (latestLogCycleStart && (!effectiveStart || latestLogCycleStart > effectiveStart)) {
    effectiveStart = latestLogCycleStart;
  }

  const cycleLength =
    profile && !profile.deferCycleLength && profile.cycleLengthDays ? profile.cycleLengthDays : null;
  const periodLength =
    profile && !profile.deferPeriodLength && profile.periodLengthDays ? profile.periodLengthDays : null;

  const estimatedPeriodDates = new Set<string>();

  if (!effectiveStart) {
    return {
      hasStartDate: false,
      startDateIso: null,
      cycleLength,
      periodLength,
      currentCycleDay: null,
      phaseKey: 'unconfigured',
      phaseLabel: lang === 'en' ? 'Awaiting cycle start date' : 'En attente de votre Jour 1',
      phaseNote:
        lang === 'en'
          ? 'Log a flow day or set your last period date in Settings to calibrate your personal wheel.'
          : 'Enregistrez un jour de flux ou renseignez vos dernières règles pour calibrer votre anneau personnel.',
      nextEstimatedStartIso: null,
      daysUntilNextStart: null,
      estimatedPeriodDates,
    };
  }

  const rawElapsed = diffDaysIso(effectiveStart, todayIso);
  const effectivePeriodSpan = periodLength ?? 5;

  let currentCycleDay = rawElapsed >= 0 ? rawElapsed + 1 : 1;
  let nextEstimatedStartIso: string | null = null;
  let daysUntilNextStart: number | null = null;

  if (cycleLength && rawElapsed >= 0) {
    const cycleIndex = Math.floor(rawElapsed / cycleLength);
    currentCycleDay = (rawElapsed % cycleLength) + 1;
    const currentCycleStart = addDaysIso(effectiveStart, cycleIndex * cycleLength);
    nextEstimatedStartIso = addDaysIso(currentCycleStart, cycleLength);
    daysUntilNextStart = diffDaysIso(todayIso, nextEstimatedStartIso);

    for (let offset = 0; offset < effectivePeriodSpan; offset += 1) {
      estimatedPeriodDates.add(addDaysIso(nextEstimatedStartIso, offset));
    }
  }

  let phaseKey: CycleSnapshot['phaseKey'] = 'follicular';
  let phaseLabel = lang === 'en' ? 'Follicular window' : 'Phase folliculaire';
  let phaseNote =
    lang === 'en'
      ? 'Gradual post-period transition based on your saved dates.'
      : 'Transition progressive après les règles selon vos dates enregistrées.';

  const estimatedOvulationDay = cycleLength ? Math.max(10, cycleLength - 14) : 14;

  if (currentCycleDay <= effectivePeriodSpan) {
    phaseKey = 'menstrual';
    phaseLabel = lang === 'en' ? 'Menstrual phase' : 'Phase menstruelle';
    phaseNote =
      lang === 'en'
        ? `Day ${currentCycleDay} since your recorded cycle start.`
        : `Jour ${currentCycleDay} depuis le début de cycle enregistré.`;
  } else if (
    cycleLength &&
    currentCycleDay >= estimatedOvulationDay - 2 &&
    currentCycleDay <= estimatedOvulationDay + 1
  ) {
    phaseKey = 'ovulatory';
    phaseLabel = lang === 'en' ? 'Mid-cycle transition (indicative)' : 'Fenêtre médiane (indicative)';
    phaseNote =
      lang === 'en'
        ? 'Indicative midpoint from your cycle length. Not a contraceptive or clinical certainty.'
        : 'Repère indicatif basé sur la durée renseignée — ne constitue pas une donnée contraceptive.';
  } else if (cycleLength && currentCycleDay > estimatedOvulationDay + 1) {
    phaseKey = 'luteal';
    phaseLabel = lang === 'en' ? 'Luteal phase (indicative)' : 'Phase lutéale (indicative)';
    phaseNote =
      lang === 'en'
        ? 'Second part of your cycle; track sleep, mood, and pain as you experience them.'
        : 'Deuxième partie du cycle ; consignez votre sommeil, humeur et confort réel.';
  }

  return {
    hasStartDate: true,
    startDateIso: effectiveStart,
    cycleLength,
    periodLength,
    currentCycleDay,
    phaseKey,
    phaseLabel,
    phaseNote,
    nextEstimatedStartIso,
    daysUntilNextStart,
    estimatedPeriodDates,
  };
}
