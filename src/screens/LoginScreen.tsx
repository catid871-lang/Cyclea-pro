import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight, CheckCircle2, Lock, Mail, ShieldCheck } from 'lucide-react';
import { loginSchema, type LoginInput } from '../shared/validation';
import { ApiError } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { GoogleAuthButton } from '../components/ui/GoogleAuthButton';
import { IconBadge } from '../components/ui/IconBadge';
import { OnboardingShell } from '../components/ui/OnboardingShell';

export function LoginScreen() {
  const {
    draft,
    authError,
    clearAuthError,
    updateDraft,
    loginUser,
    loginWithGoogle,
    resendConfirmationEmail,
    goTo,
  } = useOnboarding();

  const [serverError, setServerError] = useState<string>('');
  const [needsEmailConfirm, setNeedsEmailConfirm] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (authError) {
      setServerError(authError);
    }
  }, [authError]);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: {
      email: draft.email || '',
      password: '',
    },
  });

  const emailValue = watch('email');

  const onSubmit = async (values: LoginInput) => {
    setServerError('');
    setNeedsEmailConfirm(false);
    setResendMessage('');
    clearAuthError();
    updateDraft({ email: values.email });
    try {
      await loginUser(values);
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
        if (err.code === 'email_not_confirmed') {
          setNeedsEmailConfirm(true);
        }
      } else {
        setServerError('Connexion impossible pour le moment. Veuillez réessayer.');
      }
    }
  };

  const handleGoogleLogin = async () => {
    setServerError('');
    setResendMessage('');
    clearAuthError();
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setGoogleLoading(false);
      setServerError(
        err instanceof Error
          ? err.message
          : 'Impossible de lancer la connexion Google pour le moment.'
      );
    }
  };

  const handleResendConfirm = async () => {
    if (!emailValue || resending) return;
    setResending(true);
    setResendMessage('');
    try {
      await resendConfirmationEmail(emailValue);
      setResendMessage('Lien de confirmation renvoyé. Consultez votre boîte mail.');
    } catch (err) {
      setServerError(
        err instanceof ApiError ? err.message : 'Renvoi impossible pour le moment.'
      );
    } finally {
      setResending(false);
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
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                Connexion sécurisée
              </p>
              <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
                Bon retour sur CYCLEA
              </h1>
            </div>
            <IconBadge size="sm" tone="glacier" className="hidden sm:flex shrink-0">
              <ShieldCheck className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
            </IconBadge>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            Retrouvez votre suivi menstruel, vos journaux et Madova en toute confidentialité.
          </p>

          {serverError && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-4 text-sm text-[#20212B] dark:text-[#F8F7FC] space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                  aria-hidden="true"
                />
                <p className="font-semibold">{serverError}</p>
              </div>
              {needsEmailConfirm && emailValue && (
                <button
                  type="button"
                  disabled={resending}
                  onClick={handleResendConfirm}
                  className="text-xs font-semibold underline underline-offset-4 text-[#3B6488] dark:text-[#B9DDF2] cursor-pointer disabled:opacity-50"
                >
                  {resending ? 'Envoi en cours…' : 'Renvoyer l’e-mail de confirmation →'}
                </button>
              )}
            </div>
          )}

          {resendMessage && (
            <GlassCard variant="inset" className="mt-4 flex items-center gap-2.5 p-3.5 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              <CheckCircle2 className="h-4 w-4 shrink-0 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]" />
              <span>{resendMessage}</span>
            </GlassCard>
          )}

          <div className="mt-6 space-y-4">
            <GoogleAuthButton
              onClick={handleGoogleLogin}
              loading={googleLoading}
              disabled={isSubmitting}
              label="Continuer avec Google"
            />

            <div className="relative flex items-center py-1">
              <div className="flex-1 border-t border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18" />
              <span className="px-3 text-xs font-medium text-[#4C5066] dark:text-[#DCE2EC]">
                ou avec votre e-mail
              </span>
              <div className="flex-1 border-t border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18" />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 space-y-4">
            <GlassInput
              label="Adresse e-mail"
              type="email"
              placeholder="camille@exemple.fr"
              autoComplete="email"
              leftIcon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              {...register('email', {
                onBlur: (e) => updateDraft({ email: e.target.value.trim() }),
              })}
            />

            <GlassInput
              label="Mot de passe"
              type="password"
              placeholder="Votre mot de passe"
              autoComplete="current-password"
              leftIcon={<Lock className="h-4 w-4" />}
              error={errors.password?.message}
              {...register('password')}
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => goTo('forgot_password')}
                className="min-h-[40px] px-2 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] hover:underline underline-offset-4 cursor-pointer"
              >
                Mot de passe oublié ?
              </button>
            </div>

            <GlassButton
              type="submit"
              fullWidth
              loading={isSubmitting}
              disabled={googleLoading}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Se connecter
            </GlassButton>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => goTo('signup')}
                className="min-h-[44px] px-3 text-sm font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC] transition-colors cursor-pointer"
              >
                Pas encore de compte ? Créer un compte
              </button>
            </div>
          </form>
        </GlassCard>
      </motion.div>
    </OnboardingShell>
  );
}
