import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarHeart,
  EyeOff,
  SlidersHorizontal,
} from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { IconBadge } from '../components/ui/IconBadge';
import { OnboardingShell } from '../components/ui/OnboardingShell';

interface FeatureSlide {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  detail: string;
  icon: typeof CalendarHeart;
  badgeTone: 'glacier' | 'lavender' | 'rose';
}

const SLIDES: FeatureSlide[] = [
  {
    id: 'tracking',
    indexLabel: '01 · Suivi personnel',
    title: 'Votre journal de cycle, fidèle à votre vécu',
    description:
      'Consignez la durée de vos règles, vos repères de cycle et votre ressenti quotidien sans pression.',
    detail:
      'CYCLEA n’invente aucune prédiction médicale et distingue clairement vos données saisies de vos préférences facultatives.',
    icon: CalendarHeart,
    badgeTone: 'rose',
  },
  {
    id: 'privacy',
    indexLabel: '02 · Maîtrise des données',
    title: 'Confidentialité chiffrée et consentement clair',
    description:
      'Chaque information sensible reste sous votre responsabilité avec des choix explicites dès l’inscription.',
    detail:
      'Exportez vos données au format JSON ou effacez vos brouillons locaux en un geste à tout moment.',
    icon: EyeOff,
    badgeTone: 'lavender',
  },
  {
    id: 'adaptability',
    indexLabel: '03 · Confort visuel',
    title: 'Clair, sombre ou automatique selon votre rythme',
    description:
      'Basculez entre une clarté perle et pastel le jour, une nuit lavande le soir ou le réglage système de votre appareil.',
    detail:
      'Configurez vos rappels discrets et complétez vos informations facultatives quand vous le souhaitez.',
    icon: SlidersHorizontal,
    badgeTone: 'glacier',
  },
];

export function FeaturesScreen() {
  const { draft, updateDraft, goTo } = useOnboarding();
  const activeIndex = Math.min(Math.max(draft.featureSlide || 0, 0), SLIDES.length - 1);
  const current = SLIDES[activeIndex];
  const Icon = current.icon;
  const isLast = activeIndex === SLIDES.length - 1;

  const setSlide = (nextIdx: number) => {
    const clamped = Math.min(Math.max(nextIdx, 0), SLIDES.length - 1);
    updateDraft({ featureSlide: clamped });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && activeIndex < SLIDES.length - 1) {
        setSlide(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        setSlide(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <OnboardingShell stepIndex={2} totalSteps={5}>
      <GlassCard className="p-6 sm:p-9">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] tabular-nums">
            {current.indexLabel}
          </span>
          <button
            type="button"
            onClick={() => goTo('signup')}
            className="min-h-[44px] px-2 text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC] transition-colors cursor-pointer whitespace-nowrap"
          >
            Passer la présentation
          </button>
        </div>

        <div className="mt-4 min-h-[248px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={CYCLEA_MOTION.screenTransition}
              className="space-y-4"
            >
              <IconBadge size="md" tone={current.badgeTone} className="h-14 w-14">
                <Icon className="h-6 w-6 opacity-100" aria-hidden="true" />
              </IconBadge>

              <h1
                className="font-editorial text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {current.title}
              </h1>

              <p className="text-[15px] leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
                {current.description}
              </p>

              <GlassCard variant="inset" className="p-4">
                <p className="text-[13.5px] leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                  {current.detail}
                </p>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Diapositives de présentation">
            {SLIDES.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Fonctionnalité ${idx + 1} sur ${SLIDES.length}`}
                  onClick={() => setSlide(idx)}
                  className="flex h-11 min-w-[36px] items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83B9E0] rounded-xl"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      selected
                        ? 'w-7 bg-gradient-to-r from-[#83B9E0] via-[#D9C9F0] to-[#EBA8D1]'
                        : 'w-2 bg-[#4C5066]/45 dark:bg-[#DCE2EC]/45 hover:bg-[#83B9E0]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] tabular-nums">
            {activeIndex + 1} / {SLIDES.length}
          </span>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          {activeIndex > 0 && (
            <GlassButton
              variant="secondary"
              onClick={() => setSlide(activeIndex - 1)}
              icon={<ArrowLeft className="h-4 w-4" />}
              className="sm:w-auto"
            >
              Précédent
            </GlassButton>
          )}

          {!isLast ? (
            <GlassButton
              fullWidth
              onClick={() => setSlide(activeIndex + 1)}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Suivant
            </GlassButton>
          ) : (
            <GlassButton
              fullWidth
              onClick={() => goTo('signup')}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Créer mon compte
            </GlassButton>
          )}
        </div>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => goTo('login')}
            className="min-h-[44px] px-3 text-sm font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC] transition-colors cursor-pointer"
          >
            Déjà inscrite ? Se connecter
          </button>
        </div>
      </GlassCard>
    </OnboardingShell>
  );
}
