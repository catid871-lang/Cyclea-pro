import { useMemo, useState } from 'react';
import { CheckCircle2, Globe } from 'lucide-react';
import type {
  AppLanguage,
  DateFormatOption,
  LocaleSettingsInput,
  TimeFormatOption,
} from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import { useTheme } from '../../../context/ThemeContext';
import {
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_PRIVACY_CONSENTS,
} from '../../../types/onboarding';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { SettingsSegmented } from '../../../components/settings/SettingsSegmented';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';

interface LanguageRegionScreenProps {
  onBack: () => void;
}

export function LanguageRegionScreen({ onBack }: LanguageRegionScreenProps) {
  const { authToken, user, localeSettings, setLocaleSettings, syncUserSession } =
    useOnboarding();
  const { mode, textScale, reducedMotion, highContrast } = useTheme();

  const [state, setState] = useState<LocaleSettingsInput>(localeSettings);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const previewText = useMemo(() => {
    const sample = new Date(2026, 11, 15, 19, 30);
    const pad = (n: number) => String(n).padStart(2, '0');
    let dateStr = '';
    if (state.dateFormat === 'yyyy-mm-dd') {
      dateStr = `${sample.getFullYear()}-${pad(sample.getMonth() + 1)}-${pad(sample.getDate())}`;
    } else if (state.dateFormat === 'long') {
      dateStr = sample.toLocaleDateString(state.language === 'en' ? 'en-US' : 'fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } else {
      dateStr = `${pad(sample.getDate())}/${pad(sample.getMonth() + 1)}/${sample.getFullYear()}`;
    }

    const timeStr = sample.toLocaleTimeString(state.language === 'en' ? 'en-US' : 'fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: state.timeFormat === '12h',
    });

    return `${dateStr} · ${timeStr}`;
  }, [state]);

  const handleSave = async (nextState: LocaleSettingsInput = state) => {
    setState(nextState);
    setLocaleSettings(nextState);
    if (!authToken || !user) return;
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.updateAppPreferences(authToken, {
        language: nextState.language,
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
        appearanceSettings: { themeMode: mode, textScale, reducedMotion, highContrast },
        localeSettings: nextState,
        privacyConsents: user.privacyConsents || DEFAULT_PRIVACY_CONSENTS,
      });
      syncUserSession(res.user);
      setSuccessMsg('Langue et formats régionaux enregistrés.');
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError
          ? err.message
          : 'Impossible de synchroniser les paramètres régionaux.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · International"
      title="Langue et région"
      subtitle="Choisissez votre langue d’interface et vos formats préférés pour l’affichage des dates et des heures."
      icon={<Globe className="h-5 w-5 opacity-100" aria-hidden="true" />}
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
              Langue de l’application
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
              Français complet ; navigation, calendrier et réponses Madova adaptés en anglais lorsque sélectionné.
            </p>
          </div>
          <SettingsSegmented<AppLanguage>
            ariaLabel="Langue de l'interface"
            value={state.language}
            onChange={(lang) => handleSave({ ...state, language: lang })}
            options={[
              { value: 'fr', label: 'Français' },
              { value: 'en', label: 'English' },
            ]}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Format de date
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              Appliqué aux journaux et exportations de repères.
            </p>
          </div>
          <SettingsSegmented<DateFormatOption>
            ariaLabel="Format de date"
            value={state.dateFormat}
            onChange={(dateFormat) => handleSave({ ...state, dateFormat })}
            options={[
              { value: 'dd/mm/yyyy', label: '15/12/2026' },
              { value: 'yyyy-mm-dd', label: '2026-12-15' },
              { value: 'long', label: '15 déc. 2026' },
            ]}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Format d’heure
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              Cycle 24 heures ou 12 heures (AM/PM).
            </p>
          </div>
          <SettingsSegmented<TimeFormatOption>
            ariaLabel="Format d'heure"
            value={state.timeFormat}
            onChange={(timeFormat) => handleSave({ ...state, timeFormat })}
            options={[
              { value: '24h', label: '24 heures' },
              { value: '12h', label: '12 heures' },
            ]}
          />
        </div>

        <GlassCard variant="inset" className="p-4 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
            Aperçu en direct
          </span>
          <span className="text-sm font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
            {previewText}
          </span>
        </GlassCard>

        {state.language === 'en' && (
          <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
            Note : certaines fiches pédagogiques détaillées de l’onglet Leçon et certains intitulés de formulaires restent rédigés en français en attente d’une traduction éditoriale complète.
          </p>
        )}

        <div className="flex justify-end">
          <GlassButton
            type="button"
            loading={saving}
            onClick={() => handleSave(state)}
            icon={<CheckCircle2 className="h-4 w-4" />}
          >
            Enregistrer les préférences régionales
          </GlassButton>
        </div>
      </GlassCard>
    </SettingsSubScreen>
  );
}
