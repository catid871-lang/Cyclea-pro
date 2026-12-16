interface SettingsSwitchProps {
  id?: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}

export function SettingsSwitch({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: SettingsSwitchProps) {
  return (
    <div className="py-3.5 flex items-center justify-between gap-4">
      <label
        htmlFor={id}
        className={`flex-1 min-w-0 ${disabled ? 'opacity-60' : 'cursor-pointer'}`}
      >
        <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
          {label}
        </span>
        {description && (
          <span className="block text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
            {description}
          </span>
        )}
      </label>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border p-1 transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          checked
            ? 'bg-gradient-to-r from-[#83B9E0] via-[#D9C9F0] to-[#EBA8D1] border-[#FFFFFF]'
            : 'bg-[#DCE2EC]/85 dark:bg-[#1B1E36] border-[#FFFFFF]/80 dark:border-[#F8F7FC]/24'
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block h-6 w-6 rounded-full bg-[#FFFFFF] shadow-sm transition-transform duration-200 ${
            checked ? 'translate-x-6' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
