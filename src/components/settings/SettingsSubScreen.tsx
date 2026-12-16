import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { CYCLEA_MOTION } from '../../design/tokens';
import { GlassCard } from '../ui/GlassCard';
import { IconBadge } from '../ui/IconBadge';

interface SettingsSubScreenProps {
  kicker: string;
  title: string;
  subtitle?: string;
  icon: ReactNode;
  tone?: 'glacier' | 'lavender' | 'rose' | 'sky-solid';
  onBack: () => void;
  backLabel?: string;
  loading?: boolean;
  error?: string;
  success?: string;
  children: ReactNode;
}

export function SettingsSubScreen({
  kicker,
  title,
  subtitle,
  icon,
  tone = 'glacier',
  onBack,
  backLabel = 'Paramètres',
  loading = false,
  error,
  success,
  children,
}: SettingsSubScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={CYCLEA_MOTION.screenTransition}
      className="space-y-6"
    >
      <GlassCard className="p-5 sm:p-7 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-2xl bg-[#EAF4FC] border border-[#B9DDF2] text-xs font-semibold text-[#20212B] hover:bg-[#DCEAF7] active:scale-[0.98] transition-all cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 opacity-100 shrink-0" aria-hidden="true" />
            <span>{backLabel}</span>
          </button>

          {loading && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
              <Loader2 className="h-4 w-4 animate-spin opacity-100" aria-hidden="true" />
              <span>Synchronisation…</span>
            </span>
          )}
        </div>

        <div className="flex items-start gap-4">
          <IconBadge size="md" tone={tone} className="shrink-0">
            {icon}
          </IconBadge>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
              {kicker}
            </p>
            <h1
              className="mt-0.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-3.5 text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 opacity-100 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-2xl border border-[#83B9E0] bg-[#EAF4FC] dark:bg-[#1B1E36] p-3.5 text-xs font-semibold text-[#20212B] dark:text-[#B9DDF2]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 opacity-100 mt-0.5" aria-hidden="true" />
            <span>{success}</span>
          </div>
        )}
      </GlassCard>

      {children}
    </motion.div>
  );
}
