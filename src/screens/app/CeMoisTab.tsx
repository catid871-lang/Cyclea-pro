import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  BarChart3,
  BatteryCharging,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  HeartPulse,
  Moon,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  DAILY_FLOW_LEVELS,
  MOOD_OPTIONS,
  SYMPTOM_OPTIONS,
  dailyLogSchema,
  type DailyLogInput,
} from '../../shared/validation';
import { ApiError, cycleaApi } from '../../services/api';
import { useOnboarding } from '../../context/OnboardingContext';
import { CYCLEA_MOTION } from '../../design/tokens';
import type { DailyLogEntry } from '../../types/app';
import {
  addDaysIso,
  computeCycleSnapshot,
  diffDaysIso,
  formatReadableDate,
  parseIsoLocal,
  toIsoDate,
} from '../../utils/cycleMath';
import { CycleWheel } from '../../components/app/CycleWheel';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassCard } from '../../components/ui/GlassCard';
import { IconBadge } from '../../components/ui/IconBadge';

type CeMoisSection = 'dashboard' | 'calendar' | 'stats';

const FLOW_LABELS: Record<(typeof DAILY_FLOW_LEVELS)[number], string> = {
  none: 'Aucun',
  light: 'Léger',
  medium: 'Modéré',
  heavy: 'Abondant',
};

const MOOD_LABELS: Record<(typeof MOOD_OPTIONS)[number], string> = {
  calm: 'Calme',
  happy: 'Sereine',
  sensitive: 'Sensible',
  tired: 'Fatiguée',
  stressed: 'Stressée',
};

const SYMPTOM_LABELS: Record<(typeof SYMPTOM_OPTIONS)[number], string> = {
  cramps: 'Crampes',
  headache: 'Maux de tête',
  bloating: 'Ballonnements',
  backache: 'Mal de dos',
  tender_breasts: 'Seins sensibles',
  acne: 'Peau / acné',
  nausea: 'Nausées',
  cravings: 'Fringales',
};

function makeEmptyLog(date: string): DailyLogInput {
  return {
    date,
    flow: 'none',
    symptoms: [],
    mood: 'calm',
    energy: 3,
    sleepQuality: 3,
    sleepHours: 7.5,
    painLevel: 0,
    notes: '',
  };
}

export function CeMoisTab() {
  const { authToken, user, language, setActiveTab } = useOnboarding();
  const todayIso = useMemo(() => toIsoDate(new Date()), []);
  const [section, setSection] = useState<CeMoisSection>('dashboard');
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [monthCursor, setMonthCursor] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [logs, setLogs] = useState<DailyLogEntry[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [formState, setFormState] = useState<DailyLogInput>(() => makeEmptyLog(todayIso));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState('');
  const [formError, setFormError] = useState('');
  const [historyFilter, setHistoryFilter] = useState<'all' | 'flow' | 'symptoms'>('all');

  const fetchLogs = useCallback(async () => {
    if (!authToken) return;
    setLoadingLogs(true);
    setLoadError('');
    try {
      const res = await cycleaApi.getCycleLogs(authToken);
      setLogs(res.logs);
    } catch (err) {
      setLoadError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de charger votre journal du cycle.'
      );
    } finally {
      setLoadingLogs(false);
    }
  }, [authToken]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const logsMap = useMemo(() => {
    const map: Record<string, DailyLogEntry> = {};
    for (const entry of logs) {
      map[entry.date] = entry;
    }
    return map;
  }, [logs]);

  // Sync daily editor whenever selectedDate or logsMap changes
  useEffect(() => {
    const existing = logsMap[selectedDate];
    if (existing) {
      setFormState({
        date: existing.date,
        flow: existing.flow,
        symptoms: existing.symptoms,
        mood: existing.mood,
        energy: existing.energy,
        sleepQuality: existing.sleepQuality,
        sleepHours: existing.sleepHours,
        painLevel: existing.painLevel,
        notes: existing.notes,
      });
    } else {
      setFormState(makeEmptyLog(selectedDate));
    }
    setFormError('');
    setSaveFeedback('');
  }, [logsMap, selectedDate]);

  const snapshot = useMemo(
    () => computeCycleSnapshot(user?.cycleProfile || null, logs, todayIso, language),
    [language, logs, todayIso, user?.cycleProfile]
  );

  const loggedDaysInCycle = useMemo(() => {
    if (!snapshot.startDateIso) return [];
    const maxSpan = snapshot.cycleLength || 35;
    return logs
      .map((l) => diffDaysIso(snapshot.startDateIso!, l.date) + 1)
      .filter((day) => day >= 1 && day <= maxSpan);
  }, [logs, snapshot.cycleLength, snapshot.startDateIso]);

  // 7-day thumb strip centered up to today
  const recentStripDates = useMemo(() => {
    const list: string[] = [];
    for (let i = -5; i <= 1; i += 1) {
      const iso = addDaysIso(todayIso, i);
      if (iso <= todayIso) list.push(iso);
    }
    return list;
  }, [todayIso]);

  // Calendar grid days
  const calendarCells = useMemo(() => {
    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Monday-first offset (0=Mon .. 6=Sun)
    const startOffset = (firstOfMonth.getDay() + 6) % 7;
    const cells: { iso: string; dayNumber: number }[] = [];
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push({
        iso: toIsoDate(new Date(year, month, d)),
        dayNumber: d,
      });
    }
    return { startOffset, cells, label: firstOfMonth.toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR', { month: 'long', year: 'numeric' }) };
  }, [language, monthCursor]);

  // Real statistics computed strictly from saved logs (zero invented numbers)
  const realStats = useMemo(() => {
    if (logs.length === 0) return null;
    const count = logs.length;
    const avgEnergy = logs.reduce((acc, l) => acc + l.energy, 0) / count;
    const avgSleepQ = logs.reduce((acc, l) => acc + l.sleepQuality, 0) / count;
    const avgSleepH = logs.reduce((acc, l) => acc + l.sleepHours, 0) / count;
    const avgPain = logs.reduce((acc, l) => acc + l.painLevel, 0) / count;
    const flowCount = logs.filter((l) => l.flow !== 'none').length;

    const symptomFreq = new Map<string, number>();
    const moodFreq = new Map<string, number>();
    for (const l of logs) {
      moodFreq.set(l.mood, (moodFreq.get(l.mood) || 0) + 1);
      for (const s of l.symptoms) {
        symptomFreq.set(s, (symptomFreq.get(s) || 0) + 1);
      }
    }

    const topMoodEntry = Array.from(moodFreq.entries()).sort((a, b) => b[1] - a[1])[0];
    const topSymptoms = Array.from(symptomFreq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return {
      count,
      flowCount,
      avgEnergy: avgEnergy.toFixed(1),
      avgSleepQ: avgSleepQ.toFixed(1),
      avgSleepH: avgSleepH.toFixed(1),
      avgPain: avgPain.toFixed(1),
      topMood: topMoodEntry
        ? MOOD_LABELS[topMoodEntry[0] as keyof typeof MOOD_LABELS]
        : null,
      topSymptoms,
    };
  }, [logs]);

  const filteredHistory = useMemo(() => {
    return logs.filter((entry) => {
      if (historyFilter === 'flow') return entry.flow !== 'none';
      if (historyFilter === 'symptoms')
        return entry.symptoms.length > 0 || entry.painLevel > 0;
      return true;
    });
  }, [historyFilter, logs]);

  const toggleSymptom = (sym: (typeof SYMPTOM_OPTIONS)[number]) => {
    setFormState((prev) => {
      const exists = prev.symptoms.includes(sym);
      return {
        ...prev,
        symptoms: exists
          ? prev.symptoms.filter((s) => s !== sym)
          : [...prev.symptoms, sym],
      };
    });
  };

  const handleSaveDay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setFormError('');
    setSaveFeedback('');

    const parsed = dailyLogSchema.safeParse(formState);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message || 'Veuillez vérifier votre saisie.');
      return;
    }

    setSaving(true);
    try {
      const res = await cycleaApi.upsertDailyLog(authToken, parsed.data);
      setLogs((prev) => {
        const filtered = prev.filter((item) => item.date !== res.log.date);
        return [res.log, ...filtered].sort((a, b) => b.date.localeCompare(a.date));
      });
      setSaveFeedback(`Saisie du ${formatReadableDate(res.log.date, language)} enregistrée.`);
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : 'Impossible d’enregistrer cette journée.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDay = async () => {
    if (!authToken || !logsMap[selectedDate]) return;
    setDeleting(true);
    setFormError('');
    try {
      await cycleaApi.deleteDailyLog(authToken, selectedDate);
      setLogs((prev) => prev.filter((l) => l.date !== selectedDate));
      setSaveFeedback('Entrée journalière supprimée.');
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de supprimer cette saisie.'
      );
    } finally {
      setDeleting(false);
    }
  };

  const selectedEntry = logsMap[selectedDate];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={CYCLEA_MOTION.screenTransition}
      className="space-y-6"
    >
      {/* Top Section Header & Sub-view Segmented Control */}
      <GlassCard className="p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
              {language === 'en' ? 'This Month · Real-data tracking' : 'Ce mois · Suivi personnel réel'}
            </p>
            <h1
              className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]"
              style={{ textWrap: 'balance' }}
            >
              {user?.firstName
                ? `${user.firstName}, votre rythme du mois`
                : 'Votre rythme du mois'}
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Vues de Ce mois"
            className="inline-flex items-center gap-1 rounded-2xl p-1 bg-[#F8F7FC]/66 dark:bg-[#1B1E36]/66 border border-[#FFFFFF]/82 dark:border-[#F8F7FC]/22 self-start sm:self-auto"
          >
            {(
              [
                { id: 'dashboard', label: 'Tableau & Journal' },
                { id: 'calendar', label: 'Calendrier' },
                { id: 'stats', label: 'Historique & Stats' },
              ] as const
            ).map((tab) => {
              const active = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSection(tab.id)}
                  className={`min-h-[40px] px-3 sm:px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] text-[#20212B] border border-[#FFFFFF] shadow-sm'
                      : 'text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#F8F7FC]/50 dark:hover:bg-[#F8F7FC]/12'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {loadError && (
          <div
            role="alert"
            className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-3.5 text-sm text-[#20212B] dark:text-[#F8F7FC]"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]" />
              <span>{loadError}</span>
            </div>
            <button
              type="button"
              onClick={fetchLogs}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Réessayer
            </button>
          </div>
        )}
      </GlassCard>

      {/* DASHBOARD + DAILY TRACKER */}
      {section === 'dashboard' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Column: Circular Wheel & Indicative Cycle Summary */}
          <div className="xl:col-span-5 space-y-6">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <h2 className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Cycle circulaire
                </h2>
                <span className="text-xs font-semibold tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                  {snapshot.cycleLength ? `${snapshot.cycleLength} j` : 'Durée variable'}
                </span>
              </div>

              <CycleWheel
                snapshot={snapshot}
                loggedDaysInCycle={loggedDaysInCycle}
                lang={language}
                trackingPreferences={user?.cycleProfile?.trackingPreferences}
              />

              <p className="mt-4 text-[13px] leading-relaxed text-[#4C5066] dark:text-[#DCE2EC] text-center">
                {snapshot.phaseNote}
              </p>

              {/* Transparent Cycle Indicators */}
              <div className="mt-5 pt-4 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 grid grid-cols-2 gap-3 text-xs">
                <GlassCard variant="inset" className="p-3.5">
                  <span className="block text-[#4C5066] dark:text-[#DCE2EC]">
                    Prochain cycle (indicatif)
                  </span>
                  <span className="mt-1 block font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                    {snapshot.nextEstimatedStartIso
                      ? `${formatReadableDate(snapshot.nextEstimatedStartIso, language)} (${
                          snapshot.daysUntilNextStart !== null && snapshot.daysUntilNextStart >= 0
                            ? `dans ${snapshot.daysUntilNextStart} j`
                            : 'dépassé'
                        })`
                      : 'Renseignez Jour 1 & durée'}
                  </span>
                </GlassCard>

                <GlassCard variant="inset" className="p-3.5">
                  <span className="block text-[#4C5066] dark:text-[#DCE2EC]">
                    Jours journalisés
                  </span>
                  <span className="mt-1 block font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                    {loadingLogs ? 'Chargement…' : `${logs.length} entrée${logs.length > 1 ? 's' : ''}`}
                  </span>
                </GlassCard>
              </div>

              {!snapshot.hasStartDate && (
                <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                  <GlassButton
                    fullWidth
                    variant="secondary"
                    onClick={() => setActiveTab('parametres')}
                  >
                    Régler mes repères de cycle
                  </GlassButton>
                </div>
              )}

              <div className="mt-4">
                <GlassButton
                  fullWidth
                  variant="secondary"
                  onClick={() => setActiveTab('madova')}
                  icon={<Sparkles className="h-4 w-4" />}
                >
                  Échanger avec Madova
                </GlassButton>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Interactive Daily Log Detail */}
          <div className="xl:col-span-7">
            <GlassCard className="p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                    Détail quotidien
                  </p>
                  <h2 className="mt-0.5 font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC] capitalize">
                    {formatReadableDate(selectedDate, language)}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    max={todayIso}
                    value={selectedDate}
                    onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
                    aria-label="Choisir une date à journaliser"
                    className="min-h-[40px] rounded-xl border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/75 dark:bg-[#111322]/50 px-3 text-xs font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]"
                  />
                </div>
              </div>

              {/* Horizontal Thumb Date Scroller */}
              <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
                {recentStripDates.map((iso) => {
                  const dt = parseIsoLocal(iso);
                  const active = iso === selectedDate;
                  const hasEntry = Boolean(logsMap[iso]);
                  const hasFlow = logsMap[iso]?.flow && logsMap[iso].flow !== 'none';
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => setSelectedDate(iso)}
                      aria-pressed={active}
                      className={`min-w-[54px] min-h-[58px] rounded-2xl px-2.5 py-2 flex flex-col items-center justify-center border transition-all cursor-pointer shrink-0 ${
                        active
                          ? 'bg-gradient-to-b from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border-[#FFFFFF] text-[#20212B] shadow-sm'
                          : 'bg-[#F8F7FC]/55 dark:bg-[#F8F7FC]/8 border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 text-[#20212B] dark:text-[#F8F7FC]'
                      }`}
                    >
                      <span className="text-[10.5px] font-medium uppercase">
                        {dt.toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR', { weekday: 'short' }).slice(0, 3)}
                      </span>
                      <span className="text-sm font-bold tabular-nums mt-0.5">
                        {dt.getDate()}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mt-1 h-1.5 w-1.5 rounded-full ${
                          hasFlow
                            ? 'bg-[#6B3354]'
                            : hasEntry
                            ? 'bg-[#3B6488]'
                            : 'bg-transparent'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSaveDay} className="mt-6 space-y-5">
                {/* 1. Suivi menstruel (Flux) */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <IconBadge size="sm" tone="rose" className="h-8 w-8 rounded-lg">
                      <Droplets className="h-4 w-4 opacity-100" aria-hidden="true" />
                    </IconBadge>
                    <span className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      Suivi menstruel (flux)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {DAILY_FLOW_LEVELS.map((lvl) => {
                      const active = formState.flow === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setFormState((p) => ({ ...p, flow: lvl }))}
                          aria-pressed={active}
                          className={`min-h-[44px] rounded-xl px-3 text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'border-[#EBA8D1] bg-[#FAECF4] text-[#20212B] shadow-sm'
                              : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                          }`}
                        >
                          {FLOW_LABELS[lvl]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Humeur */}
                <div className="space-y-2">
                  <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                    Humeur dominante
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {MOOD_OPTIONS.map((m) => {
                      const active = formState.mood === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setFormState((p) => ({ ...p, mood: m }))}
                          aria-pressed={active}
                          className={`min-h-[42px] rounded-xl px-3.5 text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'border-[#D9C9F0] bg-[#EFEAF9] text-[#20212B] shadow-sm'
                              : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                          }`}
                        >
                          {MOOD_LABELS[m]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Énergie & Douleurs (1-5 and 0-5 scales) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <GlassCard variant="inset" className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                        <BatteryCharging className="h-4 w-4 opacity-100 text-[#20212B] dark:text-[#B9DDF2]" />
                        <span>Énergie</span>
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[#3B6488] dark:text-[#B9DDF2]">
                        {formState.energy} / 5
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setFormState((p) => ({ ...p, energy: val }))}
                          aria-pressed={formState.energy === val}
                          className={`min-h-[40px] rounded-xl text-xs font-semibold tabular-nums border cursor-pointer ${
                            formState.energy === val
                              ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B]'
                              : 'border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/40 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </GlassCard>

                  <GlassCard variant="inset" className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                        <HeartPulse className="h-4 w-4 opacity-100 text-[#20212B] dark:text-[#EBA8D1]" />
                        <span>Douleurs</span>
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[#6B3354] dark:text-[#F2C6DE]">
                        {formState.painLevel} / 5
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-1">
                      {[0, 1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setFormState((p) => ({ ...p, painLevel: val }))}
                          aria-pressed={formState.painLevel === val}
                          className={`min-h-[40px] rounded-xl text-xs font-semibold tabular-nums border cursor-pointer ${
                            formState.painLevel === val
                              ? 'border-[#EBA8D1] bg-[#FAECF4] text-[#20212B]'
                              : 'border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/40 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </GlassCard>
                </div>

                {/* 4. Sommeil */}
                <GlassCard variant="inset" className="p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      <Moon className="h-4 w-4 opacity-100 text-[#20212B] dark:text-[#D9C9F0]" />
                      <span>Sommeil</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <label htmlFor="sleep-hours" className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                        Durée (h) :
                      </label>
                      <input
                        id="sleep-hours"
                        type="number"
                        min={0}
                        max={16}
                        step={0.5}
                        value={formState.sleepHours}
                        onChange={(e) =>
                          setFormState((p) => ({
                            ...p,
                            sleepHours: Math.min(16, Math.max(0, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-20 min-h-[38px] rounded-xl border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/80 dark:bg-[#111322]/55 px-2.5 text-sm font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setFormState((p) => ({ ...p, sleepQuality: q }))}
                        aria-pressed={formState.sleepQuality === q}
                        className={`min-h-[40px] rounded-xl text-xs font-semibold tabular-nums border cursor-pointer ${
                          formState.sleepQuality === q
                            ? 'border-[#D9C9F0] bg-[#EFEAF9] text-[#20212B]'
                            : 'border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/40 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                        }`}
                      >
                        Qualité {q}
                      </button>
                    ))}
                  </div>
                </GlassCard>

                {/* 5. Symptômes */}
                <div className="space-y-2">
                  <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                    Symptômes observés
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SYMPTOM_OPTIONS.map((sym) => {
                      const active = formState.symptoms.includes(sym);
                      return (
                        <button
                          key={sym}
                          type="button"
                          onClick={() => toggleSymptom(sym)}
                          aria-pressed={active}
                          className={`min-h-[42px] rounded-xl px-3 text-xs font-semibold border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                            active
                              ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B] shadow-sm'
                              : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5 opacity-100" aria-hidden="true" />}
                          <span>{SYMPTOM_LABELS[sym]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 6. Notes personnelles */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="daily-notes"
                      className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                    >
                      Notes personnelles (facultatif)
                    </label>
                    <span className="text-[11px] tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                      {formState.notes.length} / 500
                    </span>
                  </div>
                  <textarea
                    id="daily-notes"
                    rows={3}
                    maxLength={500}
                    placeholder="Ressenti du jour, contexte, alimentation, activité…"
                    value={formState.notes}
                    onChange={(e) => setFormState((p) => ({ ...p, notes: e.target.value }))}
                    className="w-full rounded-2xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/72 dark:bg-[#111322]/48 backdrop-blur-md p-3.5 text-sm text-[#20212B] dark:text-[#F8F7FC] placeholder:text-[#4C5066]/70 dark:placeholder:text-[#DCE2EC]/55 focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                    {formError}
                  </p>
                )}

                {saveFeedback && (
                  <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                    {saveFeedback}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  {selectedEntry && (
                    <GlassButton
                      type="button"
                      variant="secondary"
                      loading={deleting}
                      onClick={handleDeleteDay}
                      icon={<Trash2 className="h-4 w-4" />}
                      className="sm:w-auto"
                    >
                      Effacer ce jour
                    </GlassButton>
                  )}
                  <GlassButton
                    type="submit"
                    fullWidth
                    loading={saving}
                    icon={<Plus className="h-4 w-4" />}
                  >
                    {selectedEntry ? 'Mettre à jour ce jour' : 'Enregistrer ce jour'}
                  </GlassButton>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      )}

      {/* CALENDAR SUB-VIEW */}
      {section === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <IconBadge size="sm" tone="glacier">
                    <CalendarIcon className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <h2 className="font-secondary text-xl font-semibold capitalize text-[#20212B] dark:text-[#F8F7FC]">
                    {calendarCells.label}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Mois précédent"
                    onClick={() =>
                      setMonthCursor(
                        (d) => new Date(d.getFullYear(), d.getMonth() - 1, 1)
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4 opacity-100" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const now = new Date();
                      setMonthCursor(new Date(now.getFullYear(), now.getMonth(), 1));
                      setSelectedDate(todayIso);
                    }}
                    className="min-h-[40px] px-3 rounded-xl bg-[#F8F7FC]/75 dark:bg-[#1B1E36] border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] cursor-pointer"
                  >
                    Aujourd’hui
                  </button>
                  <button
                    type="button"
                    aria-label="Mois suivant"
                    onClick={() =>
                      setMonthCursor(
                        (d) => new Date(d.getFullYear(), d.getMonth() + 1, 1)
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4 opacity-100" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
                {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((wd) => (
                  <span key={wd} className="py-1">
                    {wd}
                  </span>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-1.5">
                {Array.from({ length: calendarCells.startOffset }).map((_, idx) => (
                  <div key={`pad-${idx}`} aria-hidden="true" className="min-h-[48px]" />
                ))}

                {calendarCells.cells.map((cell) => {
                  const entry = logsMap[cell.iso];
                  const isSelected = selectedDate === cell.iso;
                  const isToday = todayIso === cell.iso;
                  const highlightFlow =
                    user?.cycleProfile?.trackingPreferences?.highlightFlowDays ?? true;
                  const isRecordedFlow =
                    highlightFlow && Boolean(entry && entry.flow !== 'none');
                  const isEstimatedFlow =
                    highlightFlow &&
                    !isRecordedFlow &&
                    snapshot.estimatedPeriodDates.has(cell.iso);
                  const isFuture = cell.iso > todayIso;

                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      onClick={() => setSelectedDate(cell.iso)}
                      aria-label={`Jour ${cell.iso}`}
                      className={`min-h-[50px] rounded-2xl p-1.5 flex flex-col items-center justify-center border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border-[#FFFFFF] text-[#20212B] shadow-sm'
                          : isRecordedFlow
                          ? 'bg-[#FAECF4] border-[#EBA8D1] text-[#20212B]'
                          : isEstimatedFlow
                          ? 'bg-[#F8F7FC]/45 dark:bg-[#1B1E36]/45 border-dashed border-[#EBA8D1] text-[#20212B] dark:text-[#F8F7FC]'
                          : 'bg-[#F8F7FC]/50 dark:bg-[#F8F7FC]/8 border-[#FFFFFF]/70 dark:border-[#F8F7FC]/16 text-[#20212B] dark:text-[#F8F7FC]'
                      } ${isFuture && !isEstimatedFlow ? 'opacity-65' : ''}`}
                    >
                      <span
                        className={`text-xs tabular-nums ${
                          isToday ? 'font-extrabold underline underline-offset-2' : 'font-semibold'
                        }`}
                      >
                        {cell.dayNumber}
                      </span>
                      <span className="mt-1 flex items-center gap-1 h-2">
                        {isRecordedFlow && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6B3354]" />
                        )}
                        {entry && (entry.symptoms.length > 0 || entry.painLevel > 0) && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3B6488]" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Clean unboxed legend */}
              <div className="mt-5 pt-4 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EBA8D1]" />
                  Règles enregistrées
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[#EBA8D1]" />
                  Fenêtre indicative
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3B6488]" />
                  Symptômes saisis
                </span>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                    Fiche du jour sélectionné
                  </p>
                  <h3 className="font-secondary text-xl font-semibold capitalize text-[#20212B] dark:text-[#F8F7FC]">
                    {formatReadableDate(selectedDate, language)}
                  </h3>
                </div>
              </div>

              {selectedEntry ? (
                <div className="space-y-3 text-sm">
                  <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14 border-y border-[#FFFFFF]/60 dark:border-[#F8F7FC]/14">
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#4C5066] dark:text-[#DCE2EC]">Flux</span>
                      <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                        {FLOW_LABELS[selectedEntry.flow]}
                      </span>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#4C5066] dark:text-[#DCE2EC]">Humeur</span>
                      <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                        {MOOD_LABELS[selectedEntry.mood]}
                      </span>
                    </div>
                    <div className="py-2.5 flex justify-between tabular-nums">
                      <span className="text-[#4C5066] dark:text-[#DCE2EC]">Énergie · Douleur</span>
                      <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                        {selectedEntry.energy}/5 · {selectedEntry.painLevel}/5
                      </span>
                    </div>
                    <div className="py-2.5 flex justify-between tabular-nums">
                      <span className="text-[#4C5066] dark:text-[#DCE2EC]">Sommeil</span>
                      <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                        {selectedEntry.sleepHours}h (qualité {selectedEntry.sleepQuality}/5)
                      </span>
                    </div>
                  </div>
                  {selectedEntry.symptoms.length > 0 && (
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                      Symptômes :{' '}
                      <strong className="text-[#20212B] dark:text-[#F8F7FC]">
                        {selectedEntry.symptoms
                          .map((s) => SYMPTOM_LABELS[s])
                          .join(' · ')}
                      </strong>
                    </p>
                  )}
                  {selectedEntry.notes && (
                    <GlassCard variant="inset" className="p-3 text-xs text-[#20212B] dark:text-[#F8F7FC]">
                      {selectedEntry.notes}
                    </GlassCard>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#4C5066] dark:text-[#DCE2EC]">
                  Aucune donnée enregistrée pour cette date.
                  {snapshot.estimatedPeriodDates.has(selectedDate) &&
                    ' Cette date figure dans votre fenêtre indicative de prochain cycle.'}
                </p>
              )}

              {selectedDate <= todayIso && (
                <GlassButton
                  fullWidth
                  onClick={() => setSection('dashboard')}
                >
                  {selectedEntry ? 'Modifier cette journée' : 'Saisir cette journée'}
                </GlassButton>
              )}
            </GlassCard>
          </div>
        </div>
      )}

      {/* HISTORY, STATS & INDICATIVE PREDICTIONS */}
      {section === 'stats' && (
        <div className="space-y-6">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <IconBadge size="sm" tone="lavender">
                <BarChart3 className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
              </IconBadge>
              <div>
                <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Statistiques réelles & repères
                </h2>
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  Calculées uniquement à partir de vos saisies enregistrées — aucune valeur simulée.
                </p>
              </div>
            </div>

            {!realStats ? (
              <GlassCard variant="inset" className="mt-5 p-6 text-center space-y-3">
                <p className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Aucune statistique disponible pour le moment
                </p>
                <p className="text-sm text-[#4C5066] dark:text-[#DCE2EC] max-w-md mx-auto">
                  Enregistrez au moins une journée dans votre journal pour voir apparaître vos moyennes réelles d’énergie, de sommeil et de confort.
                </p>
                <div className="pt-1 flex justify-center">
                  <GlassButton onClick={() => setSection('dashboard')}>
                    Journaliser aujourd’hui
                  </GlassButton>
                </div>
              </GlassCard>
            ) : (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <GlassCard variant="inset" className="p-4">
                    <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                      Jours saisis
                    </span>
                    <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                      {realStats.count}
                    </p>
                    <span className="text-[11px] text-[#4C5066] dark:text-[#DCE2EC]">
                      dont {realStats.flowCount} avec flux
                    </span>
                  </GlassCard>

                  <GlassCard variant="inset" className="p-4">
                    <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                      Énergie moyenne
                    </span>
                    <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                      {realStats.avgEnergy}/5
                    </p>
                    <span className="text-[11px] text-[#4C5066] dark:text-[#DCE2EC]">
                      Humeur fréquente : {realStats.topMood || '—'}
                    </span>
                  </GlassCard>

                  <GlassCard variant="inset" className="p-4">
                    <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                      Sommeil moyen
                    </span>
                    <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                      {realStats.avgSleepH}h
                    </p>
                    <span className="text-[11px] text-[#4C5066] dark:text-[#DCE2EC]">
                      Qualité {realStats.avgSleepQ}/5
                    </span>
                  </GlassCard>

                  <GlassCard variant="inset" className="p-4">
                    <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                      Douleur moyenne
                    </span>
                    <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                      {realStats.avgPain}/5
                    </p>
                    <span className="text-[11px] text-[#4C5066] dark:text-[#DCE2EC]">
                      Sur vos {realStats.count} journées
                    </span>
                  </GlassCard>
                </div>

                {realStats.topSymptoms.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      Symptômes les plus fréquents (données réelles)
                    </h3>
                    <div className="space-y-2">
                      {realStats.topSymptoms.map(([key, count]) => {
                        const pct = Math.round((count / realStats.count) * 100);
                        return (
                          <div key={key} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-medium text-[#20212B] dark:text-[#F8F7FC]">
                                {SYMPTOM_LABELS[key as keyof typeof SYMPTOM_LABELS] || key}
                              </span>
                              <span className="tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                                {count} fois ({pct}%)
                              </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-[#DCE2EC]/70 dark:bg-[#1B1E36] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#83B9E0] via-[#D9C9F0] to-[#EBA8D1]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </GlassCard>

          {/* Chronological History List */}
          <GlassCard className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Historique des saisies
              </h2>
              <div className="inline-flex gap-1 rounded-xl p-1 bg-[#F8F7FC]/66 dark:bg-[#1B1E36]/66 border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20">
                {(
                  [
                    { id: 'all', label: 'Toutes' },
                    { id: 'flow', label: 'Avec règles' },
                    { id: 'symptoms', label: 'Symptômes' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setHistoryFilter(f.id)}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                      historyFilter === f.id
                        ? 'bg-gradient-to-r from-[#B9DDF2] to-[#D9C9F0] text-[#20212B]'
                        : 'text-[#4C5066] dark:text-[#DCE2EC]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredHistory.length === 0 ? (
              <p className="mt-4 text-sm text-[#4C5066] dark:text-[#DCE2EC]">
                Aucune entrée ne correspond à ce filtre.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
                {filteredHistory.map((entry) => (
                  <button
                    key={entry.date}
                    type="button"
                    onClick={() => {
                      setSelectedDate(entry.date);
                      setSection('dashboard');
                    }}
                    className="w-full py-3.5 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left hover:bg-[#F8F7FC]/45 dark:hover:bg-[#F8F7FC]/8 rounded-xl transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-semibold capitalize text-[#20212B] dark:text-[#F8F7FC]">
                        {formatReadableDate(entry.date, language)}
                      </p>
                      <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                        Flux : {FLOW_LABELS[entry.flow]} · Humeur : {MOOD_LABELS[entry.mood]}
                        {entry.symptoms.length > 0 &&
                          ` · ${entry.symptoms.map((s) => SYMPTOM_LABELS[s]).join(', ')}`}
                      </p>
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-[#3B6488] dark:text-[#B9DDF2] shrink-0">
                      Énergie {entry.energy}/5 · Sommeil {entry.sleepHours}h · Douleur {entry.painLevel}/5
                    </span>
                  </button>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      )}
    </motion.div>
  );
}
