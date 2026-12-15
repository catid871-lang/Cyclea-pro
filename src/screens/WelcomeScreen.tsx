import { motion } from 'motion/react';
import { ArrowRight, Lock, RotateCcw, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { IconBadge } from '../components/ui/IconBadge';
import { OnboardingShell } from '../components/ui/OnboardingShell';

export function WelcomeScreen() {
  const { goTo, hasSavedProgress, draft, clearLocalDraft } = useOnboarding();

  const canResumeDraft =
    hasSavedProgress && draft.currentScreen !== 'welcome' && draft.currentScreen !== 'splash';

  return (
    <OnboardingShell stepIndex={1} totalSteps={5} showBack={false}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={CYCLEA_MOTION.screenTransition}
      >
        <GlassCard className="p-6 sm:p-9">
          <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
            Bienvenue sur CYCLEA · Santé féminine
          </p>

          <h1
            className="mt-2 font-editorial text-4xl sm:text-[2.65rem] font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Écoutez votre cycle en toute sérénité.
          </h1>

          <p className="mt-3.5 text-[15px] leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            Enregistrez vos repères menstruels, vos symptômes et vos préférences dans un espace pensé pour votre intimité — sans diagnostic inventé ni partage non consenti.
          </p>

          <div className="mt-6 divide-y divide-[#FFFFFF]/65 dark:divide-[#F8F7FC]/14 border-y border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
            <div className="py-3.5 flex items-start gap-3.5">
              <IconBadge size="sm" tone="glacier">
                <Lock className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
              </IconBadge>
              <div>
                <h2 className="font-secondary text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Confidentialité par défaut
                </h2>
                <p className="text-[13.5px] text-[#4C5066] dark:text-[#DCE2EC] mt-0.5 leading-relaxed">
                  Vos informations de santé restent sous votre contrôle, modifiables et exportables.
                </p>
              </div>
            </div>

            <div className="py-3.5 flex items-start gap-3.5">
              <IconBadge size="sm" tone="lavender">
                <ShieldCheck className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
              </IconBadge>
              <div>
                <h2 className="font-secondary text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Données réelles uniquement
                </h2>
                <p className="text-[13.5px] text-[#4C5066] dark:text-[#DCE2EC] mt-0.5 leading-relaxed">
                  Vous choisissez ce que vous renseignez maintenant et ce que vous préférez reporter.
                </p>
              </div>
            </div>
          </div>

          {canResumeDraft && (
            <GlassCard variant="inset" className="mt-5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs">
                <p className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Progression enregistrée localement
                </p>
                <p className="text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
                  {draft.firstName ? `Profil de ${draft.firstName}` : 'Brouillon en cours'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={clearLocalDraft}
                  aria-label="Effacer le brouillon enregistré"
                  className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-xl text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:bg-[#EAF4FC] dark:hover:bg-[#1B1E36] hover:text-[#20212B] dark:hover:text-[#F8F7FC] transition-colors cursor-pointer"
                >
                  <RotateCcw
                    className="h-3.5 w-3.5 opacity-100 text-[#20212B] dark:text-[#B9DDF2]"
                    aria-hidden="true"
                  />
                  <span>Réinitialiser</span>
                </button>
                <GlassButton
                  variant="secondary"
                  onClick={() => goTo(draft.currentScreen)}
                  className="min-h-[40px] px-4 text-xs"
                >
                  Reprendre
                </GlassButton>
              </div>
            </GlassCard>
          )}

          <div className="mt-7 space-y-3">
            <GlassButton
              fullWidth
              onClick={() => goTo('features')}
              icon={<Sparkles className="h-4 w-4" />}
            >
              Découvrir CYCLEA
            </GlassButton>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <GlassButton
                fullWidth
                variant="secondary"
                onClick={() => goTo('signup')}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Créer un compte
              </GlassButton>
              <GlassButton
                fullWidth
                variant="secondary"
                onClick={() => goTo('login')}
                icon={<UserCheck className="h-4 w-4" />}
              >
                J’ai déjà un compte
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </OnboardingShell>
  );
}
