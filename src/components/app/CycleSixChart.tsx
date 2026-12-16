import { useEffect, useState } from 'react';
import { getCycleaDict } from '../../design/i18n';
import type { AppLanguage } from '../../shared/validation';
import type { RealCycleAnalytics } from '../../utils/cycleMath';

interface CycleSixChartProps {
  analytics: RealCycleAnalytics;
  lang: AppLanguage;
}

export function CycleSixChart({ analytics, lang }: CycleSixChartProps) {
  const dict = getCycleaDict(lang);
  const cycles = analytics.lastSixCycles;
  const [selectedId, setSelectedId] = useState<string | null>(
    cycles.length > 0 ? cycles[cycles.length - 1].id : null
  );

  useEffect(() => {
    if (cycles.length === 0) {
      setSelectedId(null);
    } else if (!cycles.some((c) => c.id === selectedId)) {
      setSelectedId(cycles[cycles.length - 1].id);
    }
  }, [cycles, selectedId]);

  if (cycles.length === 0) {
    return (
      <div className="rounded-2xl border border-[#FFFFFF]/75 dark:border-[#F8F7FC]/16 bg-[#F8F7FC]/45 dark:bg-[#1B1E36]/45 p-5 text-center space-y-2">
        <p className="font-secondary text-base font-semibold text-[#20212B] dark:text-[#F8F7FC]">
          {dict.ceMois.sixCyclesEmptyTitle}
        </p>
        <p className="text-xs sm:text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC] max-w-md mx-auto">
          {dict.ceMois.sixCyclesEmptyBody}
        </p>
      </div>
    );
  }

  const maxLen = Math.max(35, ...cycles.map((c) => c.cycleLengthDays));
  const minBaseline = 15;
  const activeCycle = cycles.find((c) => c.id === selectedId) || cycles[cycles.length - 1];

  return (
    <div className="space-y-4 min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
          {dict.ceMois.sixCyclesTitle}
        </h3>
        {cycles.length < 6 && (
          <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
            {dict.ceMois.sixCyclesNeedMore(cycles.length)}
          </span>
        )}
      </div>

      {/* Interactive Organic Bars (touch-friendly, fits 360px cleanly) */}
      <div
        className="grid gap-2 sm:gap-3 items-end pt-2"
        style={{ gridTemplateColumns: `repeat(${cycles.length}, minmax(0, 1fr))` }}
      >
        {cycles.map((cycle) => {
          const ratio = Math.max(
            0.22,
            Math.min(1, (cycle.cycleLengthDays - minBaseline) / Math.max(12, maxLen - minBaseline))
          );
          const heightPx = Math.round(48 + ratio * 76);
          const isActive = activeCycle?.id === cycle.id;

          return (
            <button
              key={cycle.id}
              type="button"
              onClick={() => setSelectedId(cycle.id)}
              aria-pressed={isActive}
              className="group flex flex-col items-center justify-end gap-1.5 min-w-0 cursor-pointer focus:outline-none"
            >
              <span
                className={`text-xs font-bold tabular-nums transition-colors ${
                  isActive
                    ? 'text-[#20212B] dark:text-[#F8F7FC]'
                    : 'text-[#4C5066] dark:text-[#DCE2EC]'
                }`}
              >
                {cycle.cycleLengthDays}
                {dict.common.daysShort}
              </span>

              <div className="w-full max-w-[44px] h-[132px] rounded-2xl bg-[#F8F7FC]/55 dark:bg-[#111322]/45 border border-[#FFFFFF]/75 dark:border-[#F8F7FC]/16 p-1 flex items-end justify-center">
                <div
                  className={`w-full rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#83B9E0] via-[#D9C9F0] to-[#EBA8D1] shadow-sm'
                      : 'bg-gradient-to-t from-[#B9DDF2]/80 via-[#D9C9F0]/75 to-[#F2C6DE]/80 opacity-80 group-hover:opacity-100'
                  }`}
                  style={{ height: `${heightPx}px` }}
                />
              </div>

              <span className="text-[11px] font-medium text-[#4C5066] dark:text-[#DCE2EC] truncate max-w-full">
                {cycle.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Cycle Detail Readout */}
      {activeCycle && (
        <div className="pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4C5066] dark:text-[#DCE2EC]">
          <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            {activeCycle.shortLabel} · {activeCycle.cycleLengthDays} {dict.common.daysShort}
          </span>
          {activeCycle.periodLengthDays ? (
            <span className="tabular-nums">
              {dict.ceMois.periods.period.title} : {activeCycle.periodLengthDays}{' '}
              {dict.common.daysShort}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
