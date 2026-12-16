import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { cycleaApi } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { CycleaMark } from '../components/ui/CycleaMark';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { IconBadge } from '../components/ui/IconBadge';

export function SplashScreen() {
  const { goTo, hasSavedProgress, draft, authLoading, authError, user } = useOnboarding();
  const [healthStatus, setHealthStatus] = useState<'checking' | 'ready' | 'error'>('checking');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const runBootstrap = async () => {
    setHealthStatus('checking');
    setErrorMsg('');
    try {
      await cycleaApi.checkHealth();
      setHealthStatus('ready');
    } catch {
      setHealthStatus('error');
      setErrorMsg('Impossible de joindre le service CYCLEA. Vérifiez votre connexion.');
    }
  };

  useEffect(() => {
    let active = true;
    cycleaApi
      .checkHealth()
      .then(() => {
        if (!active) return;
        setHealthStatus('ready');
      })
      .catch(() => {
        if (!active) return;
        setHealthStatus('error');
        setErrorMsg('Impossible de joindre le service CYCLEA. Vérifiez votre connexion.');
      });
    return () => {
      active = false;
    };
  }, []);

  const ready = healthStatus === 'ready' && !authLoading;

  useEffect(() => {
    if (!ready || user) return;
    if (authError) {
      goTo('login');
      return;
    }
    const timer = window.setTimeout(() => {
      if (
        hasSavedProgress &&
        draft.currentScreen !== 'splash' &&
        draft.currentScreen !== 'welcome'
      ) {
        goTo(draft.currentScreen);
      } else {
        goTo('welcome');
      }
    }, 900);
    return () => window.clearTimeout(timer);
  }, [authError, draft.currentScreen, goTo, hasSavedProgress, ready, user]);

  const handleContinueNow = () => {
    if (authError) {
      goTo('login');
      return;
    }
    if (
      hasSavedProgress &&
      draft.currentScreen !== 'splash' &&
      draft.currentScreen !== 'welcome'
    ) {
      goTo(draft.currentScreen);
    } else {
      goTo('welcome');
    }
  };

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center p-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={CYCLEA_MOTION.screenTransition}
        className="w-full max-w-md"
      >
        <GlassCard className="p-8 sm:p-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: CYCLEA_MOTION.easeOutExpo }}
            className="flex justify-center"
          >
            <IconBadge size="lg" tone="glacier">
              <CycleaMark size={48} />
            </IconBadge>
          </motion.div>

          <h1 className="mt-6 font-editorial text-4xl sm:text-[2.75rem] font-bold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
            CYCLEA
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#4C5066] dark:text-[#DCE2EC]">
            Suivi intime, clair et confidentiel de votre cycle.
          </p>

          <div className="mt-8">
            {(healthStatus === 'checking' || authLoading) && (
              <div className="space-y-3" aria-live="polite">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCE2EC] dark:bg-[#1B1E36] border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20">
                  <motion.div
                    initial={{ x: '-60%' }}
                    animate={{ x: '120%' }}
                    transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                    className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#83B9E0] via-[#D9C9F0] to-[#EBA8D1]"
                  />
                </div>
                <p className="text-xs font-medium text-[#4C5066] dark:text-[#DCE2EC]">
                  Restauration sécurisée de votre session…
                </p>
              </div>
            )}

            {ready && !user && (
              <div className="space-y-4">
                <GlassButton
                  fullWidth
                  onClick={handleContinueNow}
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {hasSavedProgress && draft.currentScreen !== 'welcome'
                    ? 'Reprendre mon parcours'
                    : 'Commencer'}
                </GlassButton>
              </div>
            )}

            {healthStatus === 'error' && (
              <div className="space-y-4" role="alert">
                <p className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                  {errorMsg}
                </p>
                <GlassButton
                  fullWidth
                  variant="secondary"
                  onClick={runBootstrap}
                  icon={<RefreshCw className="h-4 w-4" />}
                >
                  Réessayer
                </GlassButton>
              </div>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
