import { useState } from 'react';
import { Bell, CheckCircle2, Clock } from 'lucide-react';
import type { NotificationsSettingsInput } from '../../../shared/validation';
import { CYCLEA_STORAGE_KEYS } from '../../../design/tokens';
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
import { SettingsSwitch } from '../../../components/settings/SettingsSwitch';

interface NotificationsSettingsScreenProps {
  onBack: () => void;
}

function getBrowserPermission(): NotificationsSettingsInput['notificationPermission'] {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export function NotificationsSettingsScreen({ onBack }: NotificationsSettingsScreenProps) {
  const { authToken, user, localeSettings, syncUserSession } = useOnboarding();
  const { mode, textScale, reducedMotion, highContrast } = useTheme();

  const initial: NotificationsSettingsInput = {
    ...DEFAULT_NOTIFICATION_SETTINGS,
    ...(user?.notificationSettings || {}),
    notificationPermission:
      getBrowserPermission() !== 'default'
        ? getBrowserPermission()
        : user?.notificationSettings?.notificationPermission || 'default',
  };

  const [state, setState] = useState<NotificationsSettingsInput>(initial);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const requestPermission = async () => {
    setErrorMsg('');
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setState((p) => ({
        ...p,
        notificationPermission: 'unsupported',
        notificationsEnabled: false,
      }));
      setErrorMsg('Les notifications navigateur ne sont pas prises en charge sur cet appareil.');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setState((p) => ({
        ...p,
        notificationPermission: perm,
        notificationsEnabled: perm === 'granted',
      }));
      if (perm === 'denied') {
        setErrorMsg(
          'Autorisation refusée dans le navigateur. Vous pouvez la réactiver depuis les réglages du site.'
        );
      }
    } catch {
      setState((p) => ({ ...p, notificationPermission: 'unsupported' }));
    }
  };

  const handleSave = async () => {
    if (!authToken || !user) return;
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      try {
        localStorage.setItem(CYCLEA_STORAGE_KEYS.notifications, JSON.stringify(state));
      } catch {
        // Ignore
      }
      const res = await cycleaApi.updateAppPreferences(authToken, {
        language: localeSettings.language,
        themeMode: mode,
        notificationsEnabled: state.notificationsEnabled,
        notificationPermission: state.notificationPermission,
        reminderTime: state.reminderTime,
        biometricLockEnabled: user.finalSetup?.biometricLockEnabled ?? false,
        localDraftSyncEnabled:
          user.privacyConsents?.localDraftSyncEnabled ??
          user.finalSetup?.localDraftSyncEnabled ??
          true,
        notificationSettings: state,
        appearanceSettings: { themeMode: mode, textScale, reducedMotion, highContrast },
        localeSettings,
        privacyConsents: user.privacyConsents || DEFAULT_PRIVACY_CONSENTS,
      });
      syncUserSession(res.user);
      setSuccessMsg('Vos préférences de rappels et d’horaires sont enregistrées.');
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError
          ? err.message
          : 'Impossible d’enregistrer vos préférences de notifications.'
      );
    } finally {
      setSaving(false);
    }
  };

  const permLabel =
    state.notificationPermission === 'granted'
      ? 'Autorisées par ce navigateur'
      : state.notificationPermission === 'denied'
      ? 'Bloquées dans ce navigateur'
      : state.notificationPermission === 'unsupported'
      ? 'Non disponibles dans cet environnement'
      : 'Autorisation non encore demandée';

  return (
    <SettingsSubScreen
      kicker="Paramètres · Alertes & rythme"
      title="Notifications"
      subtitle="Configurez vos rappels menstruels, suivi quotidien, Madova, Leçon, horaires et autorisations."
      icon={<Bell className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="sky-solid"
      onBack={onBack}
      loading={saving}
      error={errorMsg}
      success={successMsg}
    >
      <GlassCard className="p-6 sm:p-8 space-y-5">
        <GlassCard variant="inset" className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Autorisation système du navigateur
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">{permLabel}</p>
          </div>

          {state.notificationPermission === 'default' && (
            <GlassButton
              type="button"
              variant="secondary"
              onClick={requestPermission}
              className="min-h-[42px] px-4 text-xs"
            >
              Autoriser les notifications
            </GlassButton>
          )}
        </GlassCard>

        <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
          <SettingsSwitch
            id="notif-master"
            label="Activer les rappels programmés"
            description="Active ou suspend l’ensemble des rappels associés à votre compte."
            checked={state.notificationsEnabled}
            onChange={(val) => setState((p) => ({ ...p, notificationsEnabled: val }))}
          />

          <SettingsSwitch
            id="notif-period"
            label="Rappels menstruels"
            description="Préparez votre prochain cycle selon la fenêtre indicative enregistrée."
            checked={state.periodReminder}
            disabled={!state.notificationsEnabled}
            onChange={(val) => setState((p) => ({ ...p, periodReminder: val }))}
          />

          {state.notificationsEnabled && state.periodReminder && (
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Anticipation du rappel menstruel
                </p>
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  Nombre de jours avant la date indicative.
                </p>
              </div>
              <SettingsSegmented
                ariaLabel="Jours avant les règles"
                value={String(state.periodReminderDaysBefore)}
                onChange={(val) =>
                  setState((p) => ({ ...p, periodReminderDaysBefore: Number(val) }))
                }
                options={[
                  { value: '1', label: '1 jour' },
                  { value: '2', label: '2 jours' },
                  { value: '3', label: '3 jours' },
                  { value: '5', label: '5 jours' },
                ]}
              />
            </div>
          )}

          <SettingsSwitch
            id="notif-daily"
            label="Rappel de suivi quotidien"
            description="Invitation douce à consigner humeur, sommeil, flux et confort dans Ce mois."
            checked={state.dailyTrackingReminder}
            disabled={!state.notificationsEnabled}
            onChange={(val) => setState((p) => ({ ...p, dailyTrackingReminder: val }))}
          />

          <SettingsSwitch
            id="notif-madova"
            label="Rappels Madova"
            description="Propositions ponctuelles pour faire le point sur vos observations."
            checked={state.madovaReminder}
            disabled={!state.notificationsEnabled}
            onChange={(val) => setState((p) => ({ ...p, madovaReminder: val }))}
          />

          <SettingsSwitch
            id="notif-lesson"
            label="Rappels Leçon"
            description="Vous rappelle de reprendre une lecture ou un module vidéo commencé."
            checked={state.lessonReminder}
            disabled={!state.notificationsEnabled}
            onChange={(val) => setState((p) => ({ ...p, lessonReminder: val }))}
          />
        </div>

        <GlassCard variant="inset" className="p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Clock className="h-4.5 w-4.5 opacity-100 text-[#20212B] dark:text-[#B9DDF2]" />
            <div>
              <label
                htmlFor="notif-time"
                className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]"
              >
                Horaire privilégié des rappels
              </label>
              <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                Heure enregistrée sur votre profil
              </span>
            </div>
          </div>

          <input
            id="notif-time"
            type="time"
            value={state.reminderTime}
            onChange={(e) => setState((p) => ({ ...p, reminderTime: e.target.value }))}
            className="min-h-[42px] rounded-xl border border-[#FFFFFF]/85 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/80 dark:bg-[#111322]/55 px-3 text-sm font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]"
          />
        </GlassCard>

        <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
          Remarque : dans cette version Web, les préférences et horaires sont synchronisés avec votre compte, tandis que la planification en arrière-plan dépend des autorisations du navigateur.
        </p>

        <div className="flex justify-end">
          <GlassButton
            type="button"
            loading={saving}
            onClick={handleSave}
            icon={<CheckCircle2 className="h-4 w-4" />}
          >
            Enregistrer mes notifications
          </GlassButton>
        </div>
      </GlassCard>
    </SettingsSubScreen>
  );
}
