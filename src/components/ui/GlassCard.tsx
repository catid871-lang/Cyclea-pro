import type { ReactNode } from 'react';

type GlassVariant = 'frosted' | 'inset' | 'smoked';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
}

export function GlassCard({ children, className = '', variant = 'frosted' }: GlassCardProps) {
  const glassLayerClass =
    variant === 'smoked'
      ? 'cyclea-smoked-card'
      : variant === 'inset'
      ? 'cyclea-frost-inset'
      : 'cyclea-frost-card';

  const radiusClass = variant === 'inset' ? 'rounded-2xl' : 'rounded-3xl';

  return (
    <div className={`relative overflow-hidden ${radiusClass}`}>
      {/* Separated glass layer: blur and translucency never wrap content or icons */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${radiusClass} transition-colors duration-200 ${glassLayerClass}`}
      >
        <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#FFFFFF]/80 dark:via-[#FFFFFF]/55 to-transparent" />
        <div className="absolute inset-y-4 left-0 w-px bg-gradient-to-b from-[#FFFFFF]/65 dark:from-[#FFFFFF]/32 via-transparent to-transparent" />
      </div>

      {/* Separated content layer rendered sharply above the glass plate */}
      <div className={`relative z-10 ${className}`}>{children}</div>
    </div>
  );
}
