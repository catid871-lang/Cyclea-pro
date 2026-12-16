import {
  getCycleaDict,
  LANGUAGE_CATALOG,
  normalizeAppLanguage,
  type CyclePeriodDisplayKey,
} from '../design/i18n';
import type { AppLanguage, CycleProfileInput } from '../shared/validation';
import type { CycleHistoryRecord, DailyLogEntry } from '../types/app';

export interface CyclePeriodSpan {
  key: Exclude<CyclePeriodDisplayKey, 'unconfigured'>;
  startDay: number;
  endDay: number;
  startDateIso: string | null;
  endDateIso: string | null;
}

export interface CycleSnapshot {
  hasStartDate: boolean;
  startDateIso: string | null;
  startSource: 'recorded' | 'profile' | 'none';
  cycleLength: number | null;
  cycleLengthSource: 'measured' | 'profile' | 'unknown';
  periodLength: number | null;
  currentCycleDay: number | null;
  periodKey: CyclePeriodDisplayKey;
  /** Legacy-compatible internal key */
  phaseKey: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal' | 'unconfigured';
  phaseLabel: string;
  phaseNote: string;
  headline: string;
  nextEstimatedStartIso: string | null;
  daysUntilNextStart: number | null;
  estimatedPeriodDates: Set<string>;
  probablePregnancyDates: Set<string>;
  periodSpans: CyclePeriodSpan[];
}

export interface CycleEpisode {
  id: string;
  startDate: string;
  endDate: string | null;
  periodLengthDays: number | null;
  cycleLengthDays: number | null;
  source: 'cycle_history' | 'daily_logs' | 'profile';
}

export interface RealCycleAnalytics {
  episodesCount: number;
  measuredCyclesCount: number;
  averageCycleLength: number | null;
  averagePeriodLength: number | null;
  regularity: 'insufficient' | 'regular' | 'variable' | 'irregular';
  spreadDays: number | null;
  lastSixCycles: Array<{
    id: string;
    startDate: string;
    shortLabel: string;
    cycleLengthDays: number;
    periodLengthDays: number | null;
  }>;
}

export interface CycleTimelineEvent {
  id: string;
  kind: 'period_start' | 'probable_pregnancy' | 'pre_period' | 'next_period';
  status: 'recorded' | 'estimated';
  title: string;
  dateLabel: string;
  explanation: string;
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

export function getIntlLocale(lang: AppLanguage = 'fr'): string {
  return LANGUAGE_CATALOG[normalizeAppLanguage(lang)]?.intlTag || 'fr-FR';
}

export function formatReadableDate(iso: string, lang: AppLanguage = 'fr'): string {
  const dt = parseIsoLocal(iso);
  return dt.toLocaleDateString(getIntlLocale(lang), {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });
}

export function formatShortDayMonth(iso: string, lang: AppLanguage = 'fr'): string {
  const dt = parseIsoLocal(iso);
  return dt.toLocaleDateString(getIntlLocale(lang), {
    day: 'numeric',
    month: 'short',
  });
}

export function formatTodayBannerDate(date: Date, lang: AppLanguage = 'fr'): string {
  return date.toLocaleDateString(getIntlLocale(lang), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

/**
 * Combines explicit `cycle_history` rows and period streaks detected in `daily_logs`
 * strictly from real user entries, removing near-duplicate start dates (±4 days).
 */
export function buildCycleEpisodes(
  historyRows: CycleHistoryRecord[] = [],
  logs: DailyLogEntry[] = []
): CycleEpisode[] {
  const merged: CycleEpisode[] = [];

  for (const row of historyRows) {
    if (!row.startDate || !/^\d{4}-\d{2}-\d{2}$/.test(row.startDate)) continue;
    const computedSpan =
      row.endDate && /^\d{4}-\d{2}-\d{2}$/.test(row.endDate) && row.endDate >= row.startDate
        ? Math.min(14, diffDaysIso(row.startDate, row.endDate) + 1)
        : row.periodLengthDays ?? null;

    merged.push({
      id: row.id,
      startDate: row.startDate,
      endDate: row.endDate || null,
      periodLengthDays: computedSpan,
      cycleLengthDays:
        row.cycleLengthDays && row.cycleLengthDays >= 15 && row.cycleLengthDays <= 65
          ? row.cycleLengthDays
          : null,
      source: 'cycle_history',
    });
  }

  // Group flow days (<= 3 days apart) from `daily_logs` into distinct period episodes
  const flowDaysAsc = logs
    .filter((l) => l.flow && l.flow !== 'none')
    .map((l) => l.date)
    .sort((a, b) => a.localeCompare(b));

  const logEpisodes: Array<{ start: string; end: string }> = [];
  for (const iso of flowDaysAsc) {
    const last = logEpisodes[logEpisodes.length - 1];
    if (!last || diffDaysIso(last.end, iso) > 3) {
      logEpisodes.push({ start: iso, end: iso });
    } else {
      last.end = iso;
    }
  }

  for (const ep of logEpisodes) {
    const existing = merged.find(
      (item) => Math.abs(diffDaysIso(item.startDate, ep.start)) <= 4
    );
    const spanDays = Math.min(14, diffDaysIso(ep.start, ep.end) + 1);
    if (!existing) {
      merged.push({
        id: `log-${ep.start}`,
        startDate: ep.start,
        endDate: ep.end,
        periodLengthDays: spanDays >= 2 ? spanDays : null,
        cycleLengthDays: null,
        source: 'daily_logs',
      });
    } else if (!existing.periodLengthDays && spanDays >= 2) {
      existing.periodLengthDays = spanDays;
      existing.endDate = existing.endDate || ep.end;
    }
  }

  merged.sort((a, b) => a.startDate.localeCompare(b.startDate));

  // Derive cycle lengths strictly between consecutive recorded episodes (18..60 days)
  for (let i = 0; i < merged.length - 1; i += 1) {
    const gap = diffDaysIso(merged[i].startDate, merged[i + 1].startDate);
    if (gap >= 18 && gap <= 60) {
      merged[i].cycleLengthDays = gap;
    }
  }

  return merged;
}

/**
 * Computes real cycle averages, regularity, and up to 6 measured cycles strictly from saved records.
 * Never fabricates numbers when history is absent or insufficient.
 */
export function computeRealCycleAnalytics(
  episodes: CycleEpisode[],
  lang: AppLanguage = 'fr'
): RealCycleAnalytics {
  const measuredCycles = episodes.filter(
    (ep) => typeof ep.cycleLengthDays === 'number' && ep.cycleLengthDays >= 18 && ep.cycleLengthDays <= 60
  );

  const periodLengths = episodes
    .map((ep) => ep.periodLengthDays)
    .filter((len): len is number => typeof len === 'number' && len >= 1 && len <= 14);

  const averageCycleLength =
    measuredCycles.length > 0
      ? Math.round(
          measuredCycles.reduce((acc, item) => acc + (item.cycleLengthDays || 0), 0) /
            measuredCycles.length
        )
      : null;

  const averagePeriodLength =
    periodLengths.length > 0
      ? Math.round(periodLengths.reduce((acc, v) => acc + v, 0) / periodLengths.length)
      : null;

  let regularity: RealCycleAnalytics['regularity'] = 'insufficient';
  let spreadDays: number | null = null;
  if (measuredCycles.length >= 2) {
    const lengths = measuredCycles.map((c) => c.cycleLengthDays as number);
    spreadDays = Math.max(...lengths) - Math.min(...lengths);
    if (spreadDays <= 4) regularity = 'regular';
    else if (spreadDays <= 8) regularity = 'variable';
    else regularity = 'irregular';
  }

  const lastSixCycles = measuredCycles.slice(-6).map((c) => ({
    id: c.id,
    startDate: c.startDate,
    shortLabel: formatShortDayMonth(c.startDate, lang),
    cycleLengthDays: c.cycleLengthDays as number,
    periodLengthDays: c.periodLengthDays,
  }));

  return {
    episodesCount: episodes.length,
    measuredCyclesCount: measuredCycles.length,
    averageCycleLength,
    averagePeriodLength,
    regularity,
    spreadDays,
    lastSixCycles,
  };
}

/**
 * Computes transparent everyday cycle state strictly from real user entries and profile markers.
 * Never assumes a default 28-day cycle when the user left cycle length unknown and has no measured cycles.
 */
export function computeCycleSnapshot(
  profile: CycleProfileInput | null,
  logs: DailyLogEntry[],
  todayIso: string,
  lang: AppLanguage = 'fr',
  historyRows: CycleHistoryRecord[] = []
): CycleSnapshot {
  const dict = getCycleaDict(lang);
  const episodes = buildCycleEpisodes(historyRows, logs);
  const analytics = computeRealCycleAnalytics(episodes, lang);

  const explicitStart =
    profile && !profile.deferLastPeriodDate && profile.lastPeriodDate
      ? profile.lastPeriodDate
      : null;

  const latestRecordedStart =
    episodes.length > 0 ? episodes[episodes.length - 1].startDate : null;

  let effectiveStart: string | null = explicitStart;
  let startSource: CycleSnapshot['startSource'] = explicitStart ? 'profile' : 'none';

  if (latestRecordedStart && (!effectiveStart || latestRecordedStart >= effectiveStart)) {
    effectiveStart = latestRecordedStart;
    startSource = 'recorded';
  }

  const profileCycleLength =
    profile && !profile.deferCycleLength && profile.cycleLengthDays
      ? profile.cycleLengthDays
      : null;
  const cycleLength = analytics.averageCycleLength ?? profileCycleLength;
  const cycleLengthSource: CycleSnapshot['cycleLengthSource'] = analytics.averageCycleLength
    ? 'measured'
    : profileCycleLength
    ? 'profile'
    : 'unknown';

  const profilePeriodLength =
    profile && !profile.deferPeriodLength && profile.periodLengthDays
      ? profile.periodLengthDays
      : null;
  const periodLength = analytics.averagePeriodLength ?? profilePeriodLength;

  const estimatedPeriodDates = new Set<string>();
  const probablePregnancyDates = new Set<string>();

  if (!effectiveStart) {
    return {
      hasStartDate: false,
      startDateIso: null,
      startSource: 'none',
      cycleLength,
      cycleLengthSource,
      periodLength,
      currentCycleDay: null,
      periodKey: 'unconfigured',
      phaseKey: 'unconfigured',
      phaseLabel: dict.ceMois.orbUnconfiguredHeadline,
      phaseNote: dict.ceMois.orbUnconfiguredBody,
      headline: dict.ceMois.orbUnconfiguredHeadline,
      nextEstimatedStartIso: null,
      daysUntilNextStart: null,
      estimatedPeriodDates,
      probablePregnancyDates,
      periodSpans: [],
    };
  }

  const rawElapsed = diffDaysIso(effectiveStart, todayIso);
  const effectivePeriodSpan = periodLength ?? 5;

  let currentCycleDay = rawElapsed >= 0 ? rawElapsed + 1 : 1;
  let currentCycleStart = effectiveStart;
  let nextEstimatedStartIso: string | null = null;
  let daysUntilNextStart: number | null = null;

  if (cycleLength && rawElapsed >= 0) {
    const cycleIndex = Math.floor(rawElapsed / cycleLength);
    currentCycleDay = (rawElapsed % cycleLength) + 1;
    currentCycleStart = addDaysIso(effectiveStart, cycleIndex * cycleLength);
    nextEstimatedStartIso = addDaysIso(currentCycleStart, cycleLength);
    daysUntilNextStart = diffDaysIso(todayIso, nextEstimatedStartIso);

    for (let offset = 0; offset < effectivePeriodSpan; offset += 1) {
      estimatedPeriodDates.add(addDaysIso(nextEstimatedStartIso, offset));
    }
  }

  // Indicative high-probability window anchored around ~14 days before next estimated start
  const probableCenterDay = cycleLength ? Math.max(effectivePeriodSpan + 3, cycleLength - 14) : null;
  const probableStartDay = probableCenterDay ? Math.max(effectivePeriodSpan + 1, probableCenterDay - 4) : null;
  const probableEndDay =
    probableCenterDay && cycleLength ? Math.min(cycleLength - 2, probableCenterDay + 1) : null;

  if (cycleLength && probableStartDay && probableEndDay) {
    for (let day = probableStartDay; day <= probableEndDay; day += 1) {
      probablePregnancyDates.add(addDaysIso(currentCycleStart, day - 1));
    }
  }

  const periodSpans: CyclePeriodSpan[] = cycleLength
    ? [
        {
          key: 'period',
          startDay: 1,
          endDay: Math.min(effectivePeriodSpan, cycleLength),
          startDateIso: currentCycleStart,
          endDateIso: addDaysIso(currentCycleStart, Math.min(effectivePeriodSpan, cycleLength) - 1),
        },
        {
          key: 'post_period',
          startDay: effectivePeriodSpan + 1,
          endDay: Math.max(effectivePeriodSpan + 1, (probableStartDay || 10) - 1),
          startDateIso: addDaysIso(currentCycleStart, effectivePeriodSpan),
          endDateIso: addDaysIso(
            currentCycleStart,
            Math.max(effectivePeriodSpan, (probableStartDay || 10) - 2)
          ),
        },
        {
          key: 'probable_pregnancy',
          startDay: probableStartDay || 10,
          endDay: probableEndDay || 15,
          startDateIso: addDaysIso(currentCycleStart, (probableStartDay || 10) - 1),
          endDateIso: addDaysIso(currentCycleStart, (probableEndDay || 15) - 1),
        },
        {
          key: 'pre_period',
          startDay: Math.min(cycleLength, (probableEndDay || 15) + 1),
          endDay: cycleLength,
          startDateIso: addDaysIso(
            currentCycleStart,
            Math.min(cycleLength - 1, probableEndDay || 15)
          ),
          endDateIso: addDaysIso(currentCycleStart, cycleLength - 1),
        },
      ]
    : [
        {
          key: 'period',
          startDay: 1,
          endDay: effectivePeriodSpan,
          startDateIso: currentCycleStart,
          endDateIso: addDaysIso(currentCycleStart, effectivePeriodSpan - 1),
        },
      ];

  let periodKey: CyclePeriodDisplayKey = 'post_period';
  let phaseKey: CycleSnapshot['phaseKey'] = 'follicular';

  if (currentCycleDay <= effectivePeriodSpan) {
    periodKey = 'period';
    phaseKey = 'menstrual';
  } else if (
    cycleLength &&
    probableStartDay !== null &&
    probableEndDay !== null &&
    currentCycleDay >= probableStartDay &&
    currentCycleDay <= probableEndDay
  ) {
    periodKey = 'probable_pregnancy';
    phaseKey = 'ovulatory';
  } else if (cycleLength && probableEndDay !== null && currentCycleDay > probableEndDay) {
    periodKey = 'pre_period';
    phaseKey = 'luteal';
  }

  const periodCopy =
    dict.ceMois.periods[periodKey as Exclude<CyclePeriodDisplayKey, 'unconfigured'>];

  let headline = periodCopy.headline;
  if (daysUntilNextStart !== null && daysUntilNextStart >= 0 && daysUntilNextStart <= 7 && periodKey !== 'period') {
    if (lang === 'en') {
      headline =
        daysUntilNextStart === 0
          ? 'Your next period may begin around today.'
          : `Your period is expected in about ${daysUntilNextStart} day${daysUntilNextStart > 1 ? 's' : ''}.`;
    } else {
      headline =
        daysUntilNextStart === 0
          ? 'Vos prochaines règles pourraient arriver vers aujourd’hui.'
          : `Vos règles devraient arriver dans environ ${daysUntilNextStart} jour${daysUntilNextStart > 1 ? 's' : ''}.`;
    }
  } else if (!cycleLength) {
    headline =
      lang === 'en'
        ? `Day ${currentCycleDay} since your last recorded period start.`
        : `Jour ${currentCycleDay} depuis le début de vos dernières règles.`;
  }

  return {
    hasStartDate: true,
    startDateIso: effectiveStart,
    startSource,
    cycleLength,
    cycleLengthSource,
    periodLength,
    currentCycleDay,
    periodKey,
    phaseKey,
    phaseLabel: periodCopy.title,
    phaseNote: periodCopy.explanation,
    headline,
    nextEstimatedStartIso,
    daysUntilNextStart,
    estimatedPeriodDates,
    probablePregnancyDates,
    periodSpans,
  };
}

export function buildTimelineEvents(
  snapshot: CycleSnapshot,
  todayIso: string,
  lang: AppLanguage = 'fr'
): CycleTimelineEvent[] {
  if (!snapshot.hasStartDate || !snapshot.startDateIso) {
    return [];
  }

  const dict = getCycleaDict(lang);
  const events: CycleTimelineEvent[] = [];

  events.push({
    id: 'recorded-start',
    kind: 'period_start',
    status: 'recorded',
    title: lang === 'en' ? 'Current cycle started' : 'Début de mon cycle actuel',
    dateLabel: formatReadableDate(snapshot.startDateIso, lang),
    explanation:
      lang === 'en'
        ? 'Based on your saved date or logged bleeding.'
        : 'Date enregistrée à partir de vos saisies ou de vos repères.',
  });

  const pregSpan = snapshot.periodSpans.find((s) => s.key === 'probable_pregnancy');
  if (pregSpan?.startDateIso && pregSpan?.endDateIso && pregSpan.endDateIso >= todayIso) {
    events.push({
      id: 'probable-pregnancy',
      kind: 'probable_pregnancy',
      status: 'estimated',
      title: dict.ceMois.periods.probable_pregnancy.title,
      dateLabel: `${formatShortDayMonth(pregSpan.startDateIso, lang)} – ${formatShortDayMonth(
        pregSpan.endDateIso,
        lang
      )}`,
      explanation:
        lang === 'en'
          ? 'Estimated window from your saved dates. Indicative only, not contraception.'
          : 'Période estimée selon vos dates. Repère indicatif, ne sert pas de contraception.',
    });
  }

  const preSpan = snapshot.periodSpans.find((s) => s.key === 'pre_period');
  if (preSpan?.startDateIso && preSpan?.endDateIso && preSpan.endDateIso >= todayIso) {
    events.push({
      id: 'pre-period',
      kind: 'pre_period',
      status: 'estimated',
      title: dict.ceMois.periods.pre_period.title,
      dateLabel: `${formatShortDayMonth(preSpan.startDateIso, lang)} – ${formatShortDayMonth(
        preSpan.endDateIso,
        lang
      )}`,
      explanation:
        lang === 'en'
          ? 'Days leading into your next expected period.'
          : 'Jours qui précèdent l’arrivée prévue de vos prochaines règles.',
    });
  }

  if (snapshot.nextEstimatedStartIso) {
    const daysLeft = snapshot.daysUntilNextStart;
    const timingHint =
      daysLeft !== null && daysLeft >= 0
        ? lang === 'en'
          ? `in ~${daysLeft} d`
          : `dans ~${daysLeft} j`
        : lang === 'en'
        ? 'date passed'
        : 'date dépassée';
    events.push({
      id: 'next-period',
      kind: 'next_period',
      status: 'estimated',
      title: lang === 'en' ? 'My next period' : 'Mes prochaines règles',
      dateLabel: `${formatReadableDate(snapshot.nextEstimatedStartIso, lang)} (${timingHint})`,
      explanation:
        lang === 'en'
          ? 'Estimated date based on your usual or measured rhythm — never guaranteed.'
          : 'Date estimée d’après votre rythme habituel ou mesuré — jamais garantie à l’heure près.',
    });
  }

  return events;
}
