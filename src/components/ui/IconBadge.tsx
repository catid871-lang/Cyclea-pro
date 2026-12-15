import type { ReactNode } from 'react';

type IconBadgeSize = 'sm' | 'md' | 'lg';
type IconBadgeTone = 'glacier' | 'lavender' | 'rose' | 'sky-solid';

interface IconBadgeProps {
  children: ReactNode;
  size?: IconBadgeSize;
  tone?: IconBadgeTone;
  className?: string;
}

/**
 * Opaque, unblurred container ensuring icons always keep crisp edges,
 * full opacity, and clear pastel-native contrast without inheriting glassmorphism.
 */
export function IconBadge({
  children,
  size = 'md',
  tone = 'glacier',
  className = '',
}: IconBadgeProps) {
  const sizeClass: Record<IconBadgeSize, string> = {
    sm: 'h-10 w-10 rounded-xl',
    md: 'h-12 w-12 rounded-2xl',
    lg: 'h-20 w-20 rounded-3xl',
  };

  const toneClass: Record<IconBadgeTone, string> = {
    glacier:
      'bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] shadow-[0_6px_16px_-6px_rgba(32,33,43,0.14)]',
    lavender:
      'bg-[#EFEAF9] border border-[#D9C9F0] text-[#20212B] shadow-[0_6px_16px_-6px_rgba(32,33,43,0.14)]',
    rose:
      'bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] shadow-[0_6px_16px_-6px_rgba(32,33,43,0.14)]',
    'sky-solid':
      'bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border border-[#FFFFFF] text-[#20212B] shadow-[0_10px_24px_-8px_rgba(131,185,224,0.45)]',
  };

  return (
    <div
      className={`relative z-10 flex shrink-0 items-center justify-center opacity-100 ${sizeClass[size]} ${toneClass[tone]} ${className}`}
    >
      {children}
    </div>
  );
}
