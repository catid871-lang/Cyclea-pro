import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { IconBadge } from '../ui/IconBadge';

interface SettingsRowProps {
  icon: ReactNode;
  tone?: 'glacier' | 'lavender' | 'rose' | 'sky-solid';
  title: string;
  subtitle?: string;
  valueText?: string;
  onClick: () => void;
  disabled?: boolean;
}

export function SettingsRow({
  icon,
  tone = 'glacier',
  title,
  subtitle,
  valueText,
  onClick,
  disabled = false,
}: SettingsRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full min-h-[68px] py-3.5 px-3 sm:px-4 flex items-center justify-between gap-3.5 text-left rounded-2xl hover:bg-[#F8F7FC]/55 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <IconBadge size="sm" tone={tone} className="h-10 w-10 shrink-0 rounded-xl">
          {icon}
        </IconBadge>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
            {title}
          </p>
          {subtitle && (
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {valueText && (
          <span className="hidden sm:inline text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] max-w-[160px] truncate">
            {valueText}
          </span>
        )}
        <ChevronRight
          className="h-4.5 w-4.5 opacity-100 text-[#4C5066] dark:text-[#DCE2EC]"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}
