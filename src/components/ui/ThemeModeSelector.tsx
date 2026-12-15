import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../../design/tokens';
import { useTheme } from '../../context/ThemeContext';

interface ThemeModeSelectorProps {
  value?: ThemeMode;
  onChange?: (mode: ThemeMode) => void;
  compact?: boolean;
  tone?: 'frosted' | 'auto-header';
}

const OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Clair', icon: Sun },
  { value: 'dark', label: 'Sombre', icon: Moon },
  { value: 'auto', label: 'Auto', icon: Monitor },
];

export function ThemeModeSelector({
  value,
  onChange,
  compact = false,
}: ThemeModeSelectorProps) {
  const { mode, setMode } = useTheme();
  const activeMode = value ?? mode;

  const handleSelect = (next: ThemeMode) => {
    setMode(next);
    onChange?.(next);
  };

  return (
    <div
      role="group"
      aria-label="Mode d'affichage"
      className="relative inline-flex items-center gap-1 rounded-2xl p-1"
    >
      {/* Separated glass track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#F8F7FC]/66 dark:bg-[#1B1E36]/66 border border-[#FFFFFF]/82 dark:border-[#F8F7FC]/22 backdrop-blur-xl"
      />
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const selected = activeMode === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => handleSelect(opt.value)}
            aria-pressed={selected}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
              compact ? 'min-h-[38px] px-2.5 text-xs' : 'min-h-[44px] px-3.5 text-[13px]'
            } ${
              selected
                ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] text-[#20212B] border border-[#FFFFFF]/90 shadow-sm'
                : 'text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#F8F7FC]/55 dark:hover:bg-[#F8F7FC]/12'
            }`}
          >
            <Icon
              className={`h-3.5 w-3.5 shrink-0 opacity-100 ${
                selected ? 'text-[#20212B]' : 'text-[#20212B] dark:text-[#B9DDF2]'
              }`}
              aria-hidden="true"
            />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
