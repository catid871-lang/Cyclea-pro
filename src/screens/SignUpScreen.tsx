import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight, Check, Lock, Mail, User } from 'lucide-react';
import { registerSchema, type RegisterInput } from '../shared/validation';
import { ApiError } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { OnboardingShell } from '../components/ui/OnboardingShell';
import { PrivacySheet } from '../components/ui/PrivacySheet';

export function SignUpScreen() {
  const { draft, updateDraft, registerUser, goTo } = useOnboarding();
  const [serverError, setServerError] = useState<string>('');
  const [isEmailConflict, setIsEmailConflict] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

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
    setIsEmailConflict(false);
    updateDraft({ firstName: values.firstName, email: values.email });
    try {
      await registerUser(values);
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
        setIsEmailConflict(err.status === 409);
      } else {
        setServerError('Impossible de finaliser l’inscription pour le moment.');
      }
    }
  };

  return (
    <OnboardingShell stepIndex={3} totalSteps={5}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={CYCLEA_MOTION.screenTransition}
      >
        <GlassCard className="p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
            Étape 3 · Création de compte
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
            Créez votre espace privé
          </h1>
          <p className="mt-1.5 text-sm text-[#4C5066] dark:text-[#DCE2EC]">
            Vos données personnelles et vos préférences resteront protégées.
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

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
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
