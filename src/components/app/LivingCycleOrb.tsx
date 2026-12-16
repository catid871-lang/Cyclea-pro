import { useEffect, useState } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import {
  getCycleaDict,
  type CyclePeriodDisplayKey,
} from '../../design/i18n';
import type { AppLanguage, CycleTrackingPreferencesInput } from '../../shared/validation';
import { formatShortDayMonth, type CycleSnapshot } from '../../utils/cycleMath';
import { GlassButton } from '../ui/GlassButton';

interface LivingCycleOrbProps {
  snapshot: CycleSnapshot;
  loggedDaysInCycle?: number[];
  lang: AppLanguage;
  trackingPreferences?: Partial<CycleTrackingPreferencesInput>;
  calendarOpen: boolean;
  onToggleCalendar: () => void;
  onConfigureCycle: () => void;
  onJumpToJournal: () => void;
}

type SelectablePeriodKey = Exclude<CyclePeriodDisplayKey, 'unconfigured'>;

const PERIOD_VISUALS: Record<
  SelectablePeriodKey,
  {
    stroke: string;
    glow: string;
    dot: string;
    surfaceBg: string;
    surfaceBorder: string;
  }
> = {
  period: {
    stroke: '#EBA8D1',
    glow: 'rgba(235, 168, 209, 0.45)',
    dot: '#9E3E72',
    surfaceBg: 'bg-[#FAECF4]/85 dark:bg-[#2B1B2D]/75',
    surfaceBorder: 'border-[#EBA8D1]/80 dark:border-[#EBA8D1]/45',
  },
  post_period: {
    stroke: '#83B9E0',
    glow: 'rgba(131, 185, 224, 0.42)',
    dot: '#2D628E',
    surfaceBg: 'bg-[#EAF4FC]/85 dark:bg-[#19283F]/75',
    surfaceBorder: 'border-[#83B9E0]/80 dark:border-[#83B9E0]/45',
  },
  probable_pregnancy: {
    stroke: '#B9DDF2',
    glow: 'rgba(185, 221, 242, 0.55)',
    dot: '#2D738E',
    surfaceBg: 'bg-[#E9F6FC]/90 dark:bg-[#183042]/75',
    surfaceBorder: 'border-[#83B9E0]/90 dark:border-[#B9DDF2]/50',
  },
  pre_period: {
    stroke: '#D9C9F0',
    glow: 'rgba(217, 201, 240, 0.48)',
    dot: '#5D4886',
    surfaceBg: 'bg-[#EFEAF9]/85 dark:bg-[#231D3A]/75',
    surfaceBorder: 'border-[#D9C9F0]/85 dark:border-[#D9C9F0]/45',
  },
};

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const safeStart = startAngle;
  const safeEnd = Math.max(startAngle + 4, endAngle);
  const start = polarToCartesian(cx, cy, r, safeEnd);
  const end = polarToCartesian(cx, cy, r, safeStart);
  const largeArc = safeEnd - safeStart <= 180 ? '0' : '1';
  return ['M', start.x, start.y, 'A', r, r, 0, largeArc, 0, end.x, end.y].join(' ');
}

export function LivingCycleOrb({
  snapshot,
  loggedDaysInCycle = [],
  lang,
  trackingPreferences,
  calendarOpen,
  onToggleCalendar,
  onConfigureCycle,
  onJumpToJournal,
}: LivingCycleOrbProps) {
  const dict = getCycleaDict(lang);
  const showProbableWindow =
    (trackingPreferences?.showFertileWindow ?? true) ||
    (trackingPreferences?.showOvulationWindow ?? true);
  const showDayNumbers = trackingPreferences?.showCycleDayNumbers ?? true;
  const highlightFlowDays = trackingPreferences?.highlightFlowDays ?? true;

  const initialPeriod: SelectablePeriodKey =
    snapshot.periodKey === 'unconfigured' ? 'period' : snapshot.periodKey;
  const [selectedPeriod, setSelectedPeriod] = useState<SelectablePeriodKey>(initialPeriod);

  useEffect(() => {
    if (snapshot.periodKey !== 'unconfigured') {
      setSelectedPeriod(snapshot.periodKey);
    }
  }, [snapshot.periodKey]);

  const totalDays = snapshot.cycleLength || 28;
  const currentDay = snapshot.currentCycleDay;

  const size = 276;
  const cx = size / 2;
  const cy = size / 2;
  const r = 104;

  const spanToAngles = (startDay: number, endDay: number) => ({
    start: ((startDay - 1) / totalDays) * 360 + 3,
    end: (endDay / totalDays) * 360 - 3,
  });

  // Fallback balanced geometric proportions when cycle length is variable/unconfigured
  const fallbackSpans: Array<{ key: SelectablePeriodKey; start: number; end: number }> = [
    { key: 'period', start: 4, end: 64 },
    { key: 'post_period', start: 70, end: 158 },
    { key: 'probable_pregnancy', start: 164, end: 224 },
    { key: 'pre_period', start: 230, end: 354 },
  ];

  const arcSegments: Array<{
    key: SelectablePeriodKey;
    startAngle: number;
    endAngle: number;
    dateSpanLabel: string | null;
  }> =
    snapshot.hasStartDate && snapshot.cycleLength && snapshot.periodSpans.length >= 4
      ? snapshot.periodSpans.map((sp) => {
          const ang = spanToAngles(sp.startDay, sp.endDay);
          const dateSpanLabel =
            sp.startDateIso && sp.endDateIso
              ? `${formatShortDayMonth(sp.startDateIso, lang)} – ${formatShortDayMonth(
                  sp.endDateIso,
                  lang
                )}`
              : null;
          return {
            key: sp.key,
            startAngle: ang.start,
            endAngle: ang.end,
            dateSpanLabel,
          };
        })
      : fallbackSpans.map((fb) => ({
          key: fb.key,
          startAngle: fb.start,
          endAngle: fb.end,
          dateSpanLabel: null,
        }));

  const dayToAngle = (day: number) => ((day - 0.5) / totalDays) * 360;
  const markerPos =
    snapshot.hasStartDate && currentDay && snapshot.cycleLength
      ? polarToCartesian(cx, cy, r, dayToAngle(Math.min(currentDay, totalDays)))
      : snapshot.hasStartDate && currentDay
      ? polarToCartesian(cx, cy, r, Math.min(350, ((currentDay - 0.5) / 28) * 360))
      : null;

  const selectedCopy = dict.ceMois.periods[selectedPeriod];
  const selectedSegment = arcSegments.find((s) => s.key === selectedPeriod);
  const selectedVisual = PERIOD_VISUALS[selectedPeriod];
  const visibleArcSegments = showProbableWindow
    ? arcSegments
    : arcSegments.filter((seg) => seg.key !== 'probable_pregnancy');

  return (
    <div className="space-y-5 min-w-0">
      {/* Header row with calendar toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-secondary text-xl sm:text-2xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            {dict.ceMois.orbSectionTitle}
          </h2>
          <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
            {snapshot.hasStartDate ? dict.ceMois.orbTapHint : dict.ceMois.orbUnconfiguredBody}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleCalendar}
          aria-expanded={calendarOpen}
          className="min-h-[44px] px-3.5 rounded-2xl border border-[#FFFFFF]/85 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/75 dark:bg-[#1B1E36]/70 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] inline-flex items-center gap-2 hover:bg-[#EAF4FC] dark:hover:bg-[#1B1E36] transition-colors cursor-pointer shrink-0"
        >
          <Calendar className="h-4 w-4 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]" aria-hidden="true" />
          <span>{calendarOpen ? dict.ceMois.calendarCloseCta : dict.ceMois.calendarOpenCta}</span>
        </button>
      </div>

      {/* Interactive Living Cycle Orb SVG */}
      <div className="relative mx-auto flex flex-col items-center justify-center py-1 px-2">
        <div className="relative w-[240px] h-[240px] sm:w-[276px] sm:h-[276px] max-w-full aspect-square flex items-center justify-center">
          {/* Soft pearlescent inner living aura behind SVG */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-7 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.88) 0%, rgba(185,221,242,0.42) 38%, rgba(217,201,240,0.34) 72%, rgba(242,198,222,0.28) 100%)',
              boxShadow:
                'inset 0 2px 18px rgba(255,255,255,0.85), 0 18px 42px -12px rgba(131,185,224,0.35)',
            }}
          />

          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="relative z-10 w-full h-full overflow-visible opacity-100"
            role="img"
            aria-label={
              snapshot.hasStartDate && currentDay
                ? dict.ceMois.orbDayLabel(currentDay, snapshot.cycleLength)
                : dict.ceMois.orbUnconfiguredHeadline
            }
          >
            <defs>
              <radialGradient id="cycleaOrbMembrane" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="45%" stopColor="#B9DDF2" stopOpacity="0.34" />
                <stop offset="78%" stopColor="#D9C9F0" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#F2C6DE" stopOpacity="0.24" />
              </radialGradient>
            </defs>

            {/* Translucent inner glass membrane */}
            <circle
              cx={cx}
              cy={cy}
              r={r - 22}
              fill="url(#cycleaOrbMembrane)"
              stroke="#FFFFFF"
              strokeOpacity="0.72"
              strokeWidth="1.5"
            />

            {/* Subtle background guide track */}
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="#DCE2EC"
              strokeOpacity="0.5"
              strokeWidth="18"
            />

            {/* Interactive 4 Cycle Period Arcs */}
            {visibleArcSegments.map((seg) => {
              const vis = PERIOD_VISUALS[seg.key];
              const isSelected = selectedPeriod === seg.key;
              const isCurrent = snapshot.hasStartDate && snapshot.periodKey === seg.key;
              const strokeColor =
                seg.key === 'period' && !highlightFlowDays ? '#DCE2EC' : vis.stroke;

              return (
                <g key={seg.key}>
                  {/* Interactive wider hit target */}
                  <path
                    d={describeArc(cx, cy, r, seg.startAngle, seg.endAngle)}
                    fill="none"
                    stroke="transparent"
                    strokeWidth="30"
                    strokeLinecap="round"
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={dict.ceMois.periods[seg.key].title}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPeriod(seg.key)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPeriod(seg.key);
                      }
                    }}
                  />
                  {/* Visible organic glass arc */}
                  <path
                    d={describeArc(cx, cy, r, seg.startAngle, seg.endAngle)}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isSelected ? '21' : isCurrent ? '18' : '15'}
                    strokeOpacity={
                      !snapshot.hasStartDate
                        ? isSelected
                          ? 0.9
                          : 0.45
                        : isSelected || isCurrent
                        ? 1
                        : 0.65
                    }
                    strokeLinecap="round"
                    className="pointer-events-none transition-all duration-200"
                    style={
                      isSelected
                        ? { filter: `drop-shadow(0 0 8px ${vis.glow})` }
                        : undefined
                    }
                  />
                </g>
              );
            })}

            {/* Recorded log markers on ring */}
            {snapshot.hasStartDate &&
              loggedDaysInCycle.slice(0, 35).map((day) => {
                const pos = polarToCartesian(cx, cy, r - 15, dayToAngle(day));
                return (
                  <circle
                    key={`logged-${day}`}
                    cx={pos.x}
                    cy={pos.y}
                    r="2.6"
                    fill="#3B6488"
                    opacity="0.88"
                    className="pointer-events-none"
                  />
                );
              })}

            {/* Current Cycle Day Marker */}
            {markerPos && (
              <g className="pointer-events-none">
                <circle
                  cx={markerPos.x}
                  cy={markerPos.y}
                  r="11.5"
                  fill="#FFFFFF"
                  fillOpacity="0.96"
                  stroke="#20212B"
                  strokeWidth="2.5"
                />
                <circle cx={markerPos.x} cy={markerPos.y} r="4.2" fill="#20212B" />
              </g>
            )}
          </svg>

          {/* Center Crisp Typography Readout */}
          <div className="pointer-events-none absolute inset-12 flex flex-col items-center justify-center text-center px-2">
            {snapshot.hasStartDate && currentDay ? (
              <>
                {showDayNumbers && (
                  <span className="font-editorial text-4xl sm:text-[2.5rem] font-bold leading-none tabular-nums text-[#20212B]">
                    {currentDay}
                  </span>
                )}
                <span className="mt-1 text-xs font-semibold text-[#20212B]">
                  {dict.ceMois.orbDayLabel(currentDay, snapshot.cycleLength)}
                </span>
                <p className="mt-1.5 text-[11.5px] leading-snug font-medium text-[#20212B]/85 max-w-[155px]">
                  {snapshot.phaseLabel}
                </p>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 opacity-100 text-[#3B6488] mb-1.5" aria-hidden="true" />
                <span className="font-editorial text-lg font-bold leading-tight text-[#20212B]">
                  {dict.ceMois.orbUnconfiguredHeadline}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Key moment headline directly below orb */}
        <p className="mt-3 text-center text-base sm:text-lg font-medium leading-relaxed text-[#20212B] dark:text-[#F8F7FC] max-w-md px-2">
          {snapshot.headline}
        </p>
      </div>

      {/* 4 Selectable Period Controls (thumb-friendly, wraps cleanly on 360px screens) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {visibleArcSegments.map((seg) => {
          const active = selectedPeriod === seg.key;
          const isCurrent = snapshot.hasStartDate && snapshot.periodKey === seg.key;
          const vis = PERIOD_VISUALS[seg.key];
          const copy = dict.ceMois.periods[seg.key];
          return (
            <button
              key={seg.key}
              type="button"
              onClick={() => setSelectedPeriod(seg.key)}
              aria-pressed={active}
              className={`min-h-[48px] w-full rounded-2xl px-3.5 py-2.5 border text-left transition-all cursor-pointer flex items-center gap-3 ${
                active
                  ? `${vis.surfaceBg} ${vis.surfaceBorder} shadow-sm`
                  : 'bg-[#F8F7FC]/55 dark:bg-[#1B1E36]/45 border-[#FFFFFF]/75 dark:border-[#F8F7FC]/16 hover:bg-[#F8F7FC]/78 dark:hover:bg-[#1B1E36]/70'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full shrink-0 border border-[#FFFFFF]"
                style={{ backgroundColor: vis.stroke }}
              />
              <span className="min-w-0 flex-1">
                <span className="block text-xs sm:text-[13px] font-semibold leading-snug text-[#20212B] dark:text-[#F8F7FC]">
                  {copy.title}
                </span>
                {(seg.dateSpanLabel || isCurrent) && (
                  <span className="mt-0.5 block text-[11px] tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                    {seg.dateSpanLabel || ''}
                    {seg.dateSpanLabel && isCurrent ? ' · ' : ''}
                    {isCurrent ? dict.common.today : ''}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Period Plain-Language Explanation */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 transition-colors ${selectedVisual.surfaceBg} ${selectedVisual.surfaceBorder}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-secondary text-base sm:text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            {selectedCopy.title}
          </h3>
          {selectedSegment?.dateSpanLabel && (
            <span className="text-xs font-semibold tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
              {selectedSegment.dateSpanLabel} ·{' '}
              {selectedPeriod === 'period' && snapshot.startSource === 'recorded'
                ? dict.ceMois.recordedState
                : dict.ceMois.estimatedState}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#20212B]/90 dark:text-[#F8F7FC]/90">
          {selectedCopy.explanation}
        </p>
      </div>

      {/* Clear Empty State CTAs when no start date exists */}
      {!snapshot.hasStartDate && (
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <GlassButton fullWidth variant="primary" onClick={onConfigureCycle}>
            {dict.ceMois.orbConfigureCta}
          </GlassButton>
          <GlassButton fullWidth variant="secondary" onClick={onJumpToJournal}>
            {dict.ceMois.orbLogTodayCta}
          </GlassButton>
        </div>
      )}
    </div>
  );
}
