import { useState } from 'react';
import { CalendarPlus, X } from 'lucide-react';
import { getCycleaDict } from '../../design/i18n';
import {
  cycleHistoryEntrySchema,
  type AppLanguage,
} from '../../shared/validation';
import { diffDaysIso, type CycleEpisode } from '../../utils/cycleMath';
import { GlassButton } from '../ui/GlassButton';
import { GlassCard } from '../ui/GlassCard';
import { IconBadge } from '../ui/IconBadge';

interface PastPeriodModalProps {
  open: boolean;
  lang: AppLanguage;
  todayIso: string;
  existingEpisodes: CycleEpisode[];
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: { startDate: string; endDate?: string }) => Promise<void>;
}

export function PastPeriodModal({
  open,
  lang,
  todayIso,
  existingEpisodes,
  saving,
  onClose,
  onSubmit,
}: PastPeriodModalProps) {
  const dict = getCycleaDict(lang);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startError, setStartError] = useState('');
  const [endError, setEndError] = useState('');
  const [submitError, setSubmitError] = useState('');

  if (!open) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStartError('');
    setEndError('');
    setSubmitError('');

    const parsed = cycleHistoryEntrySchema.safeParse({
      startDate,
      endDate: endDate || '',
    });

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        if (issue.path[0] === 'startDate') {
          setStartError(issue.message);
        } else if (issue.path[0] === 'endDate') {
          setEndError(issue.message);
        } else {
          setSubmitError(issue.message);
        }
      }
      return;
    }

    const overlaps = existingEpisodes.some(
      (ep) => Math.abs(diffDaysIso(ep.startDate, parsed.data.startDate)) <= 4
    );
    if (overlaps) {
      setStartError(dict.ceMois.pastPeriodOverlap);
      return;
    }

    try {
      await onSubmit({
        startDate: parsed.data.startDate,
        endDate: parsed.data.endDate || undefined,
      });
      setStartDate('');
      setEndDate('');
      onClose();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : dict.ceMois.saveErrorFallback);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#20212B]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="past-period-title"
    >
      <div className="w-full sm:max-w-md max-h-[92dvh] overflow-y-auto">
        <GlassCard variant="frosted" className="rounded-b-none sm:rounded-3xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <IconBadge size="sm" tone="rose" className="shrink-0 mt-0.5">
                <CalendarPlus className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
              </IconBadge>
              <div className="min-w-0">
                <h2
                  id="past-period-title"
                  className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                >
                  {dict.ceMois.pastPeriodTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                  {dict.ceMois.pastPeriodSubtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={dict.common.close}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F7FC]/70 dark:bg-[#1B1E36]/70 border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC] cursor-pointer"
            >
              <X className="h-4 w-4 opacity-100" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="past-period-start"
                className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]"
              >
                {dict.ceMois.pastPeriodStartLabel}
              </label>
              <input
                id="past-period-start"
                type="date"
                max={todayIso}
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setStartError('');
                }}
                className="w-full min-h-[48px] rounded-2xl border border-[#FFFFFF]/85 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/80 dark:bg-[#111322]/60 px-4 text-sm font-medium tabular-nums text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75 scroll-mb-28"
              />
              {startError && (
                <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                  {startError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="past-period-end"
                className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]"
              >
                {dict.ceMois.pastPeriodEndLabel}
              </label>
              <input
                id="past-period-end"
                type="date"
                min={startDate || undefined}
                max={todayIso}
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setEndError('');
                }}
                className="w-full min-h-[48px] rounded-2xl border border-[#FFFFFF]/85 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/80 dark:bg-[#111322]/60 px-4 text-sm font-medium tabular-nums text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75 scroll-mb-28"
              />
              {endError && (
                <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                  {endError}
                </p>
              )}
            </div>

            {submitError && (
              <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                {submitError}
              </p>
            )}

            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <GlassButton type="button" variant="secondary" fullWidth onClick={onClose}>
                {dict.common.cancel}
              </GlassButton>
              <GlassButton type="submit" fullWidth loading={saving}>
                {dict.ceMois.pastPeriodSaveCta}
              </GlassButton>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
