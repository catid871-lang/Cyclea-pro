import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, ArrowRight, CheckCircle2, KeyRound, Lock, Mail } from 'lucide-react';
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  type ForgotPasswordInput,
  type ResetPasswordInput,
} from '../shared/validation';
import { ApiError, cycleaApi } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { IconBadge } from '../components/ui/IconBadge';
import { OnboardingShell } from '../components/ui/OnboardingShell';

const recoverySessionSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, 'Le nouveau mot de passe doit contenir au moins 8 caractères.')
      .max(72)
      .regex(/[A-Z]/, 'Incluez au moins une lettre majuscule.')
      .regex(/[a-z]/, 'Incluez au moins une lettre minuscule.')
      .regex(/[0-9]/, 'Incluez au moins un chiffre.'),
    confirmNewPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmNewPassword, {
    path: ['confirmNewPassword'],
    message: 'Les mots de passe ne correspondent pas.',
  });

type RecoverySessionInput = z.infer<typeof recoverySessionSchema>;

export function ForgotPasswordScreen() {
  const { draft, passwordRecoveryActive, clearPasswordRecovery, goTo } = useOnboarding();
  const [phase, setPhase] = useState<'request' | 'reset' | 'session_update' | 'done'>(
    passwordRecoveryActive ? 'session_update' : 'request'
  );
  const [targetEmail, setTargetEmail] = useState(draft.email || '');
  const [infoMessage, setInfoMessage] = useState('');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (passwordRecoveryActive) {
      setPhase('session_update');
      setServerError('');
    }
  }, [passwordRecoveryActive]);

  const requestForm = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: draft.email || '' },
  });

  const resetForm = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: targetEmail,
      code: '',
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  const sessionUpdateForm = useForm<RecoverySessionInput>({
    resolver: zodResolver(recoverySessionSchema),
    defaultValues: {
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  const handleRequestSubmit = async (values: ForgotPasswordInput) => {
    setServerError('');
    try {
      const res = await cycleaApi.forgotPassword(values);
      setTargetEmail(values.email);
      resetForm.setValue('email', values.email);
      setInfoMessage(res.message);
      setPhase('reset');
    } catch (err) {
      setServerError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de traiter votre demande pour le moment.'
      );
    }
  };

  const handleResetSubmit = async (values: ResetPasswordInput) => {
    setServerError('');
    try {
      const res = await cycleaApi.resetPassword(values);
      setInfoMessage(res.message);
      setPhase('done');
    } catch (err) {
      setServerError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de réinitialiser votre mot de passe.'
      );
    }
  };

  const handleSessionUpdateSubmit = async (values: RecoverySessionInput) => {
    setServerError('');
    try {
      const res = await cycleaApi.updateRecoveryPassword(values.newPassword);
      clearPasswordRecovery();
      setInfoMessage(res.message);
      setPhase('done');
    } catch (err) {
      setServerError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de mettre à jour votre mot de passe.'
      );
    }
  };

  return (
    <OnboardingShell stepIndex={3} totalSteps={5}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={CYCLEA_MOTION.screenTransition}
      >
        <GlassCard variant="frosted" className="p-5 sm:p-8">
          <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
            Récupération du compte
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
            Réinitialiser votre mot de passe
          </h1>

          {serverError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-4 text-sm text-[#20212B] dark:text-[#F8F7FC]"
            >
              <AlertCircle
                className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                aria-hidden="true"
              />
              <p className="font-semibold">{serverError}</p>
            </div>
          )}

          {phase === 'request' && (
            <form
              onSubmit={requestForm.handleSubmit(handleRequestSubmit)}
              noValidate
              className="mt-5 space-y-4"
            >
              <p className="text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                Saisissez l’adresse e-mail de votre compte CYCLEA pour recevoir un lien sécurisé de réinitialisation.
              </p>

              <GlassInput
                label="Adresse e-mail"
                type="email"
                placeholder="camille@exemple.fr"
                autoComplete="email"
                leftIcon={<Mail className="h-4 w-4" />}
                error={requestForm.formState.errors.email?.message}
                {...requestForm.register('email')}
              />

              <GlassButton
                type="submit"
                fullWidth
                loading={requestForm.formState.isSubmitting}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Envoyer le lien de réinitialisation
              </GlassButton>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setPhase('reset')}
                  className="min-h-[44px] text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] hover:underline underline-offset-4 cursor-pointer"
                >
                  J’ai déjà un code
                </button>
                <button
                  type="button"
                  onClick={() => goTo('login')}
                  className="min-h-[44px] text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC] cursor-pointer"
                >
                  Retour à la connexion
                </button>
              </div>
            </form>
          )}

          {phase === 'reset' && (
            <form
              onSubmit={resetForm.handleSubmit(handleResetSubmit)}
              noValidate
              className="mt-5 space-y-4"
            >
              {infoMessage && (
                <GlassCard variant="inset" className="p-3.5 text-xs leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
                  <p className="font-semibold">{infoMessage}</p>
                  <p className="mt-1 text-[#4C5066] dark:text-[#DCE2EC]">
                    Cliquez directement sur le lien reçu par e-mail ou saisissez le code de vérification ci-dessous.
                  </p>
                </GlassCard>
              )}

              <GlassInput
                label="Adresse e-mail"
                type="email"
                autoComplete="email"
                leftIcon={<Mail className="h-4 w-4" />}
                error={resetForm.formState.errors.email?.message}
                {...resetForm.register('email')}
              />

              <GlassInput
                label="Code reçu par e-mail (6 chiffres)"
                placeholder="Ex. 482910"
                autoComplete="one-time-code"
                leftIcon={<KeyRound className="h-4 w-4" />}
                error={resetForm.formState.errors.code?.message}
                {...resetForm.register('code')}
              />

              <GlassInput
                label="Nouveau mot de passe"
                type="password"
                placeholder="8 caractères min., majuscule, minuscule, chiffre"
                autoComplete="new-password"
                leftIcon={<Lock className="h-4 w-4" />}
                error={resetForm.formState.errors.newPassword?.message}
                {...resetForm.register('newPassword')}
              />

              <GlassInput
                label="Confirmer le nouveau mot de passe"
                type="password"
                autoComplete="new-password"
                leftIcon={<Lock className="h-4 w-4" />}
                error={resetForm.formState.errors.confirmNewPassword?.message}
                {...resetForm.register('confirmNewPassword')}
              />

              <GlassButton
                type="submit"
                fullWidth
                loading={resetForm.formState.isSubmitting}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Mettre à jour le mot de passe
              </GlassButton>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setPhase('request')}
                  className="min-h-[44px] text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC] cursor-pointer"
                >
                  Renvoyer un lien
                </button>
                <button
                  type="button"
                  onClick={() => goTo('login')}
                  className="min-h-[44px] text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] cursor-pointer"
                >
                  Retour à la connexion
                </button>
              </div>
            </form>
          )}

          {phase === 'session_update' && (
            <form
              onSubmit={sessionUpdateForm.handleSubmit(handleSessionUpdateSubmit)}
              noValidate
              className="mt-5 space-y-4"
            >
              <GlassCard variant="inset" className="p-3.5 text-xs leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
                <p className="font-semibold">Lien de récupération vérifié</p>
                <p className="mt-1 text-[#4C5066] dark:text-[#DCE2EC]">
                  Choisissez votre nouveau mot de passe pour sécuriser votre compte CYCLEA.
                </p>
              </GlassCard>

              <GlassInput
                label="Nouveau mot de passe"
                type="password"
                placeholder="8 caractères min., majuscule, minuscule, chiffre"
                autoComplete="new-password"
                leftIcon={<Lock className="h-4 w-4" />}
                error={sessionUpdateForm.formState.errors.newPassword?.message}
                {...sessionUpdateForm.register('newPassword')}
              />

              <GlassInput
                label="Confirmer le nouveau mot de passe"
                type="password"
                autoComplete="new-password"
                leftIcon={<Lock className="h-4 w-4" />}
                error={sessionUpdateForm.formState.errors.confirmNewPassword?.message}
                {...sessionUpdateForm.register('confirmNewPassword')}
              />

              <GlassButton
                type="submit"
                fullWidth
                loading={sessionUpdateForm.formState.isSubmitting}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Enregistrer le nouveau mot de passe
              </GlassButton>
            </form>
          )}

          {phase === 'done' && (
            <div className="mt-6 space-y-5">
              <GlassCard variant="inset" className="flex items-start gap-3 p-4 text-sm text-[#20212B] dark:text-[#F8F7FC]">
                <IconBadge size="sm" tone="glacier">
                  <CheckCircle2 className="h-5 w-5 opacity-100" aria-hidden="true" />
                </IconBadge>
                <p className="font-medium pt-1">{infoMessage}</p>
              </GlassCard>

              <GlassButton
                fullWidth
                onClick={() => goTo('login')}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Accéder à mon espace
              </GlassButton>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </OnboardingShell>
  );
}
