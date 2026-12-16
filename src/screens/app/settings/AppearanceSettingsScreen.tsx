import { useState } from 'react';
import { CheckCircle2, Palette } from 'lucide-react';
import type { TextScale } from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import { useTheme } from '../../../context/ThemeContext';
import {
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_PRIVACY_CONSENTS,
} from '../../../types/onboarding';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { ThemeModeSelector } from '../../../components/ui/ThemeModeSelector';
import { SettingsSegmented } from '../../../components/settings/SettingsSegmented';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';
import { SettingsSwitch } from '../../../components/settings/SettingsSwitch';

interface AppearanceSettingsScreenProps {
  onBack: () => void;
}

export function AppearanceSettingsScreen({ onBack }: AppearanceSettingsScreenProps) {
  const { authToken, user, localeSettings, syncUserSession } = useOnboarding();
  const {
    mode,
    setMode,
    textScale,
    setTextScale,
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast,
  } = useTheme();

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = async () => {
    if (!authToken || !user) return;
    setSaving(true);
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
        localDraftSyncEnabled:
          user.privacyConsents?.localDraftSyncEnabled ??
          user.finalSetup?.localDraftSyncEnabled ??
          true,
        notificationSettings: user.notificationSettings || DEFAULT_NOTIFICATION_SETTINGS,
        appearanceSettings: {
          themeMode: mode,
          textScale,
          reducedMotion,
          highContrast,
        },
        localeSettings,
        privacyConsents: user.privacyConsents || DEFAULT_PRIVACY_CONSENTS,
      });
      syncUserSession(res.user);
      setSuccessMsg('Apparence sauvegardée localement et synchronisée avec votre compte.');
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible de sauvegarder l’apparence.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · Confort visuel"
      title="Apparence"
      subtitle="Choisissez le mode clair, sombre ou automatique, la taille du texte, les animations et le contraste."
      icon={<Palette className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="lavender"
      onBack={onBack}
      loading={saving}
      error={errorMsg}
      success={successMsg}
    >
      <GlassCard className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Thème Pastel Glass
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
              Blanc perlé lumineux, Nuit lavande profonde ou suivi du système.
            </p>
          </div>
          <ThemeModeSelector value={mode} onChange={setMode} />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Taille du texte
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
              Ajuste immédiatement l’échelle typographique Manrope & Cormorant.
            </p>
          </div>
          <SettingsSegmented<TextScale>
            ariaLabel="Taille du texte"
            value={textScale}
            onChange={setTextScale}
            options={[
              { value: 'normal', label: 'Standard' },
              { value: 'large', label: 'Agrandie' },
              { value: 'xlarge', label: 'Confort +' },
            ]}
          />
        </div>

        <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
          <SettingsSwitch
            id="appearance-motion"
            label="Réduire les animations"
            description="Adoucit et raccourcit les transitions entre écrans et cartes."
            checked={reducedMotion}
            onChange={setReducedMotion}
          />
          <SettingsSwitch
            id="appearance-contrast"
            label="Contraste renforcé"
            description="Accentue les bordures vitrées et la densité de fond pour une lecture optimale."
            checked={highContrast}
            onChange={setHighContrast}
          />
        </div>

        <div className="flex justify-end pt-2">
          <GlassButton
            type="button"
            loading={saving}
            onClick={handleSave}
            icon={<CheckCircle2 className="h-4 w-4" />}
          >
            Synchroniser l’apparence
          </GlassButton>
        </div>
      </GlassCard>
    </SettingsSubScreen>
  );
}
