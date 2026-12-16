import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  BarChart3,
  Bell,
  BellOff,
  Calendar as CalendarIcon,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplets,
  Heart,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { getCycleaDict } from '../../design/i18n';
import {
  CYCLEA_MOTION,
} from '../../design/tokens';
import {
  dailyLogSchema,
  type DailyLogInput,
} from '../../shared/validation';
import { ApiError, cycleaApi } from '../../services/api';
import { useOnboarding } from '../../context/OnboardingContext';
import type { CycleHistoryRecord, DailyLogEntry } from '../../types/app';
import {
  buildCycleEpisodes,
  buildTimelineEvents,
  computeCycleSnapshot,
  computeRealCycleAnalytics,
  diffDaysIso,
  formatReadableDate,
  formatShortDayMonth,
  formatTodayBannerDate,
  getIntlLocale,
  toIsoDate,
} from '../../utils/cycleMath';
import { CycleSixChart } from '../../components/app/CycleSixChart';
import { LivingCycleOrb } from '../../components/app/LivingCycleOrb';
import { LivingJournalForm } from '../../components/app/LivingJournalForm';
import { PastPeriodModal } from '../../components/app/PastPeriodModal';
import { CycleaMark } from '../../components/ui/CycleaMark';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassCard } from '../../components/ui/GlassCard';
import { IconBadge } from '../../components/ui/IconBadge';
import { MadovaEmblem } from '../../components/ui/MadovaEmblem';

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
  const {
    authToken,
    user,
    language,
    welcomeBanner,
    dismissWelcomeBanner,
    setActiveTab,
    openSettingsSection,
  } = useOnboarding();
  const dict = getCycleaDict(language);
  const intlLocale = getIntlLocale(language);

  const todayDate = useMemo(() => new Date(), []);
  const todayIso = useMemo(() => toIsoDate(todayDate), [todayDate]);
  const journalRef = useRef<HTMLDivElement | null>(null);

  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [pastModalOpen, setPastModalOpen] = useState<boolean>(false);
  const [monthCursor, setMonthCursor] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [logs, setLogs] = useState<DailyLogEntry[]>([]);
  const [cycleHistory, setCycleHistory] = useState<CycleHistoryRecord[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [formState, setFormState] = useState<DailyLogInput>(() => makeEmptyLog(todayIso));
  const [savingDay, setSavingDay] = useState(false);
  const [deletingDay, setDeletingDay] = useState(false);
  const [savingPastPeriod, setSavingPastPeriod] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState('');
  const [formError, setFormError] = useState('');
  const [historyFeedback, setHistoryFeedback] = useState('');

  const fetchAllData = useCallback(async () => {
    if (!authToken) return;
    setLoadingData(true);
    setLoadError('');
    try {
      const [logsRes, histRes] = await Promise.all([
        cycleaApi.getCycleLogs(authToken),
        cycleaApi.getCycleHistory(authToken).catch(() => ({ history: [] as CycleHistoryRecord[] })),
      ]);
      setLogs(logsRes.logs);
      setCycleHistory(histRes.history);
    } catch (err) {
      setLoadError(err instanceof ApiError ? err.message : dict.ceMois.loadErrorFallback);
    } finally {
      setLoadingData(false);
    }
  }, [authToken, dict.ceMois.loadErrorFallback]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const logsMap = useMemo(() => {
    const map: Record<string, DailyLogEntry> = {};
    for (const entry of logs) {
      map[entry.date] = entry;
    }
    return map;
  }, [logs]);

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

  const episodes = useMemo(
    () => buildCycleEpisodes(cycleHistory, logs),
    [cycleHistory, logs]
  );

  const analytics = useMemo(
    () => computeRealCycleAnalytics(episodes, language),
    [episodes, language]
  );

  const snapshot = useMemo(
    () =>
      computeCycleSnapshot(
        user?.cycleProfile || null,
        logs,
        todayIso,
        language,
        cycleHistory
      ),
    [cycleHistory, language, logs, todayIso, user?.cycleProfile]
  );

  const timelineEvents = useMemo(
    () => buildTimelineEvents(snapshot, todayIso, language),
    [language, snapshot, todayIso]
  );

  const loggedDaysInCycle = useMemo(() => {
    if (!snapshot.startDateIso) return [];
    const maxSpan = snapshot.cycleLength || 35;
    return logs
      .map((l) => diffDaysIso(snapshot.startDateIso!, l.date) + 1)
      .filter((day) => day >= 1 && day <= maxSpan);
  }, [logs, snapshot.cycleLength, snapshot.startDateIso]);

  const calendarCells = useMemo(() => {
    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstOfMonth.getDay() + 6) % 7;
    const cells: { iso: string; dayNumber: number }[] = [];
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push({
        iso: toIsoDate(new Date(year, month, d)),
        dayNumber: d,
      });
    }
    const weekdayNames: string[] = [];
    // Compute 7 Monday-first localized weekday headers cleanly
    for (let i = 0; i < 7; i += 1) {
      const sample = new Date(2026, 0, 5 + i); // Jan 5 2026 is Monday
      weekdayNames.push(
        sample.toLocaleDateString(intlLocale, { weekday: 'short' }).slice(0, 3)
      );
    }
    return {
      startOffset,
      cells,
      weekdayNames,
      label: firstOfMonth.toLocaleDateString(intlLocale, {
        month: 'long',
        year: 'numeric',
      }),
    };
  }, [intlLocale, monthCursor]);

  const scrollToJournal = () => {
    journalRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSaveDay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setFormError('');
    setSaveFeedback('');

    const parsed = dailyLogSchema.safeParse(formState);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message || dict.ceMois.saveErrorFallback);
      return;
    }

    setSavingDay(true);
    try {
      const res = await cycleaApi.upsertDailyLog(authToken, parsed.data);
      setLogs((prev) => {
        const filtered = prev.filter((item) => item.date !== res.log.date);
        return [res.log, ...filtered].sort((a, b) => b.date.localeCompare(a.date));
      });
      setSaveFeedback(
        dict.ceMois.journalSavedFeedback(formatReadableDate(res.log.date, language))
      );
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : dict.ceMois.saveErrorFallback);
    } finally {
      setSavingDay(false);
    }
  };

  const handleDeleteDay = async () => {
    if (!authToken || !logsMap[selectedDate]) return;
    setDeletingDay(true);
    setFormError('');
    try {
      await cycleaApi.deleteDailyLog(authToken, selectedDate);
      setLogs((prev) => prev.filter((l) => l.date !== selectedDate));
      setSaveFeedback(dict.ceMois.journalDeletedFeedback);
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : dict.ceMois.saveErrorFallback);
    } finally {
      setDeletingDay(false);
    }
  };

  const handleAddPastPeriod = async (payload: { startDate: string; endDate?: string }) => {
    if (!authToken) return;
    setSavingPastPeriod(true);
    setHistoryFeedback('');
    try {
      const res = await cycleaApi.addCycleHistoryEntry(authToken, payload);
      setCycleHistory((prev) =>
        [...prev, res.entry].sort((a, b) => a.startDate.localeCompare(b.startDate))
      );
      setHistoryFeedback(dict.ceMois.pastPeriodSaved);
    } finally {
      setSavingPastPeriod(false);
    }
  };

  const handleDeletePastPeriod = async (id: string) => {
    if (!authToken) return;
    try {
      await cycleaApi.deleteCycleHistoryEntry(authToken, id);
      setCycleHistory((prev) => prev.filter((c) => c.id !== id));
    } catch {
      // Ignore silent failure
    }
  };

  const notifEnabled = Boolean(
    user?.notificationSettings?.notificationsEnabled ?? user?.finalSetup?.notificationsEnabled
  );

  const selectedCalEntry = logsMap[selectedDate];
  const highlightFlow = user?.cycleProfile?.trackingPreferences?.highlightFlowDays ?? true;
  const showProbablePreg =
    (user?.cycleProfile?.trackingPreferences?.showFertileWindow ?? true) ||
    (user?.cycleProfile?.trackingPreferences?.showOvulationWindow ?? true);

  const madovaContextualPrompt =
    snapshot.periodKey === 'period'
      ? dict.ceMois.periods.period.explanation
      : snapshot.periodKey === 'probable_pregnancy'
      ? dict.ceMois.periods.probable_pregnancy.explanation
      : dict.ceMois.madovaDefaultNote;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={CYCLEA_MOTION.screenTransition}
      className="space-y-6 pb-8 min-w-0"
    >
      {welcomeBanner && (
        <div role="status" aria-live="polite">
          <GlassCard
            variant="inset"
            className="p-4 sm:p-5 border border-[#83B9E0]/60 dark:border-[#B9DDF2]/35 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4FC] dark:bg-[#1B1E36] border border-[#83B9E0]/55">
                <CheckCircle2
                  className="h-5 w-5 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]"
                  aria-hidden="true"
                />
              </span>
              <p className="text-sm sm:text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {welcomeBanner}
              </p>
            </div>
            <button
              type="button"
              onClick={dismissWelcomeBanner}
              aria-label="Fermer le message de bienvenue"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#4C5066] dark:text-[#DCE2EC] hover:bg-[#EAF4FC]/70 dark:hover:bg-[#1B1E36] transition-colors cursor-pointer shrink-0"
            >
              <X className="h-4 w-4 opacity-100" aria-hidden="true" />
            </button>
          </GlassCard>
        </div>
      )}

      {/* A. COMPACT ELEGANT HEADER */}
      <GlassCard className="p-4 sm:p-6 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F8F7FC] border border-[#B9DDF2] shadow-sm">
              <CycleaMark size={26} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                CYCLEA · {dict.ceMois.headerTagline}
              </p>
              <h1
                className="mt-0.5 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]"
                style={{ textWrap: 'balance' }}
              >
                {user?.firstName
                  ? dict.ceMois.greetingNamed(user.firstName)
                  : dict.ceMois.greetingUnnamed}
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm capitalize text-[#4C5066] dark:text-[#DCE2EC]">
                {formatTodayBannerDate(todayDate, language)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openSettingsSection('notifications')}
            className="min-h-[44px] px-3.5 rounded-2xl border border-[#FFFFFF]/85 dark:border-[#F8F7FC]/22 bg-[#F8F7FC]/72 dark:bg-[#1B1E36]/68 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] inline-flex items-center gap-2 self-start sm:self-center hover:bg-[#EAF4FC] dark:hover:bg-[#1B1E36] transition-colors cursor-pointer shrink-0"
          >
            {notifEnabled ? (
              <Bell className="h-4 w-4 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]" aria-hidden="true" />
            ) : (
              <BellOff className="h-4 w-4 opacity-100 text-[#4C5066] dark:text-[#DCE2EC]" aria-hidden="true" />
            )}
            <span>{notifEnabled ? dict.ceMois.notificationsOn : dict.ceMois.notificationsOff}</span>
          </button>
        </div>

        {loadError && (
          <div
            role="alert"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-3.5 text-sm text-[#20212B] dark:text-[#F8F7FC]"
          >
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="h-4 w-4 opacity-100 text-[#6B3354] dark:text-[#EBA8D1] shrink-0" />
              <span>{loadError}</span>
            </div>
            <button
              type="button"
              onClick={fetchAllData}
              className="min-h-[40px] px-3 text-xs font-semibold underline cursor-pointer"
            >
              {dict.common.retry}
            </button>
          </div>
        )}
      </GlassCard>

      {/* B. CYCLE ORB + C. UPCOMING EVENTS (Responsive 2-col on desktop, airy vertical stack on Android) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 min-w-0 space-y-6">
          <GlassCard className="p-5 sm:p-7 min-w-0">
            <LivingCycleOrb
              snapshot={snapshot}
              loggedDaysInCycle={loggedDaysInCycle}
              lang={language}
              trackingPreferences={user?.cycleProfile?.trackingPreferences}
              calendarOpen={calendarOpen}
              onToggleCalendar={() => setCalendarOpen((v) => !v)}
              onConfigureCycle={() => openSettingsSection('cycle')}
              onJumpToJournal={scrollToJournal}
            />
          </GlassCard>

          {/* INTEGRATED MONTHLY CALENDAR (shown smoothly when opened) */}
          {calendarOpen && (
            <GlassCard className="p-5 sm:p-6 space-y-5 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <IconBadge size="sm" tone="glacier">
                    <CalendarIcon className="h-4 w-4 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <h3 className="font-secondary text-lg sm:text-xl font-semibold capitalize text-[#20212B] dark:text-[#F8F7FC]">
                    {calendarCells.label}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={dict.common.previous}
                    onClick={() =>
                      setMonthCursor((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] cursor-pointer"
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
                    className="min-h-[44px] px-3 rounded-xl bg-[#F8F7FC]/80 dark:bg-[#1B1E36] border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] cursor-pointer"
                  >
                    {dict.common.today}
                  </button>
                  <button
                    type="button"
                    aria-label={dict.common.next}
                    onClick={() =>
                      setMonthCursor((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4 opacity-100" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
                {calendarCells.weekdayNames.map((wd, idx) => (
                  <span key={`${wd}-${idx}`} className="py-1 capitalize">
                    {wd}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                {Array.from({ length: calendarCells.startOffset }).map((_, idx) => (
                  <div key={`pad-${idx}`} aria-hidden="true" className="min-h-[46px]" />
                ))}

                {calendarCells.cells.map((cell) => {
                  const entry = logsMap[cell.iso];
                  const isSelected = selectedDate === cell.iso;
                  const isToday = todayIso === cell.iso;
                  const isRecordedFlow = highlightFlow && Boolean(entry && entry.flow !== 'none');
                  const isEstimatedFlow =
                    highlightFlow &&
                    !isRecordedFlow &&
                    snapshot.estimatedPeriodDates.has(cell.iso);
                  const isEstimatedPreg =
                    showProbablePreg &&
                    !isRecordedFlow &&
                    !isEstimatedFlow &&
                    snapshot.probablePregnancyDates.has(cell.iso);
                  const isFuture = cell.iso > todayIso;

                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      onClick={() => setSelectedDate(cell.iso)}
                      aria-label={cell.iso}
                      className={`min-h-[46px] rounded-xl p-1 flex flex-col items-center justify-center border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border-[#FFFFFF] text-[#20212B] shadow-sm'
                          : isRecordedFlow
                          ? 'bg-[#FAECF4] border-[#EBA8D1] text-[#20212B]'
                          : isEstimatedFlow
                          ? 'bg-[#F8F7FC]/45 dark:bg-[#1B1E36]/45 border-dashed border-[#EBA8D1] text-[#20212B] dark:text-[#F8F7FC]'
                          : isEstimatedPreg
                          ? 'bg-[#EAF4FC]/70 dark:bg-[#183042]/55 border-dashed border-[#83B9E0] text-[#20212B] dark:text-[#F8F7FC]'
                          : 'bg-[#F8F7FC]/50 dark:bg-[#F8F7FC]/8 border-[#FFFFFF]/70 dark:border-[#F8F7FC]/16 text-[#20212B] dark:text-[#F8F7FC]'
                      } ${isFuture && !isEstimatedFlow && !isEstimatedPreg ? 'opacity-65' : ''}`}
                    >
                      <span
                        className={`text-xs tabular-nums ${
                          isToday ? 'font-extrabold underline underline-offset-2' : 'font-semibold'
                        }`}
                      >
                        {cell.dayNumber}
                      </span>
                      <span className="mt-0.5 flex items-center gap-0.5 h-1.5">
                        {isRecordedFlow && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#9E3E72]" />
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
              <div className="pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EBA8D1]" />
                  {dict.ceMois.calendarRecordedPeriod}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[#EBA8D1]" />
                  {dict.ceMois.calendarEstimatedPeriod}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[#83B9E0]" />
                  {dict.ceMois.calendarEstimatedPregnancy}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3B6488]" />
                  {dict.ceMois.calendarLoggedFeeling}
                </span>
              </div>

              {/* Selected Day Summary + Quick Jump */}
              <div className="pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-semibold capitalize text-[#20212B] dark:text-[#F8F7FC]">
                    {formatReadableDate(selectedDate, language)}
                  </p>
                  {selectedCalEntry ? (
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                      {dict.ceMois.flowLabels[selectedCalEntry.flow]} ·{' '}
                      {dict.ceMois.moodLabels[selectedCalEntry.mood]} ·{' '}
                      {dict.ceMois.journalEnergyLabel}{' '}
                      {selectedCalEntry.energy !== null ? `${selectedCalEntry.energy}/5` : '—'}
                    </p>
                  ) : (
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                      {dict.ceMois.calendarSelectedEmpty}
                    </p>
                  )}
                </div>

                {selectedDate <= todayIso && (
                  <GlassButton
                    variant="secondary"
                    onClick={scrollToJournal}
                    className="shrink-0"
                  >
                    {selectedCalEntry ? dict.ceMois.calendarEditDay : dict.ceMois.calendarAddDay}
                  </GlassButton>
                )}
              </div>
            </GlassCard>
          )}
        </div>

        {/* C. UPCOMING EVENTS TIMELINE */}
        <div className="xl:col-span-5 min-w-0 space-y-6">
          <GlassCard className="p-5 sm:p-6 space-y-5 min-w-0">
            <div>
              <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {dict.ceMois.eventsTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                {dict.ceMois.eventsSubtitle}
              </p>
            </div>

            {timelineEvents.length === 0 ? (
              <div className="rounded-2xl border border-[#FFFFFF]/75 dark:border-[#F8F7FC]/16 bg-[#F8F7FC]/45 dark:bg-[#1B1E36]/45 p-5 space-y-2">
                <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  {dict.ceMois.eventsEmptyTitle}
                </p>
                <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                  {dict.ceMois.eventsEmptyBody}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#FFFFFF]/65 dark:divide-[#F8F7FC]/14 border-y border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
                {timelineEvents.map((ev) => {
                  const isRecorded = ev.status === 'recorded';
                  const icon =
                    ev.kind === 'period_start' || ev.kind === 'next_period' ? (
                      <Droplets className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                    ) : ev.kind === 'probable_pregnancy' ? (
                      <Heart className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                    ) : (
                      <Clock className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                    );
                  const tone =
                    ev.kind === 'probable_pregnancy'
                      ? 'glacier'
                      : ev.kind === 'pre_period'
                      ? 'lavender'
                      : 'rose';

                  return (
                    <div key={ev.id} className="py-4 flex items-start gap-3.5 min-w-0">
                      <IconBadge size="sm" tone={tone} className="shrink-0 mt-0.5">
                        {icon}
                      </IconBadge>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                            {ev.title}
                          </h3>
                          <span
                            className={`text-xs font-semibold ${
                              isRecorded
                                ? 'text-[#2D628E] dark:text-[#B9DDF2]'
                                : 'text-[#6B3354] dark:text-[#F2C6DE]'
                            }`}
                          >
                            {isRecorded ? dict.ceMois.recordedState : dict.ceMois.estimatedState}
                          </span>
                        </div>

                        <p className="text-xs font-semibold tabular-nums capitalize text-[#3B6488] dark:text-[#B9DDF2]">
                          {ev.dateLabel}
                        </p>

                        <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                          {ev.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="text-[11.5px] leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
              {dict.ceMois.contraceptionNotice}
            </p>
          </GlassCard>

          {/* F. DISCRETE MADOVA PRESENCE (positioned smoothly beside/below timeline on desktop, calm on mobile) */}
          <GlassCard variant="smoked" className="p-5 sm:p-6 space-y-4 min-w-0">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFEAF9] border border-[#D9C9F0] shadow-sm">
                <MadovaEmblem size={24} />
              </span>
              <div className="min-w-0 space-y-1">
                <h2 className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  {dict.ceMois.madovaTitle}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                  {madovaContextualPrompt}
                </p>
              </div>
            </div>

            <GlassButton
              fullWidth
              variant="secondary"
              onClick={() => setActiveTab('madova')}
              icon={<Sparkles className="h-4 w-4" />}
            >
              {dict.ceMois.madovaCta}
            </GlassButton>
          </GlassCard>
        </div>
      </div>

      {/* D. UNIFIED REAL STATISTICS & LAST 6 CYCLES */}
      <GlassCard className="p-5 sm:p-7 space-y-6 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <IconBadge size="sm" tone="lavender" className="shrink-0 mt-0.5">
              <BarChart3 className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
            </IconBadge>
            <div className="min-w-0">
              <h2 className="font-secondary text-xl sm:text-2xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {dict.ceMois.statsTitle}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#4C5066] dark:text-[#DCE2EC]">
                {loadingData ? dict.common.loading : dict.ceMois.statsSubtitle}
              </p>
            </div>
          </div>

          <GlassButton
            variant="secondary"
            onClick={() => setPastModalOpen(true)}
            icon={<CalendarPlus className="h-4 w-4" />}
            className="self-start sm:self-auto shrink-0"
          >
            {dict.ceMois.addPastPeriodCta}
          </GlassButton>
        </div>

        {historyFeedback && (
          <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
            {historyFeedback}
          </p>
        )}

        {/* Unified 3-Metric Hairline Strip (no scatter of nested cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x divide-[#FFFFFF]/70 dark:divide-[#F8F7FC]/16 py-4 border-y border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
          <div className="md:pr-5 space-y-1">
            <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              {dict.ceMois.avgCycleLabel}
            </span>
            <p className="font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
              {analytics.averageCycleLength !== null
                ? `${analytics.averageCycleLength} ${dict.common.daysShort}`
                : '—'}
            </p>
            <span className="block text-[11.5px] text-[#4C5066] dark:text-[#DCE2EC]">
              {analytics.averageCycleLength === null ? dict.ceMois.notEnoughData : `${analytics.measuredCyclesCount} cycle${analytics.measuredCyclesCount > 1 ? 's' : ''}`}
            </span>
          </div>

          <div className="md:px-5 space-y-1">
            <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              {dict.ceMois.avgPeriodLabel}
            </span>
            <p className="font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
              {analytics.averagePeriodLength !== null
                ? `${analytics.averagePeriodLength} ${dict.common.daysShort}`
                : '—'}
            </p>
            <span className="block text-[11.5px] text-[#4C5066] dark:text-[#DCE2EC]">
              {analytics.averagePeriodLength === null
                ? dict.ceMois.notEnoughData
                : `${analytics.episodesCount} ${dict.ceMois.periods.period.shortLabel.toLowerCase()}`}
            </span>
          </div>

          <div className="md:pl-5 space-y-1">
            <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              {dict.ceMois.regularityLabel}
            </span>
            <p className="font-secondary text-xl sm:text-2xl font-semibold text-[#20212B] dark:text-[#F8F7FC] pt-1">
              {dict.ceMois.regularityLabels[analytics.regularity]}
            </p>
            {analytics.spreadDays !== null && (
              <span className="block text-[11.5px] tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                ±{analytics.spreadDays} {dict.common.daysShort}
              </span>
            )}
          </div>
        </div>

        {/* Interactive Last 6 Cycles Chart */}
        <CycleSixChart analytics={analytics} lang={language} />

        {/* Recorded Manual Past Periods List (allows user cleanup if entered by mistake) */}
        {cycleHistory.length > 0 && (
          <div className="pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 space-y-2">
            <p className="text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
              {dict.ceMois.periods.period.title} · {dict.ceMois.recordedState}
            </p>
            <div className="divide-y divide-[#FFFFFF]/55 dark:divide-[#F8F7FC]/12">
              {cycleHistory
                .slice()
                .reverse()
                .slice(0, 6)
                .map((item) => (
                  <div
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
                  >
                    <span className="font-medium capitalize tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                      {formatShortDayMonth(item.startDate, language)}
                      {item.endDate ? ` – ${formatShortDayMonth(item.endDate, language)}` : ''}
                      {item.periodLengthDays ? ` (${item.periodLengthDays} ${dict.common.daysShort})` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeletePastPeriod(item.id)}
                      aria-label={dict.common.deleteLabel}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4 opacity-100" />
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}
      </GlassCard>

      {/* E. MON JOURNAL (3-STEP GUIDED DAILY TRACKER) */}
      <div ref={journalRef} className="scroll-mt-20">
        <LivingJournalForm
          lang={language}
          todayIso={todayIso}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          logsMap={logsMap}
          formState={formState}
          onChangeForm={setFormState}
          saving={savingDay}
          deleting={deletingDay}
          formError={formError}
          saveFeedback={saveFeedback}
          onSave={handleSaveDay}
          onDelete={handleDeleteDay}
        />
      </div>

      {/* Quick Past Period Modal */}
      <PastPeriodModal
        open={pastModalOpen}
        lang={language}
        todayIso={todayIso}
        existingEpisodes={episodes}
        saving={savingPastPeriod}
        onClose={() => setPastModalOpen(false)}
        onSubmit={handleAddPastPeriod}
      />
    </motion.div>
  );
}
