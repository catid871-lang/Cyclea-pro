import { useMemo, useState } from 'react';
import {
  BatteryCharging,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  HeartPulse,
  Moon,
  Plus,
  Trash2,
} from 'lucide-react';
import { getCycleaDict } from '../../design/i18n';
import {
  DAILY_FLOW_LEVELS,
  MOOD_OPTIONS,
  SYMPTOM_OPTIONS,
  type AppLanguage,
  type DailyLogInput,
} from '../../shared/validation';
import type { DailyLogEntry } from '../../types/app';
import {
  addDaysIso,
  formatReadableDate,
  getIntlLocale,
  parseIsoLocal,
} from '../../utils/cycleMath';
import { GlassButton } from '../ui/GlassButton';
import { GlassCard } from '../ui/GlassCard';
import { IconBadge } from '../ui/IconBadge';

interface LivingJournalFormProps {
  lang: AppLanguage;
  todayIso: string;
  selectedDate: string;
  onSelectDate: (iso: string) => void;
  logsMap: Record<string, DailyLogEntry>;
  formState: DailyLogInput;
  onChangeForm: React.Dispatch<React.SetStateAction<DailyLogInput>>;
  saving: boolean;
  deleting: boolean;
  formError: string;
  saveFeedback: string;
  onSave: (e: React.FormEvent) => Promise<void>;
  onDelete: () => Promise<void>;
}

export function LivingJournalForm({
  lang,
  todayIso,
  selectedDate,
  onSelectDate,
  logsMap,
  formState,
  onChangeForm,
  saving,
  deleting,
  formError,
  saveFeedback,
  onSave,
  onDelete,
}: LivingJournalFormProps) {
  const dict = getCycleaDict(lang);
  const intlLocale = getIntlLocale(lang);
  const [step, setStep] = useState<0 | 1 | 2>(0);

  const selectedEntry = logsMap[selectedDate];

  const recentStripDates = useMemo(() => {
    const list: string[] = [];
    for (let i = -4; i <= 0; i += 1) {
      list.push(addDaysIso(todayIso, i));
    }
    return list;
  }, [todayIso]);

  const toggleFeeling = (sym: (typeof SYMPTOM_OPTIONS)[number]) => {
    onChangeForm((prev) => {
      const exists = prev.symptoms.includes(sym);
      return {
        ...prev,
        symptoms: exists
          ? prev.symptoms.filter((s) => s !== sym)
          : [...prev.symptoms, sym],
      };
    });
  };

  return (
    <GlassCard className="p-5 sm:p-7 min-w-0">
      {/* Structured Form Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-secondary text-xl sm:text-2xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              {dict.ceMois.journalTitle}
            </h2>
            <p className="mt-1 text-sm text-[#4C5066] dark:text-[#DCE2EC]">
              {dict.ceMois.journalSubtitle}
            </p>
          </div>

          <div className="w-full sm:w-auto space-y-1">
            <label
              htmlFor="journal-date-input"
              className="block text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC]"
            >
              {dict.ceMois.journalDateLabel}
            </label>
            <input
              id="journal-date-input"
              type="date"
              max={todayIso}
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value) onSelectDate(e.target.value);
              }}
              className="w-full sm:w-auto min-w-0 max-w-full min-h-[44px] rounded-xl border border-[#FFFFFF]/85 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/80 dark:bg-[#111322]/55 px-3.5 text-sm font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75 scroll-mb-28"
            />
          </div>
        </div>

        {/* Selected readable date & quick 5-day thumb strip */}
        <div className="space-y-2.5">
          <p className="text-sm font-semibold capitalize text-[#3B6488] dark:text-[#B9DDF2]">
            {formatReadableDate(selectedDate, lang)}
          </p>

          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {recentStripDates.map((iso) => {
              const dt = parseIsoLocal(iso);
              const active = iso === selectedDate;
              const entry = logsMap[iso];
              const hasFlow = Boolean(entry && entry.flow !== 'none');
              const hasEntry = Boolean(entry);
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => onSelectDate(iso)}
                  aria-pressed={active}
                  className={`min-h-[58px] min-w-0 rounded-2xl px-1 py-2 flex flex-col items-center justify-center border transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-b from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border-[#FFFFFF] text-[#20212B] shadow-sm'
                      : 'bg-[#F8F7FC]/55 dark:bg-[#1B1E36]/45 border-[#FFFFFF]/75 dark:border-[#F8F7FC]/16 text-[#20212B] dark:text-[#F8F7FC]'
                  }`}
                >
                  <span className="text-[10px] font-medium uppercase truncate max-w-full">
                    {dt.toLocaleDateString(intlLocale, { weekday: 'short' }).slice(0, 3)}
                  </span>
                  <span className="text-sm font-bold tabular-nums mt-0.5">{dt.getDate()}</span>
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-1.5 w-1.5 rounded-full ${
                      hasFlow
                        ? 'bg-[#9E3E72]'
                        : hasEntry
                        ? 'bg-[#3B6488]'
                        : 'bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Step Short Progress Selector */}
        <div
          role="tablist"
          aria-label={dict.ceMois.journalTitle}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1"
        >
          {dict.ceMois.journalStepLabels.map((label, idx) => {
            const active = step === idx;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStep(idx as 0 | 1 | 2)}
                className={`min-h-[44px] w-full rounded-2xl px-3 py-2 text-xs font-semibold border text-left sm:text-center transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] text-[#20212B] border-[#FFFFFF] shadow-sm'
                    : 'bg-[#F8F7FC]/55 dark:bg-[#1B1E36]/45 border-[#FFFFFF]/75 dark:border-[#F8F7FC]/16 text-[#4C5066] dark:text-[#DCE2EC]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={onSave} className="mt-6 space-y-6">
        {/* STEP 1: Mes règles & Mon énergie & Mes douleurs */}
        {step === 0 && (
          <div className="space-y-6">
            {/* Group 1: Flow */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <IconBadge size="sm" tone="rose" className="h-9 w-9 rounded-xl shrink-0">
                  <Droplets className="h-4 w-4 opacity-100" aria-hidden="true" />
                </IconBadge>
                <span className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  {dict.ceMois.journalFlowLabel}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DAILY_FLOW_LEVELS.map((lvl) => {
                  const active = formState.flow === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => onChangeForm((p) => ({ ...p, flow: lvl }))}
                      aria-pressed={active}
                      className={`min-h-[46px] w-full rounded-2xl px-4 text-sm font-semibold border text-left flex items-center justify-between transition-all cursor-pointer ${
                        active
                          ? 'border-[#EBA8D1] bg-[#FAECF4] text-[#20212B] shadow-sm'
                          : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/50 dark:bg-[#1B1E36]/45 text-[#20212B] dark:text-[#F8F7FC]'
                      }`}
                    >
                      <span>{dict.ceMois.flowLabels[lvl]}</span>
                      {active && <Check className="h-4 w-4 opacity-100 text-[#9E3E72]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group 2: Pain (3x2 mobile-safe grid so buttons stay spacious) */}
            <div className="space-y-2.5 pt-4 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  <HeartPulse className="h-4 w-4 opacity-100 text-[#9E3E72] dark:text-[#F2C6DE]" aria-hidden="true" />
                  <span>{dict.ceMois.journalPainLabel}</span>
                </span>
                <span className="text-sm font-bold tabular-nums text-[#6B3354] dark:text-[#F2C6DE]">
                  {formState.painLevel} / 5
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {[0, 1, 2, 3, 4, 5].map((val) => {
                  const active = formState.painLevel === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => onChangeForm((p) => ({ ...p, painLevel: val }))}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl text-sm font-semibold tabular-nums border cursor-pointer transition-all ${
                        active
                          ? 'border-[#EBA8D1] bg-[#FAECF4] text-[#20212B] shadow-sm'
                          : 'border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/45 dark:bg-[#1B1E36]/45 text-[#20212B] dark:text-[#F8F7FC]'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group 3: Energy */}
            <div className="space-y-2.5 pt-4 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  <BatteryCharging className="h-4 w-4 opacity-100 text-[#2D628E] dark:text-[#B9DDF2]" aria-hidden="true" />
                  <span>{dict.ceMois.journalEnergyLabel}</span>
                </span>
                <span className="text-sm font-bold tabular-nums text-[#3B6488] dark:text-[#B9DDF2]">
                  {formState.energy !== null ? `${formState.energy} / 5` : '—'}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((val) => {
                  const active = formState.energy === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() =>
                        onChangeForm((p) => ({
                          ...p,
                          energy: p.energy === val ? null : val,
                        }))
                      }
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl text-sm font-semibold tabular-nums border cursor-pointer transition-all ${
                        active
                          ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B] shadow-sm'
                          : 'border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/45 dark:bg-[#1B1E36]/45 text-[#20212B] dark:text-[#F8F7FC]'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Mon humeur & Sommeil & Ce que je ressens */}
        {step === 1 && (
          <div className="space-y-6">
            {/* Group 1: Mood */}
            <div className="space-y-2.5">
              <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {dict.ceMois.journalMoodLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MOOD_OPTIONS.map((m) => {
                  const active = formState.mood === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onChangeForm((p) => ({ ...p, mood: m }))}
                      aria-pressed={active}
                      className={`min-h-[44px] w-full rounded-2xl px-4 text-sm font-semibold border text-left flex items-center justify-between transition-all cursor-pointer ${
                        active
                          ? 'border-[#D9C9F0] bg-[#EFEAF9] text-[#20212B] shadow-sm'
                          : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/50 dark:bg-[#1B1E36]/45 text-[#20212B] dark:text-[#F8F7FC]'
                      }`}
                    >
                      <span>{dict.ceMois.moodLabels[m]}</span>
                      {active && <Check className="h-4 w-4 opacity-100 text-[#5D4886]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group 2: Sleep (vertical stack on mobile) */}
            <div className="space-y-3 pt-4 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                <Moon className="h-4 w-4 opacity-100 text-[#5D4886] dark:text-[#D9C9F0]" aria-hidden="true" />
                <span>{dict.ceMois.journalSleepLabel}</span>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="journal-sleep-hours"
                  className="block text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC]"
                >
                  {dict.ceMois.journalSleepHoursLabel}
                </label>
                <input
                  id="journal-sleep-hours"
                  type="number"
                  min={0}
                  max={16}
                  step={0.5}
                  value={formState.sleepHours}
                  onChange={(e) =>
                    onChangeForm((p) => ({
                      ...p,
                      sleepHours: Math.min(16, Math.max(0, Number(e.target.value) || 0)),
                    }))
                  }
                  className="w-full sm:w-40 min-h-[46px] rounded-2xl border border-[#FFFFFF]/85 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/80 dark:bg-[#111322]/55 px-4 text-sm font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC] scroll-mb-28"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
                  {dict.ceMois.journalSleepQualityLabel} ({formState.sleepQuality} / 5)
                </span>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => onChangeForm((p) => ({ ...p, sleepQuality: q }))}
                      aria-pressed={formState.sleepQuality === q}
                      className={`min-h-[44px] rounded-xl text-sm font-semibold tabular-nums border cursor-pointer ${
                        formState.sleepQuality === q
                          ? 'border-[#D9C9F0] bg-[#EFEAF9] text-[#20212B]'
                          : 'border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/45 dark:bg-[#1B1E36]/45 text-[#20212B] dark:text-[#F8F7FC]'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Group 3: What I feel */}
            <div className="space-y-2.5 pt-4 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
              <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {dict.ceMois.journalFeelingsLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SYMPTOM_OPTIONS.map((sym) => {
                  const active = formState.symptoms.includes(sym);
                  return (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => toggleFeeling(sym)}
                      aria-pressed={active}
                      className={`min-h-[44px] w-full rounded-2xl px-3.5 text-xs sm:text-sm font-semibold border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B] shadow-sm'
                          : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/50 dark:bg-[#1B1E36]/45 text-[#20212B] dark:text-[#F8F7FC]'
                      }`}
                    >
                      <span>{dict.ceMois.feelingLabels[sym]}</span>
                      {active && (
                        <Check className="h-4 w-4 opacity-100 text-[#2D628E] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Observations & Notes personnelles */}
        {step === 2 && (
          <div className="space-y-5">
            <p className="text-sm text-[#4C5066] dark:text-[#DCE2EC]">
              {dict.ceMois.journalReviewHint}
            </p>

            {/* Clean unboxed summary before notes */}
            <div className="py-3 border-y border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 text-xs sm:text-sm text-[#20212B] dark:text-[#F8F7FC] space-y-1">
              <p className="font-semibold">
                {dict.ceMois.flowLabels[formState.flow]} · {dict.ceMois.moodLabels[formState.mood]}
              </p>
              <p className="text-[#4C5066] dark:text-[#DCE2EC] tabular-nums">
                {dict.ceMois.journalEnergyLabel}{' '}
                {formState.energy !== null ? `${formState.energy}/5` : '—'} ·{' '}
                {dict.ceMois.journalPainLabel} {formState.painLevel}/5 ·{' '}
                {dict.ceMois.journalSleepLabel} {formState.sleepHours}h
              </p>
              {formState.symptoms.length > 0 && (
                <p className="text-[#4C5066] dark:text-[#DCE2EC]">
                  {formState.symptoms.map((s) => dict.ceMois.feelingLabels[s]).join(' · ')}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="living-journal-notes"
                  className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                >
                  {dict.ceMois.journalNotesLabel}
                </label>
                <span className="text-xs tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                  {formState.notes.length} / 500
                </span>
              </div>
              <textarea
                id="living-journal-notes"
                rows={4}
                maxLength={500}
                placeholder={dict.ceMois.journalNotesPlaceholder}
                value={formState.notes}
                onChange={(e) => onChangeForm((p) => ({ ...p, notes: e.target.value }))}
                className="w-full rounded-2xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/78 dark:bg-[#111322]/55 p-4 text-sm text-[#20212B] dark:text-[#F8F7FC] placeholder:text-[#4C5066]/75 dark:placeholder:text-[#DCE2EC]/60 focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75 scroll-mb-28"
              />
            </div>
          </div>
        )}

        {/* Inline Error & Save Feedback */}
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

        {/* Step Navigation & Primary Action Buttons */}
        <div className="flex flex-col gap-3 pt-2">
          <div className="flex items-center justify-between gap-3">
            {step > 0 ? (
              <GlassButton
                type="button"
                variant="secondary"
                onClick={() => setStep((s) => (s === 2 ? 1 : 0))}
                icon={<ChevronLeft className="h-4 w-4" />}
              >
                {dict.common.previous}
              </GlassButton>
            ) : (
              <span />
            )}

            {step < 2 && (
              <GlassButton
                type="button"
                variant="secondary"
                onClick={() => setStep((s) => (s === 0 ? 1 : 2))}
                icon={<ChevronRight className="h-4 w-4" />}
              >
                {dict.common.next}
              </GlassButton>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {selectedEntry && (
              <GlassButton
                type="button"
                variant="secondary"
                loading={deleting}
                onClick={onDelete}
                icon={<Trash2 className="h-4 w-4" />}
              >
                {dict.ceMois.journalDeleteCta}
              </GlassButton>
            )}
            <GlassButton
              type="submit"
              fullWidth
              loading={saving}
              icon={<Plus className="h-4 w-4" />}
            >
              {selectedEntry ? dict.ceMois.journalUpdateCta : dict.ceMois.journalSaveCta}
            </GlassButton>
          </div>
        </div>
      </form>
    </GlassCard>
  );
}
