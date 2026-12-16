import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { LessonVideoChapter } from '../../types/app';
import { GlassCard } from '../ui/GlassCard';

interface LessonVideoPlayerProps {
  title: string;
  durationSec: number;
  chapters: LessonVideoChapter[];
  initialSeconds?: number;
  onProgressSync?: (seconds: number, reachedEnd: boolean) => void;
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function LessonVideoPlayer({
  title,
  durationSec,
  chapters,
  initialSeconds = 0,
  onProgressSync,
}: LessonVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentSec, setCurrentSec] = useState(
    Math.min(initialSeconds, Math.max(0, durationSec - 1))
  );

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => Math.min(durationSec, prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [durationSec, playing]);

  useEffect(() => {
    if (playing && durationSec > 0 && currentSec >= durationSec) {
      setPlaying(false);
      onProgressSync?.(durationSec, true);
    }
  }, [currentSec, durationSec, onProgressSync, playing]);

  const activeChapter = useMemo(() => {
    if (chapters.length === 0) return null;
    for (let i = chapters.length - 1; i >= 0; i -= 1) {
      if (currentSec >= chapters[i].startSec) return chapters[i];
    }
    return chapters[0];
  }, [chapters, currentSec]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      onProgressSync?.(currentSec, false);
    } else {
      if (currentSec >= durationSec) {
        setCurrentSec(0);
      }
      setPlaying(true);
    }
  };

  const seekTo = (sec: number) => {
    const clamped = Math.max(0, Math.min(durationSec, sec));
    setCurrentSec(clamped);
    onProgressSync?.(clamped, clamped >= durationSec);
  };

  const progressPct = durationSec > 0 ? Math.min(100, (currentSec / durationSec) * 100) : 0;

  return (
    <GlassCard variant="inset" className="overflow-hidden">
      {/* Interactive Video Stage */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] dark:from-[#1B1E36] dark:via-[#262C52] dark:to-[#3C294A] flex flex-col justify-between p-5">
        {/* Animated geometric educational visual */}
        <svg
          viewBox="0 0 480 220"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle
            cx={120 + (currentSec % 12) * 8}
            cy={110}
            r={activeChapter?.visualFocus === 'ovulatory' ? 68 : 54}
            fill="#F8F7FC"
            fillOpacity={0.35}
          />
          <circle
            cx={340 - (currentSec % 10) * 6}
            cy={95}
            r={activeChapter?.visualFocus === 'menstrual' ? 76 : 62}
            fill={
              activeChapter?.visualFocus === 'menstrual'
                ? '#EBA8D1'
                : activeChapter?.visualFocus === 'follicular'
                ? '#83B9E0'
                : activeChapter?.visualFocus === 'luteal'
                ? '#D9C9F0'
                : '#B9DDF2'
            }
            fillOpacity={0.55}
          />
          <path
            d="M0 175 Q 140 120, 260 165 T 480 140 L 480 220 L 0 220 Z"
            fill="#F8F7FC"
            fillOpacity={0.28}
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            Module vidéo interactif · {title}
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Activer le guide visuel' : 'Couper le son'}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F7FC]/90 border border-[#FFFFFF] text-[#20212B] cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 opacity-100" />
            ) : (
              <Volume2 className="h-4 w-4 opacity-100" />
            )}
          </button>
        </div>

        {/* Center active chapter caption */}
        <div className="relative z-10 my-auto max-w-xl rounded-2xl bg-[#F8F7FC]/88 dark:bg-[#111322]/85 border border-[#FFFFFF]/90 dark:border-[#F8F7FC]/24 p-4">
          <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
            {activeChapter?.title || title}
          </p>
          <p className="mt-1 text-sm font-medium leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
            {activeChapter?.caption}
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Mettre en pause' : 'Lire le module'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border border-[#FFFFFF] text-[#20212B] shadow-sm cursor-pointer"
          >
            {playing ? (
              <Pause className="h-4 w-4 opacity-100" />
            ) : (
              <Play className="h-4 w-4 opacity-100" />
            )}
          </button>

          <div className="flex-1 space-y-1">
            <input
              type="range"
              min={0}
              max={durationSec}
              value={currentSec}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Progression de la lecture"
              className="w-full accent-[#83B9E0] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
              <span>{formatClock(currentSec)}</span>
              <span>{Math.round(progressPct)}%</span>
              <span>{formatClock(durationSec)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              seekTo(0);
            }}
            aria-label="Recommencer la lecture"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 opacity-100" />
          </button>
        </div>

        {/* Clickable Chapters */}
        {chapters.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {chapters.map((ch) => {
              const isCurrent = activeChapter?.id === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => seekTo(ch.startSec)}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                    isCurrent
                      ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B]'
                      : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/55 dark:bg-[#F8F7FC]/8 text-[#4C5066] dark:text-[#DCE2EC]'
                  }`}
                >
                  {formatClock(ch.startSec)} · {ch.title}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
