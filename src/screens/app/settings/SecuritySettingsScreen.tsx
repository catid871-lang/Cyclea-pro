import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Fingerprint,
  KeyRound,
  LogOut,
  ShieldAlert,
  Smartphone,
  Trash2,
} from 'lucide-react';
import {
  changePasswordSchema,
  deleteAccountSchema,
  type ChangePasswordInput,
  type DeleteAccountInput,
} from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import { useTheme } from '../../../context/ThemeContext';
import {
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_PRIVACY_CONSENTS,
  type AccountSessionRecord,
} from '../../../types/onboarding';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { GlassInput } from '../../../components/ui/GlassInput';
import { SettingsConfirmDialog } from '../../../components/settings/SettingsConfirmDialog';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';
import { SettingsSwitch } from '../../../components/settings/SettingsSwitch';

interface SecuritySettingsScreenProps {
  onBack: () => void;
}

export function SecuritySettingsScreen({ onBack }: SecuritySettingsScreenProps) {
  const {
    authToken,
    user,
    localeSettings,
    syncUserSession,
    logoutUser,
    resetAllLocalSession,
  } = useOnboarding();
  const { mode, textScale, reducedMotion, highContrast } = useTheme();

  const [sessions, setSessions] = useState<AccountSessionRecord[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [bioAvailable, setBioAvailable] = useState(false);
  const [bioChecked, setBioChecked] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(
    Boolean(user?.finalSetup?.biometricLockEnabled)
  );
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [confirmRevokeOthers, setConfirmRevokeOthers] = useState(false);
  const [showDeleteForm, setShowDeleteForm] = useState(false);

  const pwForm = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmNewPassword: '' },
  });

  const deleteForm = useForm<DeleteAccountInput>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { password: '', confirmText: '' },
  });

  const loadSessions = useCallback(async () => {
    if (!authToken) return;
    setLoadingSessions(true);
    try {
      const res = await cycleaApi.getAccountSessions(authToken);
      setSessions(res.sessions);
    } catch {
      // Ignore load error
    } finally {
      setLoadingSessions(false);
    }
  }, [authToken]);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  useEffect(() => {
    let active = true;
    async function detectBiometrics() {
      if (
        typeof window === 'undefined' ||
        !window.PublicKeyCredential ||
        typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !==
          'function'
      ) {
        if (active) {
          setBioAvailable(false);
          setBioChecked(true);
        }
        return;
      }
      try {
        const available =
          await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        if (active) {
          setBioAvailable(available);
          setBioChecked(true);
        }
      } catch {
        if (active) {
          setBioAvailable(false);
          setBioChecked(true);
        }
      }
    }
    detectBiometrics();
    return () => {
      active = false;
    };
  }, []);

  const handleChangePassword = async (values: ChangePasswordInput) => {
    if (!authToken || !user) return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.changePassword(authToken, values);
      syncUserSession(user, res.token);
      pwForm.reset();
      setSuccessMsg(res.message);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible de modifier le mot de passe.'
      );
    }
  };

  const handleToggleBiometrics = async (next: boolean) => {
    if (!authToken || !user || !bioAvailable) return;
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
        biometricLockEnabled: next,
        localDraftSyncEnabled:
          user.privacyConsents?.localDraftSyncEnabled ??
          user.finalSetup?.localDraftSyncEnabled ??
          true,
        notificationSettings: user.notificationSettings || DEFAULT_NOTIFICATION_SETTINGS,
        appearanceSettings: { themeMode: mode, textScale, reducedMotion, highContrast },
        localeSettings,
        privacyConsents: user.privacyConsents || DEFAULT_PRIVACY_CONSENTS,
      });
      setBiometricEnabled(next);
      syncUserSession(res.user);
      setSuccessMsg(
        next
          ? 'Préférence de verrouillage biométrique activée sur votre profil.'
          : 'Verrouillage biométrique désactivé.'
      );
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible de modifier le verrouillage.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleRevokeOtherSessions = async () => {
    if (!authToken || !user) return;
    setBusy(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.revokeOtherSessions(authToken);
      syncUserSession(user, res.token);
      setSessions(res.sessions);
      setConfirmRevokeOthers(false);
      setSuccessMsg(res.message);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible de révoquer les autres sessions.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteAccount = async (values: DeleteAccountInput) => {
    if (!authToken) return;
    setErrorMsg('');
    try {
      await cycleaApi.deleteAccount(authToken, values);
      resetAllLocalSession();
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Suppression du compte refusée.');
    }
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · Protection du compte"
      title="Sécurité"
      subtitle="Modifiez votre mot de passe, gérez l’accès biométrique disponible, contrôlez vos sessions et supprimez votre compte si besoin."
      icon={<KeyRound className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="glacier"
      onBack={onBack}
      loading={loadingSessions || busy || pwForm.formState.isSubmitting}
      error={errorMsg}
      success={successMsg}
    >
      <div className="space-y-6">
        {/* Mot de passe */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            Mot de passe
          </h2>
          <form
            onSubmit={pwForm.handleSubmit(handleChangePassword)}
            noValidate
            className="space-y-3.5 max-w-xl"
          >
            <GlassInput
              label="Mot de passe actuel"
              type="password"
              error={pwForm.formState.errors.currentPassword?.message}
              {...pwForm.register('currentPassword')}
            />
            <GlassInput
              label="Nouveau mot de passe"
              type="password"
              error={pwForm.formState.errors.newPassword?.message}
              {...pwForm.register('newPassword')}
            />
            <GlassInput
              label="Confirmer le nouveau mot de passe"
              type="password"
              error={pwForm.formState.errors.confirmNewPassword?.message}
              {...pwForm.register('confirmNewPassword')}
            />
            <GlassButton type="submit" loading={pwForm.formState.isSubmitting}>
              Mettre à jour le mot de passe
            </GlassButton>
          </form>
        </GlassCard>

        {/* Biométrie (réelle selon disponibilité WebAuthn) */}
        <GlassCard className="p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-3">
            <Fingerprint className="h-5 w-5 opacity-100 text-[#20212B] dark:text-[#B9DDF2]" />
            <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Biométrie de l’appareil
            </h2>
          </div>

          <SettingsSwitch
            id="security-biometric"
            label="Verrouillage biométrique"
            description={
              !bioChecked
                ? 'Vérification des capacités biométriques de cet appareil…'
                : bioAvailable
                ? 'Authenticateur matériel détecté sur ce navigateur : activez la demande de verrouillage biométrique.'
                : 'Capteur biométrique natif non disponible dans cet environnement navigateur ; votre mot de passe reste requis à chaque nouvelle session.'
            }
            checked={bioAvailable && biometricEnabled}
            disabled={!bioAvailable || busy}
            onChange={handleToggleBiometrics}
          />
        </GlassCard>

        {/* Sessions actives & Déconnexion */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Sessions actives
              </h2>
              <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                Votre session Supabase Auth est restaurée automatiquement de façon chiffrée entre vos visites.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {sessions.length > 1 && (
                <GlassButton
                  type="button"
                  variant="secondary"
                  onClick={() => setConfirmRevokeOthers(true)}
                  className="min-h-[40px] px-3.5 text-xs"
                >
                  Déconnecter les autres appareils
                </GlassButton>
              )}
              <GlassButton
                type="button"
                variant="ghost"
                onClick={logoutUser}
                icon={<LogOut className="h-4 w-4" />}
                className="min-h-[40px] px-3.5 text-xs"
              >
                Se déconnecter
              </GlassButton>
            </div>
          </div>

          {sessions.length === 0 ? (
            <p className="text-sm text-[#4C5066] dark:text-[#DCE2EC]">
              Session active en cours sur cet appareil.
            </p>
          ) : (
            <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
              {sessions.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Smartphone className="h-4.5 w-4.5 shrink-0 opacity-100 text-[#20212B] dark:text-[#B9DDF2]" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
                        {s.deviceLabel}
                        {s.isCurrent ? ' · Appareil actuel' : ''}
                      </p>
                      <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] tabular-nums">
                        Ouverte le {new Date(s.createdAt).toLocaleString('fr-FR')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Suppression du compte sécurisée côté serveur */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 opacity-100 text-[#6B3354] dark:text-[#F2C6DE]" />
            <h2 className="font-secondary text-xl font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
              Suppression définitive du compte
            </h2>
          </div>
          <p className="text-sm text-[#4C5066] dark:text-[#DCE2EC]">
            Supprime vos données personnelles (cycle, journaux, préférences, historiques et demandes) protégées par RLS après vérification du mot de passe, puis ferme votre session.
          </p>

          {!showDeleteForm ? (
            <GlassButton
              type="button"
              variant="secondary"
              onClick={() => setShowDeleteForm(true)}
              icon={<Trash2 className="h-4 w-4" />}
            >
              Supprimer mon compte…
            </GlassButton>
          ) : (
            <form
              onSubmit={deleteForm.handleSubmit(handleDeleteAccount)}
              noValidate
              className="space-y-3.5 max-w-md pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14"
            >
              <GlassInput
                label="Mot de passe actuel"
                type="password"
                error={deleteForm.formState.errors.password?.message}
                {...deleteForm.register('password')}
              />
              <GlassInput
                label="Tapez SUPPRIMER pour confirmer"
                placeholder="SUPPRIMER"
                error={deleteForm.formState.errors.confirmText?.message}
                {...deleteForm.register('confirmText')}
              />
              <div className="flex gap-3">
                <GlassButton
                  type="button"
                  variant="secondary"
                  onClick={() => setShowDeleteForm(false)}
                >
                  Annuler
                </GlassButton>
                <GlassButton
                  type="submit"
                  loading={deleteForm.formState.isSubmitting}
                  icon={<Trash2 className="h-4 w-4" />}
                >
                  Confirmer la suppression
                </GlassButton>
              </div>
            </form>
          )}
        </GlassCard>
      </div>

      <SettingsConfirmDialog
        open={confirmRevokeOthers}
        title="Déconnecter les autres sessions"
        message="Tous les autres navigateurs ou appareils devront saisir à nouveau leur mot de passe. Votre session actuelle restera ouverte."
        confirmLabel="Déconnecter"
        loading={busy}
        onCancel={() => setConfirmRevokeOthers(false)}
        onConfirm={handleRevokeOtherSessions}
      />
    </SettingsSubScreen>
  );
}
