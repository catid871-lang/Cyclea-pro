import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function GlassButton({
  variant = 'primary',
  loading = false,
  fullWidth = false,
  icon,
  children,
  className = '',
  disabled,
  type = 'button',
  ...props
}: GlassButtonProps) {
  const base =
    'relative overflow-hidden inline-flex items-center justify-center rounded-2xl px-5 min-h-[48px] text-[15px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83B9E0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7FC] dark:focus-visible:ring-offset-[#111322] disabled:opacity-55 disabled:pointer-events-none cursor-pointer select-none';

  const bgLayerClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border border-[#FFFFFF]/90 shadow-[0_12px_28px_-10px_rgba(131,185,224,0.55)]',
    secondary:
      'bg-[#F8F7FC]/72 dark:bg-[#F8F7FC]/12 border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/26 backdrop-blur-md shadow-[0_8px_20px_-8px_rgba(32,33,43,0.12)]',
    ghost: 'bg-transparent',
  };

  const textClasses: Record<ButtonVariant, string> = {
    primary: 'text-[#20212B]',
    secondary: 'text-[#20212B] dark:text-[#F8F7FC]',
    ghost:
      'text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC]',
  };

  const iconClasses: Record<ButtonVariant, string> = {
    primary: 'text-[#20212B]',
    secondary: 'text-[#20212B] dark:text-[#F8F7FC]',
    ghost: 'text-[#20212B] dark:text-[#F8F7FC]',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${textClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {/* Separated background/glass layer */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl transition-all duration-150 ${bgLayerClasses[variant]}`}
      />
      {/* Crisp opaque content & icon layer rendered above glass */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5 min-w-0">
        {loading ? (
          <Loader2
            className={`h-4 w-4 animate-spin shrink-0 opacity-100 ${iconClasses[variant]}`}
            aria-hidden="true"
          />
        ) : (
          icon && (
            <span className={`shrink-0 flex items-center opacity-100 ${iconClasses[variant]}`}>
              {icon}
            </span>
          )
        )}
        <span className="truncate">{children}</span>
      </span>
    </button>
  );
}
