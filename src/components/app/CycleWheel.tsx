import type { AppLanguage, CycleTrackingPreferencesInput } from '../../shared/validation';
import type { CycleSnapshot } from '../../utils/cycleMath';

interface CycleWheelProps {
  snapshot: CycleSnapshot;
  loggedDaysInCycle?: number[];
  lang?: AppLanguage;
  trackingPreferences?: Partial<CycleTrackingPreferencesInput>;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return ['M', start.x, start.y, 'A', r, r, 0, largeArc, 0, end.x, end.y].join(' ');
}

export function CycleWheel({
  snapshot,
  loggedDaysInCycle = [],
  lang = 'fr',
  trackingPreferences,
}: CycleWheelProps) {
  const showOvulationWindow = trackingPreferences?.showOvulationWindow ?? true;
  const showFertileWindow = trackingPreferences?.showFertileWindow ?? true;
  const showCycleDayNumbers = trackingPreferences?.showCycleDayNumbers ?? true;
  const highlightFlowDays = trackingPreferences?.highlightFlowDays ?? true;

  const totalDays = snapshot.cycleLength || 28;
  const periodDays = snapshot.periodLength || 5;
  const currentDay = snapshot.currentCycleDay;

  const size = 244;
  const cx = size / 2;
  const cy = size / 2;
  const r = 92;

  const dayToAngle = (day: number) => ((day - 0.5) / totalDays) * 360;
  const spanAngle = (startDay: number, endDay: number) => ({
    start: ((startDay - 1) / totalDays) * 360 + 2,
    end: (endDay / totalDays) * 360 - 2,
  });

  const periodArc = spanAngle(1, Math.min(periodDays, totalDays));
  const ovDay = Math.max(periodDays + 3, totalDays - 14);
  const follArc = spanAngle(periodDays + 1, Math.max(periodDays + 1, ovDay - 3));
  const fertileArc = spanAngle(
    Math.max(periodDays + 1, ovDay - 4),
    Math.min(totalDays - 2, ovDay + 1)
  );
  const ovArc = spanAngle(Math.max(periodDays + 2, ovDay - 2), Math.min(totalDays - 2, ovDay + 1));
  const lutArc = spanAngle(Math.min(totalDays, ovDay + 2), totalDays);

  const markerPos =
    snapshot.hasStartDate && currentDay
      ? polarToCartesian(cx, cy, r, dayToAngle(Math.min(currentDay, totalDays)))
      : null;

  return (
    <div className="relative mx-auto flex flex-col items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="opacity-100 overflow-visible"
        role="img"
        aria-label={
          snapshot.hasStartDate && currentDay
            ? `Anneau du cycle : jour ${currentDay} sur ${snapshot.cycleLength ?? 'variable'}`
            : 'Anneau du cycle non encore calibré'
        }
      >
        {/* Base neutral ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#DCE2EC"
          strokeOpacity="0.65"
          strokeWidth="16"
        />

        {snapshot.hasStartDate && (
          <>
            {/* Menstrual arc: rose when highlighted */}
            {periodArc.end > periodArc.start && (
              <path
                d={describeArc(cx, cy, r, periodArc.start, periodArc.end)}
                fill="none"
                stroke={highlightFlowDays ? '#EBA8D1' : '#DCE2EC'}
                strokeWidth="16"
                strokeLinecap="round"
              />
            )}

            {/* Follicular arc: glacier blue */}
            {follArc.end > follArc.start && (
              <path
                d={describeArc(cx, cy, r, follArc.start, follArc.end)}
                fill="none"
                stroke="#B9DDF2"
                strokeWidth="16"
                strokeLinecap="round"
              />
            )}

            {/* Indicative fertile halo arc when enabled */}
            {snapshot.cycleLength && showFertileWindow && fertileArc.end > fertileArc.start && (
              <path
                d={describeArc(cx, cy, r, fertileArc.start, fertileArc.end)}
                fill="none"
                stroke="#83B9E0"
                strokeOpacity="0.45"
                strokeWidth="22"
                strokeLinecap="round"
              />
            )}

            {/* Indicative ovulatory transition: sky blue */}
            {snapshot.cycleLength && showOvulationWindow && ovArc.end > ovArc.start && (
              <path
                d={describeArc(cx, cy, r, ovArc.start, ovArc.end)}
                fill="none"
                stroke="#83B9E0"
                strokeWidth="16"
                strokeLinecap="round"
              />
            )}

            {/* Luteal arc: lavender */}
            {snapshot.cycleLength && lutArc.end > lutArc.start && (
              <path
                d={describeArc(cx, cy, r, lutArc.start, lutArc.end)}
                fill="none"
                stroke="#D9C9F0"
                strokeWidth="16"
                strokeLinecap="round"
              />
            )}

            {/* Dots for actually logged cycle days */}
            {loggedDaysInCycle
              .filter((d) => d >= 1 && d <= totalDays)
              .map((day) => {
                const pos = polarToCartesian(cx, cy, r - 18, dayToAngle(day));
                return (
                  <circle
                    key={day}
                    cx={pos.x}
                    cy={pos.y}
                    r="3"
                    fill="#83B9E0"
                    stroke="#F8F7FC"
                    strokeWidth="1"
                  />
                );
              })}

            {/* Current day crisp pointer */}
            {markerPos && (
              <g>
                <circle
                  cx={markerPos.x}
                  cy={markerPos.y}
                  r="11"
                  fill="#F8F7FC"
                  stroke="#20212B"
                  strokeWidth="2.5"
                />
                <circle cx={markerPos.x} cy={markerPos.y} r="4" fill="#83B9E0" />
              </g>
            )}
          </>
        )}
      </svg>

      {/* Center crisp opaque info */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-10">
        {snapshot.hasStartDate && currentDay ? (
          <>
            {showCycleDayNumbers ? (
              <>
                <span className="text-[11px] font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
                  {lang === 'en' ? 'Cycle day' : 'Jour du cycle'}
                </span>
                <span className="mt-0.5 font-editorial text-4xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                  J{currentDay}
                </span>
                <span className="mt-1 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] leading-tight">
                  {snapshot.phaseLabel}
                </span>
              </>
            ) : (
              <>
                <span className="text-[11px] font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
                  {lang === 'en' ? 'Current phase' : 'Phase en cours'}
                </span>
                <span className="mt-1 font-editorial text-2xl font-semibold text-[#20212B] dark:text-[#F8F7FC] leading-tight">
                  {snapshot.phaseLabel}
                </span>
              </>
            )}
          </>
        ) : (
          <>
            <span className="font-editorial text-2xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              {lang === 'en' ? 'Day 1 unset' : 'Jour 1 à définir'}
            </span>
            <span className="mt-1 text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              {lang === 'en' ? 'Log a flow day below' : 'Saisissez un flux ci-dessous'}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
