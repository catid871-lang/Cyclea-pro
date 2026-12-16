interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface SettingsSegmentedProps<T extends string> {
  ariaLabel: string;
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
}

export function SettingsSegmented<T extends string>({
  ariaLabel,
  options,
  value,
  onChange,
  disabled = false,
}: SettingsSegmentedProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl p-1 bg-[#F8F7FC]/70 dark:bg-[#111322]/55 border border-[#FFFFFF]/82 dark:border-[#F8F7FC]/22"
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onChange(opt.value)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer disabled:opacity-50 ${
              selected
                ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border border-[#FFFFFF] text-[#20212B] shadow-sm'
                : 'text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#F8F7FC]/55 dark:hover:bg-[#F8F7FC]/10'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
