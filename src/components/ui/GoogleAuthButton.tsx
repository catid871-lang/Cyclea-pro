import { Loader2 } from 'lucide-react';

interface GoogleAuthButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  label?: string;
}

/**
 * Official Google Identity button styled in Cyclea's Pastel Glass language.
 * Keeps the 4-color Google mark crisp, opaque (opacity-100), and free of blur overlays.
 */
export function GoogleAuthButton({
  onClick,
  loading = false,
  disabled = false,
  label = 'Continuer avec Google',
}: GoogleAuthButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className="relative overflow-hidden w-full min-h-[50px] px-5 rounded-2xl inline-flex items-center justify-center transition-transform duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83B9E0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7FC] dark:focus-visible:ring-offset-[#111322] disabled:opacity-55 disabled:pointer-events-none cursor-pointer select-none shadow-[0_10px_24px_-10px_rgba(32,33,43,0.16)]"
    >
      {/* Separated pearl-glass surface adhering to Google Identity contrast rules */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#FFFFFF]/92 dark:bg-[#F8F7FC]/95 border border-[#FFFFFF] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-3">
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin opacity-100 text-[#20212B]" aria-hidden="true" />
        ) : (
          <svg
            className="h-5 w-5 shrink-0 opacity-100"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
            />
          </svg>
        )}
        <span className="text-[15px] font-semibold tracking-tight text-[#20212B]">
          {label}
        </span>
      </span>
    </button>
  );
}
