import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Fingerprint,
  HardDrive,
  Trash2,
} from 'lucide-react';
import { finalSetupSchema, type FinalSetupInput } from '../shared/validation';
import { ApiError } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { useTheme } from '../context/ThemeContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { IconBadge } from '../components/ui/IconBadge';
import { OnboardingShell } from '../components/ui/OnboardingShell';
import { PrivacySheet } from '../components/ui/PrivacySheet';
import { ThemeModeSelector } from '../components/ui/ThemeModeSelector';

function detectInitialNotificationPermission(): FinalSetupInput['notificationPermission'] {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export function FinalSetupScreen() {
  const { mode } = useTheme();
  const { draft, user, authToken, completeSetup, clearLocalDraft, goTo } = useOnboarding();
  const [serverError, setServerError] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [draftClearedMsg, setDraftClearedMsg] = useState('');

  const initialSetup = user?.finalSetup || draft.finalSetup;

  const {
    control,
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FinalSetupInput>({
    resolver: zodResolver(finalSetupSchema),
    defaultValues: {
      ...initialSetup,
      themeMode: mode,
      notificationPermission: detectInitialNotificationPermission(),
    },
  });

  const notificationsEnabled = watch('notificationsEnabled');
  const notificationPermission = watch('notificationPermission');
  const biometricAvailable = watch('biometricAvailable');
  const biometricLockEnabled = watch('biometricLockEnabled');
  const localDraftSyncEnabled = watch('localDraftSyncEnabled');

  useEffect(() => {
    setValue('themeMode', mode);
  }, [mode, setValue]);

  useEffect(() => {
    let active = true;
    async function checkPlatformAuthenticator() {
      if (
        typeof window !== 'undefined' &&
        window.PublicKeyCredential &&
        typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === 'function'
      ) {
        try {
          const available =
            await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
          if (active) {
            setValue('biometricAvailable', available);
          }
        } catch {
          if (active) setValue('biometricAvailable', false);
        }
      }
    }
    checkPlatformAuthenticator();
    return () => {
      active = false;
    };
  }, [setValue]);

  const handleRequestNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setValue('notificationPermission', 'unsupported');
      setValue('notificationsEnabled', false);
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      setValue('notificationPermission', permission);
      setValue('notificationsEnabled', permission === 'granted');
    } catch {
      setValue('notificationPermission', 'unsupported');
      setValue('notificationsEnabled', false);
    }
  };

  const onSubmit = async (values: FinalSetupInput) => {
    setServerError('');
    if (!authToken) {
      setServerError(
        'Créez ou connectez-vous à votre compte pour enregistrer définitivement votre configuration.'
      );
      return;
    }
    try {
      await completeSetup(values);
    } catch (err) {
      setServerError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de finaliser la configuration.'
      );
    }
  };

  const notificationStatusText: Record<FinalSetupInput['notificationPermission'], string> = {
    granted: 'Autorisation accordée par le navigateur',
    denied: 'Refusée dans les réglages du navigateur',
    default: 'Non encore demandée',
    unsupported: 'Notifications système non prises en charge sur cet appareil',
  };

  return (
    <OnboardingShell stepIndex={5} totalSteps={5}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={CYCLEA_MOTION.screenTransition}
      >
        <GlassCard className="p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
            Étape 5 · Configuration finale
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
            Préférences & autorisations
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            Choisissez votre confort visuel, vos autorisations système et le mode de conservation local.
          </p>

          {serverError && (
            <div
              role="alert"
              className="mt-4 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-4 text-sm text-[#20212B] dark:text-[#F8F7FC] space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                  aria-hidden="true"
                />
                <p className="font-semibold">{serverError}</p>
              </div>
              {!authToken && (
                <button
                  type="button"
                  onClick={() => goTo('signup')}
                  className="text-xs font-semibold underline underline-offset-4 text-[#3B6488] dark:text-[#B9DDF2] cursor-pointer"
                >
                  Aller à la création de compte →
                </button>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
            <GlassCard variant="inset" className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-secondary text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Mode d’affichage
                </h2>
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
                  Clair, Sombre ou Automatique selon votre appareil.
                </p>
              </div>
              <Controller
                name="themeMode"
                control={control}
                render={({ field }) => (
                  <ThemeModeSelector
                    value={field.value}
                    onChange={(next) => field.onChange(next)}
                  />
                )}
              />
            </GlassCard>

            <GlassCard variant="inset" className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <IconBadge size="sm" tone="rose">
                    <Bell className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <div>
                    <h2 className="font-secondary text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      Rappels discrets
                    </h2>
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
                      Statut réel : {notificationStatusText[notificationPermission]}
                    </p>
                  </div>
                </div>

                {notificationPermission === 'default' && (
                  <GlassButton
                    variant="secondary"
                    onClick={handleRequestNotifications}
                    className="min-h-[40px] px-3.5 text-xs"
                  >
                    Autoriser
                  </GlassButton>
                )}

                {notificationPermission === 'granted' && (
                  <label className="inline-flex items-center gap-2 min-h-[40px] cursor-pointer">
                    <input
                      type="checkbox"
                      className="h-5 w-5 rounded accent-[#83B9E0] cursor-pointer"
                      {...register('notificationsEnabled')}
                    />
                    <span className="text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      Actifs
                    </span>
                  </label>
                )}
              </div>

              {notificationsEnabled && notificationPermission === 'granted' && (
                <div className="pt-2 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 flex items-center justify-between gap-3">
                  <label
                    htmlFor="reminder-time"
                    className="text-xs font-medium text-[#4C5066] dark:text-[#DCE2EC]"
                  >
                    Heure souhaitée du rappel
                  </label>
                  <input
                    id="reminder-time"
                    type="time"
                    className="min-h-[40px] rounded-xl border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/75 dark:bg-[#111322]/45 px-3 text-sm tabular-nums text-[#20212B] dark:text-[#F8F7FC]"
                    {...register('reminderTime')}
                  />
                </div>
              )}
            </GlassCard>

            <GlassCard variant="inset" className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <IconBadge size="sm" tone="lavender">
                  <Fingerprint className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                </IconBadge>
                <div>
                  <h2 className="font-secondary text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                    Verrouillage appareil (WebAuthn)
                  </h2>
                  <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
                    {biometricAvailable
                      ? 'Authentificateur matériel détecté sur cet appareil.'
                      : 'Aucun capteur biométrique plateforme détecté dans ce navigateur.'}
                  </p>
                </div>
              </div>

              <input
                type="checkbox"
                aria-label="Activer le verrouillage biométrique si disponible"
                disabled={!biometricAvailable}
                checked={biometricAvailable ? biometricLockEnabled : false}
                onChange={(e) => setValue('biometricLockEnabled', e.target.checked)}
                className="h-5 w-5 shrink-0 rounded accent-[#83B9E0] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              />
            </GlassCard>

            <GlassCard variant="inset" className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <IconBadge size="sm" tone="glacier">
                    <HardDrive className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <div>
                    <h2 className="font-secondary text-[15px] font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      Sauvegarde locale du brouillon
                    </h2>
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
                      Conserve votre progression sans mot de passe sur cet appareil.
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  aria-label="Conserver le brouillon localement"
                  checked={localDraftSyncEnabled}
                  onChange={(e) => setValue('localDraftSyncEnabled', e.target.checked)}
                  className="h-5 w-5 shrink-0 rounded accent-[#83B9E0] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
                <span className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  {draftClearedMsg || 'Vous pouvez effacer le cache local à tout moment.'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    clearLocalDraft();
                    setDraftClearedMsg('Brouillon local effacé.');
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-xs font-semibold text-[#20212B] hover:bg-[#F3DFEB] transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5 opacity-100" aria-hidden="true" />
                  <span>Effacer</span>
                </button>
              </div>
            </GlassCard>

            <div>
              <GlassCard variant="inset">
                <label className="flex items-start gap-3 p-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-5 w-5 shrink-0 rounded accent-[#83B9E0] cursor-pointer"
                    {...register('healthDataConsentConfirmed')}
                  />
                  <span className="text-[13px] leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
                    Je confirme mes préférences de confidentialité et comprends que mes informations de cycle restent modifiables à tout moment.{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setPrivacyOpen(true);
                      }}
                      className="font-semibold text-[#3B6488] dark:text-[#B9DDF2] underline underline-offset-4 cursor-pointer"
                    >
                      Relire la notice
                    </button>
                  </span>
                </label>
              </GlassCard>
              {errors.healthDataConsentConfirmed && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-[12.5px] font-semibold text-[#6B3354] dark:text-[#F2C6DE]"
                >
                  <AlertCircle
                    className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                    aria-hidden="true"
                  />
                  <span>{errors.healthDataConsentConfirmed.message}</span>
                </p>
              )}
            </div>

            <GlassButton
              type="submit"
              fullWidth
              loading={isSubmitting}
              icon={<CheckCircle2 className="h-4 w-4" />}
            >
              Terminer la configuration
            </GlassButton>
          </form>
        </GlassCard>
      </motion.div>

      <PrivacySheet open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </OnboardingShell>
  );
}
