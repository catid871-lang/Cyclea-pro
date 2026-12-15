import type { ReactNode } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { useOnboarding } from '../../context/OnboardingContext';
import type { OnboardingScreenId } from '../../types/onboarding';
import { CycleaMark } from './CycleaMark';
import { GlassCard } from './GlassCard';
import { ThemeModeSelector } from './ThemeModeSelector';

interface OnboardingShellProps {
  title?: string;
  subtitle?: string;
  stepIndex?: number;
  totalSteps?: number;
  showBack?: boolean;
  hideHeader?: boolean;
  children: ReactNode;
}

const ROADMAP_ITEMS: { id: OnboardingScreenId; label: string; step: string }[] = [
  { id: 'welcome', label: 'Bienvenue', step: '01' },
  { id: 'features', label: 'Fonctionnalités', step: '02' },
  { id: 'signup', label: 'Compte sécurisé', step: '03' },
  { id: 'personalization', label: 'Profil & cycle', step: '04' },
  { id: 'final_setup', label: 'Configuration finale', step: '05' },
];

export function OnboardingShell({
  stepIndex,
  totalSteps = 5,
  showBack = true,
  hideHeader = false,
  children,
}: OnboardingShellProps) {
  const { screen, user, goBack, goTo } = useOnboarding();

  const canJumpTo = (targetId: OnboardingScreenId): boolean => {
    if (targetId === 'welcome' || targetId === 'features' || targetId === 'signup') {
      return true;
    }
    if (targetId === 'personalization' || targetId === 'final_setup') {
      return Boolean(user) || screen === 'personalization' || screen === 'final_setup' || screen === 'completed';
    }
    return false;
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col">
      {!hideHeader && (
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Separated header glass layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 cyclea-header-bar"
          />

          <div className="relative z-10 flex items-center gap-2 min-w-0">
            {showBack && screen !== 'welcome' && screen !== 'splash' && (
              <button
                type="button"
                onClick={goBack}
                aria-label="Revenir à l'écran précédent"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] hover:bg-[#DCEAF7] transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="h-5 w-5 opacity-100" />
              </button>
            )}
            <button
              type="button"
              onClick={() => goTo(user?.onboardingCompleted ? 'completed' : 'welcome')}
              className="flex items-center gap-2.5 min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83B9E0] rounded-xl pr-2"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F7FC] border border-[#B9DDF2] shrink-0">
                <CycleaMark size={24} />
              </span>
              <span className="font-editorial text-2xl font-bold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
                CYCLEA
              </span>
            </button>
          </div>

          <div className="relative z-10 flex items-center gap-3 shrink-0">
            {typeof stepIndex === 'number' && (
              <span className="hidden sm:inline text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] tabular-nums whitespace-nowrap">
                Étape {stepIndex} / {totalSteps}
              </span>
            )}
            <ThemeModeSelector compact tone="auto-header" />
          </div>
        </header>
      )}

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-8 lg:py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between gap-6">
            <GlassCard variant="smoked" className="p-6 flex-1 flex flex-col justify-between h-full">
              <div>
                {/* Custom CYCLEA Pastel 3D Sculptural Showcase Graphic */}
                <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/24 bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] dark:from-[#1B1E36] dark:via-[#2C3159] dark:to-[#4B3258]">
                  <svg
                    viewBox="0 0 420 220"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="shellOrbBlue" cx="35%" cy="30%" r="65%">
                        <stop offset="0%" stopColor="#F8F7FC" />
                        <stop offset="48%" stopColor="#B9DDF2" />
                        <stop offset="100%" stopColor="#83B9E0" />
                      </radialGradient>
                      <radialGradient id="shellOrbRose" cx="30%" cy="28%" r="70%">
                        <stop offset="0%" stopColor="#F8F7FC" />
                        <stop offset="45%" stopColor="#F2C6DE" />
                        <stop offset="100%" stopColor="#EBA8D1" />
                      </radialGradient>
                      <linearGradient id="shellRibbon" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#83B9E0" stopOpacity="0.82" />
                        <stop offset="50%" stopColor="#D9C9F0" stopOpacity="0.72" />
                        <stop offset="100%" stopColor="#EBA8D1" stopOpacity="0.82" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M-30 165 C 75 70, 175 185, 290 95 C 350 48, 410 75, 450 40 L 450 230 L -30 230 Z"
                      fill="url(#shellRibbon)"
                    />
                    <circle cx="345" cy="52" r="72" fill="url(#shellOrbBlue)" />
                    <circle cx="88" cy="176" r="64" fill="url(#shellOrbRose)" />
                    <circle
                      cx="225"
                      cy="108"
                      r="94"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeOpacity="0.58"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#F8F7FC]/85 via-[#F8F7FC]/20 to-transparent dark:from-[#111322]/85 dark:via-[#111322]/25 dark:to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 text-[#20212B] dark:text-[#F8F7FC]">
                    <p className="text-xs font-semibold text-[#4C5066] dark:text-[#B9DDF2]">
                      Santé féminine · Phase 1
                    </p>
                    <p className="mt-1 font-editorial text-2xl font-semibold leading-tight">
                      Clarté, intimité et maîtrise de vos repères.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="font-secondary text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                    Progression de l’accueil
                  </p>
                  <nav aria-label="Étapes d'onboarding" className="mt-3 space-y-1.5">
                    {ROADMAP_ITEMS.map((item) => {
                      const isCurrent =
                        screen === item.id ||
                        (item.id === 'signup' &&
                          (screen === 'login' || screen === 'forgot_password'));
                      const isDone =
                        (item.id === 'welcome' && screen !== 'welcome' && screen !== 'splash') ||
                        (item.id === 'features' &&
                          ['signup', 'login', 'forgot_password', 'personalization', 'final_setup', 'completed'].includes(screen)) ||
                        (item.id === 'signup' && Boolean(user)) ||
                        (item.id === 'personalization' && Boolean(user?.cycleProfile)) ||
                        (item.id === 'final_setup' && Boolean(user?.onboardingCompleted));
                      const accessible = canJumpTo(item.id);

                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={!accessible}
                          onClick={() => accessible && goTo(item.id)}
                          className={`w-full min-h-[44px] px-3.5 rounded-2xl flex items-center justify-between text-left transition-colors ${
                            isCurrent
                              ? 'bg-gradient-to-r from-[#B9DDF2]/85 via-[#D9C9F0]/80 to-[#F2C6DE]/85 text-[#20212B] border border-[#FFFFFF]/90 shadow-sm'
                              : accessible
                              ? 'text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#F8F7FC]/55 dark:hover:bg-[#F8F7FC]/12 cursor-pointer'
                              : 'text-[#4C5066]/60 dark:text-[#DCE2EC]/45 cursor-not-allowed'
                          }`}
                        >
                          <span className="flex items-center gap-3 text-sm font-medium">
                            <span className="text-xs tabular-nums">
                              {item.step}.
                            </span>
                            <span>{item.label}</span>
                          </span>
                          {isDone && (
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EAF4FC] border border-[#83B9E0] shrink-0">
                              <Check
                                className="h-3.5 w-3.5 text-[#20212B] opacity-100"
                                aria-label="Complété"
                              />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#FFFFFF]/70 dark:border-[#F8F7FC]/16 text-xs text-[#4C5066] dark:text-[#DCE2EC] leading-relaxed">
                Aucune donnée médicale n’est déduite automatiquement sans votre journalisation réelle.
              </div>
            </GlassCard>
          </aside>

          <section className="lg:col-span-7 flex flex-col justify-center">
            {children}
          </section>
        </div>
      </main>
    </div>
  );
}
