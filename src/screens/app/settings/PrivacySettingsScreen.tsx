import { useCallback, useEffect, useState } from 'react';
import { Download, Eye, ShieldCheck, Trash2 } from 'lucide-react';
import type { PrivacyConsentsInput } from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import { useTheme } from '../../../context/ThemeContext';
import {
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_PRIVACY_CONSENTS,
} from '../../../types/onboarding';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { PrivacySheet } from '../../../components/ui/PrivacySheet';
import { SettingsConfirmDialog } from '../../../components/settings/SettingsConfirmDialog';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';
import { SettingsSwitch } from '../../../components/settings/SettingsSwitch';

interface PrivacySettingsScreenProps {
  onBack: () => void;
  onOpenSecurity: () => void;
}

type PurgeTarget = 'logs' | 'madova' | 'lessons' | null;

export function PrivacySettingsScreen({
  onBack,
  onOpenSecurity,
}: PrivacySettingsScreenProps) {
  const {
    authToken,
    user,
    localeSettings,
    syncUserSession,
    clearLocalDraft,
  } = useOnboarding();
  const { mode, textScale, reducedMotion, highContrast } = useTheme();

  const [consents, setConsents] = useState<PrivacyConsentsInput>(
    user?.privacyConsents || {
      localDraftSyncEnabled:
        user?.finalSetup?.localDraftSyncEnabled ?? DEFAULT_PRIVACY_CONSENTS.localDraftSyncEnabled,
      productImprovementOptIn: DEFAULT_PRIVACY_CONSENTS.productImprovementOptIn,
    }
  );

  const [summary, setSummary] = useState<{
    dailyLogsCount: number;
    madovaThreadsCount: number;
    lessonsTrackedCount: number;
    supportTicketsCount: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [privacySheetOpen, setPrivacySheetOpen] = useState(false);
  const [purgeTarget, setPurgeTarget] = useState<PurgeTarget>(null);

  const loadSummary = useCallback(async () => {
    if (!authToken) return;
    setLoading(true);
    try {
      const data = await cycleaApi.exportFullAccountData(authToken);
      setSummary(data.summary);
    } catch {
      // Summary unavailable
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  const handleToggleConsent = async (key: keyof PrivacyConsentsInput, value: boolean) => {
    if (!authToken || !user) return;
    const next = { ...consents, [key]: value };
    setConsents(next);
    setBusy(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.updateAppPreferences(authToken, {
        language: localeSettings.language,
        themeMode: mode,
        notificationsEnabled:
          user.notificationSettings?.notificationsEnabled ??
          user.finalSetup?.notificationsEnabled ??
          false,
        notificationPermission:
          user.notificationSettings?.notificationPermission ??
          user.finalSetup?.notificationPermission ??
          'default',
        reminderTime:
          user.notificationSettings?.reminderTime ??
          user.finalSetup?.reminderTime ??
          '09:00',
        biometricLockEnabled: user.finalSetup?.biometricLockEnabled ?? false,
        localDraftSyncEnabled: next.localDraftSyncEnabled,
        notificationSettings: user.notificationSettings || DEFAULT_NOTIFICATION_SETTINGS,
        appearanceSettings: { themeMode: mode, textScale, reducedMotion, highContrast },
        localeSettings,
        privacyConsents: next,
      });
      syncUserSession(res.user);
      setSuccessMsg('Vos préférences de confidentialité et consentements sont à jour.');
    } catch (err) {
      setConsents(consents);
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible de mettre à jour vos consentements.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleExport = async () => {
    if (!authToken || !user) return;
    setBusy(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const data = await cycleaApi.exportFullAccountData(authToken);
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cyclea-donnees-${user.firstName.toLowerCase()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setSuccessMsg('Archive JSON complète téléchargée sur cet appareil.');
    } catch {
      setErrorMsg('Impossible d’exporter vos données.');
    } finally {
      setBusy(false);
    }
  };

  const executePurge = async () => {
    if (!authToken || !purgeTarget) return;
    setBusy(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      if (purgeTarget === 'logs') {
        await cycleaApi.clearAllDailyLogs(authToken);
        setSuccessMsg('Toutes vos saisies quotidiennes ont été effacées.');
      } else if (purgeTarget === 'madova') {
        await cycleaApi.clearMadovaHistory(authToken);
        setSuccessMsg('Tout votre historique Madova a été effacé.');
      } else if (purgeTarget === 'lessons') {
        await cycleaApi.clearLessonProgress(authToken);
        setSuccessMsg('Votre progression et vos favoris Leçon ont été réinitialisés.');
      }
      setPurgeTarget(null);
      await loadSummary();
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Suppression impossible.');
    } finally {
      setBusy(false);
    }
  };

  const purgeMeta = {
    logs: {
      title: 'Effacer le journal quotidien',
      msg: 'Toutes vos entrées de flux, humeur, sommeil, douleurs et notes seront définitivement supprimées.',
    },
    madova: {
      title: 'Effacer l’historique Madova',
      msg: 'Tous vos fils de discussion enregistrés avec Madova seront définitivement supprimés.',
    },
    lessons: {
      title: 'Réinitialiser la progression Leçon',
      msg: 'Vos leçons terminées, favoris et repères vidéo seront remis à zéro.',
    },
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · Données personnelles"
      title="Confidentialité"
      subtitle="Consultez vos données enregistrées, gérez vos consentements, exportez votre archive JSON ou supprimez vos historiques."
      icon={<ShieldCheck className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="glacier"
      onBack={onBack}
      loading={loading || busy}
      error={errorMsg}
      success={successMsg}
    >
      <div className="space-y-6">
        {/* Consultation des données enregistrées */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Données enregistrées sur votre compte
              </h2>
              <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                Consentement initial enregistré le{' '}
                {user?.acceptedPrivacyAt
                  ? new Date(user.acceptedPrivacyAt).toLocaleDateString('fr-FR')
                  : '—'}
              </p>
            </div>
            <GlassButton
              type="button"
              variant="secondary"
              onClick={() => setPrivacySheetOpen(true)}
              icon={<Eye className="h-4 w-4" />}
              className="min-h-[40px] px-3.5 text-xs"
            >
              Charte vie privée
            </GlassButton>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <GlassCard variant="inset" className="p-4">
              <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">Journal quotidien</span>
              <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                {summary ? summary.dailyLogsCount : '—'}
              </p>
            </GlassCard>
            <GlassCard variant="inset" className="p-4">
              <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">Fils Madova</span>
              <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                {summary ? summary.madovaThreadsCount : '—'}
              </p>
            </GlassCard>
            <GlassCard variant="inset" className="p-4">
              <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">Leçons suivies</span>
              <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                {summary ? summary.lessonsTrackedCount : '—'}
              </p>
            </GlassCard>
            <GlassCard variant="inset" className="p-4">
              <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">Tickets support</span>
              <p className="mt-1 font-editorial text-3xl font-bold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                {summary ? summary.supportTicketsCount : '—'}
              </p>
            </GlassCard>
          </div>

          <div className="pt-1 flex flex-wrap gap-3">
            <GlassButton
              type="button"
              loading={busy}
              onClick={handleExport}
              icon={<Download className="h-4 w-4" />}
            >
              Exporter toutes mes données (JSON)
            </GlassButton>
          </div>
        </GlassCard>

        {/* Consentements */}
        <GlassCard className="p-6 sm:p-8 space-y-2">
          <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            Consentements & stockage local
          </h2>
          <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
            <SettingsSwitch
              id="consent-local-draft"
              label="Sauvegarde locale des préférences et brouillons"
              description="Enregistre vos réglages visuels et de langue sur cet appareil (aucun mot de passe ni jeton sensible n’y est stocké)."
              checked={consents.localDraftSyncEnabled}
              disabled={busy}
              onChange={(val) => handleToggleConsent('localDraftSyncEnabled', val)}
            />
            <SettingsSwitch
              id="consent-telemetry"
              label="Participation facultative à l’amélioration ergonomique"
              description="Désactivée par défaut. Aucune donnée de cycle n’est jamais partagée à des fins publicitaires."
              checked={consents.productImprovementOptIn}
              disabled={busy}
              onChange={(val) => handleToggleConsent('productImprovementOptIn', val)}
            />
          </div>
        </GlassCard>

        {/* Gestion & Suppression ciblée */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            Gestion et suppression sélective des données
          </h2>
          <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            Supprimez une catégorie précise sans fermer votre compte, ou accédez à la suppression complète du compte depuis Sécurité.
          </p>

          <div className="flex flex-wrap gap-2.5">
            <GlassButton
              type="button"
              variant="secondary"
              onClick={() => setPurgeTarget('logs')}
              icon={<Trash2 className="h-4 w-4" />}
              className="min-h-[42px] px-4 text-xs"
            >
              Effacer le journal ({summary?.dailyLogsCount ?? 0})
            </GlassButton>
            <GlassButton
              type="button"
              variant="secondary"
              onClick={() => setPurgeTarget('madova')}
              icon={<Trash2 className="h-4 w-4" />}
              className="min-h-[42px] px-4 text-xs"
            >
              Effacer Madova ({summary?.madovaThreadsCount ?? 0})
            </GlassButton>
            <GlassButton
              type="button"
              variant="secondary"
              onClick={() => setPurgeTarget('lessons')}
              icon={<Trash2 className="h-4 w-4" />}
              className="min-h-[42px] px-4 text-xs"
            >
              Réinitialiser les leçons
            </GlassButton>
            <GlassButton
              type="button"
              variant="ghost"
              onClick={() => {
                clearLocalDraft();
                setSuccessMsg('Cache local effacé de cet appareil.');
              }}
              className="min-h-[42px] px-4 text-xs"
            >
              Purger le cache navigateur
            </GlassButton>
          </div>

          <div className="pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 flex items-center justify-between gap-3">
            <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              Vous souhaitez supprimer définitivement votre compte ?
            </span>
            <button
              type="button"
              onClick={onOpenSecurity}
              className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE] hover:underline cursor-pointer"
            >
              Aller dans Sécurité →
            </button>
          </div>
        </GlassCard>
      </div>

      <PrivacySheet open={privacySheetOpen} onClose={() => setPrivacySheetOpen(false)} />

      <SettingsConfirmDialog
        open={purgeTarget !== null}
        title={purgeTarget ? purgeMeta[purgeTarget].title : ''}
        message={purgeTarget ? purgeMeta[purgeTarget].msg : ''}
        confirmLabel="Supprimer"
        loading={busy}
        onCancel={() => setPurgeTarget(null)}
        onConfirm={executePurge}
      />
    </SettingsSubScreen>
  );
}
