import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  User,
} from 'lucide-react';
import { registerSchema, type RegisterInput } from '../shared/validation';
import { ApiError } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { GoogleAuthButton } from '../components/ui/GoogleAuthButton';
import { IconBadge } from '../components/ui/IconBadge';
import { OnboardingShell } from '../components/ui/OnboardingShell';
import { PrivacySheet } from '../components/ui/PrivacySheet';

export function SignUpScreen() {
  const {
    draft,
    authError,
    clearAuthError,
    updateDraft,
    registerUser,
    resendConfirmationEmail,
    loginWithGoogle,
    goTo,
  } = useOnboarding();

  const [serverError, setServerError] = useState<string>('');
  const [isEmailConflict, setIsEmailConflict] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [resendFeedback, setResendFeedback] = useState('');

  useEffect(() => {
    if (authError) {
      setServerError(authError);
    }
  }, [authError]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: draft.firstName || '',
      email: draft.email || '',
      password: '',
      confirmPassword: '',
      acceptedPrivacy: false,
    },
  });

  const passwordValue = watch('password') || '';
  const passwordChecks = [
    { label: '8 caractères min.', ok: passwordValue.length >= 8 },
    { label: '1 majuscule', ok: /[A-Z]/.test(passwordValue) },
    { label: '1 minuscule', ok: /[a-z]/.test(passwordValue) },
    { label: '1 chiffre', ok: /[0-9]/.test(passwordValue) },
  ];

  const onSubmit = async (values: RegisterInput) => {
    setServerError('');
    clearAuthError();
    setIsEmailConflict(false);
    updateDraft({ firstName: values.firstName, email: values.email });
    try {
      const outcome = await registerUser(values);
      if (outcome.requiresEmailConfirmation) {
        setConfirmationEmail(outcome.email);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
        setIsEmailConflict(err.status === 409);
      } else {
        setServerError('Impossible de finaliser l’inscription pour le moment.');
      }
    }
  };

  const handleGoogleContinue = async () => {
    setServerError('');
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

  const handleResend = async () => {
    if (!confirmationEmail || resending) return;
    setResending(true);
    setResendFeedback('');
    setServerError('');
    try {
      await resendConfirmationEmail(confirmationEmail);
      setResendFeedback('Un nouvel e-mail de confirmation vient d’être envoyé.');
    } catch (err) {
      setServerError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de renvoyer l’e-mail pour le moment.'
      );
    } finally {
      setResending(false);
    }
  };

  if (confirmationEmail) {
    return (
      <OnboardingShell stepIndex={3} totalSteps={5}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={CYCLEA_MOTION.screenTransition}
        >
          <GlassCard variant="frosted" className="p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3.5">
              <IconBadge size="md" tone="glacier">
                <Mail className="h-5 w-5 opacity-100" aria-hidden="true" />
              </IconBadge>
              <div>
                <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                  Confirmation requise
                </p>
                <h1 className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
                  Vérifiez votre boîte mail
                </h1>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
              Un lien de confirmation vient d’être envoyé à{' '}
              <span className="font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                {confirmationEmail}
              </span>
              . Ouvrez ce lien pour activer votre espace privé CYCLEA.
            </p>

            {serverError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-4 text-sm text-[#20212B] dark:text-[#F8F7FC]"
              >
                <AlertCircle
                  className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                  aria-hidden="true"
                />
                <p className="font-semibold">{serverError}</p>
              </div>
            )}

            {resendFeedback && (
              <GlassCard variant="inset" className="flex items-center gap-2.5 p-3.5 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                <CheckCircle2 className="h-4 w-4 shrink-0 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]" />
                <span>{resendFeedback}</span>
              </GlassCard>
            )}

            <div className="space-y-3 pt-1">
              <GlassButton
                fullWidth
                onClick={() => goTo('login')}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                J’ai confirmé · Me connecter
              </GlassButton>

              <GlassButton
                fullWidth
                variant="secondary"
                loading={resending}
                onClick={handleResend}
                icon={<RefreshCw className="h-4 w-4" />}
              >
                Renvoyer l’e-mail de confirmation
              </GlassButton>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setConfirmationEmail(null)}
                  className="min-h-[44px] px-3 text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC] cursor-pointer"
                >
                  Modifier l’adresse e-mail
                </button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </OnboardingShell>
    );
  }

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
                Étape 3 · Création de compte
              </p>
              <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
                Créez votre espace privé
              </h1>
            </div>
            <IconBadge size="sm" tone="lavender" className="hidden sm:flex shrink-0">
              <ShieldCheck className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
            </IconBadge>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            Un accès chiffré et strictement personnel pour protéger vos données de cycle.
          </p>

          {serverError && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-4 text-sm text-[#20212B] dark:text-[#F8F7FC]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="font-semibold">{serverError}</p>
                  {isEmailConflict && (
                    <button
                      type="button"
                      onClick={() => goTo('login')}
                      className="text-xs font-semibold underline underline-offset-4 text-[#3B6488] dark:text-[#B9DDF2] cursor-pointer"
                    >
                      Se connecter avec cette adresse e-mail →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 space-y-4">
            <GoogleAuthButton
              onClick={handleGoogleContinue}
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
              label="Prénom"
              placeholder="Ex. Camille"
              autoComplete="given-name"
              leftIcon={<User className="h-4 w-4" />}
              error={errors.firstName?.message}
              {...register('firstName', {
                onBlur: (e) => updateDraft({ firstName: e.target.value.trim() }),
              })}
            />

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

            <div className="space-y-2">
              <GlassInput
                label="Mot de passe"
                type="password"
                placeholder="Créez un mot de passe robuste"
                autoComplete="new-password"
                leftIcon={<Lock className="h-4 w-4" />}
                error={errors.password?.message}
                {...register('password')}
              />

              <div className="grid grid-cols-2 gap-1.5 pt-0.5" aria-live="polite">
                {passwordChecks.map((rule) => (
                  <div
                    key={rule.label}
                    className={`flex items-center gap-1.5 text-xs ${
                      rule.ok
                        ? 'text-[#20212B] dark:text-[#F8F7FC] font-semibold'
                        : 'text-[#4C5066] dark:text-[#DCE2EC]'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        rule.ok
                          ? 'bg-[#EAF4FC] border border-[#83B9E0]'
                          : 'bg-[#F8F7FC] dark:bg-[#1B1E36] border border-[#DCE2EC] dark:border-[#4C5066]'
                      }`}
                    >
                      <Check
                        className={`h-2.5 w-2.5 opacity-100 ${
                          rule.ok
                            ? 'text-[#20212B]'
                            : 'text-[#8C92A8] dark:text-[#9CA3B8]'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                    <span>{rule.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <GlassInput
              label="Confirmer le mot de passe"
              type="password"
              placeholder="Répétez votre mot de passe"
              autoComplete="new-password"
              leftIcon={<Lock className="h-4 w-4" />}
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <div className="pt-1">
              <GlassCard variant="inset">
                <label className="flex items-start gap-3 p-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-5 w-5 shrink-0 rounded accent-[#83B9E0] cursor-pointer"
                    {...register('acceptedPrivacy')}
                  />
                  <span className="text-[13px] leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
                    J’accepte le traitement sécurisé de mes données de santé selon la{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setPrivacyOpen(true);
                      }}
                      className="font-semibold text-[#3B6488] dark:text-[#B9DDF2] underline underline-offset-4 hover:opacity-80 cursor-pointer"
                    >
                      politique de confidentialité CYCLEA
                    </button>
                    .
                  </span>
                </label>
              </GlassCard>
              {errors.acceptedPrivacy && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-[12.5px] font-semibold text-[#6B3354] dark:text-[#F2C6DE]"
                >
                  <AlertCircle
                    className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                    aria-hidden="true"
                  />
                  <span>{errors.acceptedPrivacy.message}</span>
                </p>
              )}
            </div>

            <div className="pt-2 space-y-3">
              <GlassButton
                type="submit"
                fullWidth
                loading={isSubmitting}
                disabled={googleLoading}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Créer mon compte
              </GlassButton>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => goTo('login')}
                  className="min-h-[44px] px-3 text-sm font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:text-[#20212B] dark:hover:text-[#F8F7FC] transition-colors cursor-pointer"
                >
                  Vous avez déjà un compte ? Se connecter
                </button>
              </div>
            </div>
          </form>
        </GlassCard>
      </motion.div>

      <PrivacySheet open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </OnboardingShell>
  );
}
