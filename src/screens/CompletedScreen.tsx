import { ArrowRight, CheckCircle2, Download, LogOut, SlidersHorizontal, UserCog } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { IconBadge } from '../components/ui/IconBadge';
import { OnboardingShell } from '../components/ui/OnboardingShell';

const GOAL_LABELS: Record<string, string> = {
  track_periods: 'Suivre mes règles',
  understand_cycle: 'Comprendre mon cycle',
  symptoms_wellbeing: 'Bien-être & symptômes',
  fertility_awareness: 'Observer ma fertilité',
  later: 'À définir plus tard',
};

const REGULARITY_TEXT: Record<string, string> = {
  regular: 'Régulier',
  irregular: 'Irrégulier',
  unknown: 'Non précisé',
};

export function CompletedScreen() {
  const { user, goTo, enterMainApp, logoutUser, exportMyData } = useOnboarding();
  const [exporting, setExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');

  if (!user) {
    return null;
  }

  const handleExport = async () => {
    setExporting(true);
    setExportMessage('');
    try {
      const payload = await exportMyData();
      if (!payload) return;
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cyclea-profil-${user.firstName.toLowerCase()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setExportMessage('Export JSON téléchargé.');
    } catch {
      setExportMessage('Impossible d’exporter vos données pour le moment.');
    } finally {
      setExporting(false);
    }
  };

  const cp = user.cycleProfile;
  const fs = user.finalSetup;

  return (
    <OnboardingShell stepIndex={5} totalSteps={5} showBack={false}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={CYCLEA_MOTION.screenTransition}
      >
        <GlassCard className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <IconBadge size="md" tone="sky-solid">
                <CheckCircle2 className="h-6 w-6 opacity-100" aria-hidden="true" />
              </IconBadge>
              <div>
                <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                  Onboarding terminé
                </p>
                <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
                  Bienvenue, {user.firstName}
                </h1>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            Votre espace CYCLEA est configuré avec vos informations enregistrées. Aucune donnée simulée n’est affichée.
          </p>

          <div className="mt-6 divide-y divide-[#FFFFFF]/65 dark:divide-[#F8F7FC]/14 border-y border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 text-sm">
            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-[#4C5066] dark:text-[#DCE2EC]">Compte vérifié</span>
              <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
                {user.email}
              </span>
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-[#4C5066] dark:text-[#DCE2EC]">Objectif</span>
              <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {cp ? GOAL_LABELS[cp.goal] || 'À définir' : 'Non renseigné'}
              </span>
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-[#4C5066] dark:text-[#DCE2EC]">Dernières règles</span>
              <span className="font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                {cp && !cp.deferLastPeriodDate && cp.lastPeriodDate
                  ? cp.lastPeriodDate
                  : 'Compléter plus tard'}
              </span>
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-[#4C5066] dark:text-[#DCE2EC]">Durée cycle / règles</span>
              <span className="font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                {cp
                  ? `${cp.cycleLengthDays ? `${cp.cycleLengthDays} j` : 'Variable'} · ${
                      cp.periodLengthDays ? `${cp.periodLengthDays} j` : 'Non renseigné'
                    }`
                  : 'Non renseigné'}
              </span>
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-[#4C5066] dark:text-[#DCE2EC]">Régularité</span>
              <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {cp ? REGULARITY_TEXT[cp.regularity] : 'Non précisé'}
              </span>
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <span className="text-[#4C5066] dark:text-[#DCE2EC]">Rappels & thème</span>
              <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {fs?.notificationsEnabled ? `Actifs (${fs.reminderTime})` : 'Désactivés'} · Mode{' '}
                {fs?.themeMode === 'light'
                  ? 'Clair'
                  : fs?.themeMode === 'dark'
                  ? 'Sombre'
                  : 'Auto'}
              </span>
            </div>
          </div>

          {exportMessage && (
            <p className="mt-3 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
              {exportMessage}
            </p>
          )}

          <div className="mt-6 space-y-3">
            <GlassButton
              fullWidth
              onClick={() => enterMainApp('ce_mois')}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Ouvrir mon espace CYCLEA
            </GlassButton>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <GlassButton
                variant="secondary"
                onClick={() => goTo('personalization')}
                icon={<UserCog className="h-4 w-4" />}
              >
                Modifier profil & cycle
              </GlassButton>
              <GlassButton
                variant="secondary"
                onClick={() => goTo('final_setup')}
                icon={<SlidersHorizontal className="h-4 w-4" />}
              >
                Modifier préférences
              </GlassButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <GlassButton
                variant="secondary"
                loading={exporting}
                onClick={handleExport}
                icon={<Download className="h-4 w-4" />}
              >
                Exporter mes données
              </GlassButton>
              <GlassButton
                variant="ghost"
                onClick={logoutUser}
                icon={<LogOut className="h-4 w-4" />}
              >
                Se déconnecter
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </OnboardingShell>
  );
}
