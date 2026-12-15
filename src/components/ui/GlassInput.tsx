import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ label, error, hint, leftIcon, type = 'text', className = '', id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const resolvedType = isPassword && showPassword ? 'text' : type;

    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-[13px] font-semibold text-[#20212B] dark:text-[#F8F7FC]"
        >
          {label}
        </label>
        <div className="relative flex items-center">
          {/* Separated frosted input surface layer */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-2xl bg-[#F8F7FC]/72 dark:bg-[#111322]/48 backdrop-blur-md border transition-colors duration-150 ${
              error
                ? 'border-[#6B3354] dark:border-[#EBA8D1]'
                : 'border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24'
            }`}
          />

          {leftIcon && (
            <span
              aria-hidden="true"
              className="pointer-events-none relative z-10 pl-3.5 flex items-center opacity-100 text-[#20212B] dark:text-[#B9DDF2]"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={resolvedType}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
            className={`relative z-10 w-full min-h-[48px] rounded-2xl bg-transparent text-[15px] text-[#20212B] dark:text-[#F8F7FC] placeholder:text-[#4C5066]/75 dark:placeholder:text-[#DCE2EC]/60 focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75 ${
              leftIcon ? 'pl-2.5' : 'pl-4'
            } ${isPassword ? 'pr-12' : 'pr-4'} ${className}`}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              className="relative z-10 mr-1.5 flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-xl opacity-100 text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#EAF4FC] dark:hover:bg-[#1B1E36] transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}
        </div>
        {error ? (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="flex items-start gap-1.5 text-[12.5px] font-semibold text-[#6B3354] dark:text-[#F2C6DE]"
          >
            <AlertCircle
              className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
              aria-hidden="true"
            />
            <span>{error}</span>
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-[12px] text-[#4C5066] dark:text-[#DCE2EC]">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

GlassInput.displayName = 'GlassInput';
