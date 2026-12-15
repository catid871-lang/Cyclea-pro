import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight, Lock, Mail } from 'lucide-react';
import { loginSchema, type LoginInput } from '../shared/validation';
import { ApiError } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { OnboardingShell } from '../components/ui/OnboardingShell';

export function LoginScreen() {
  const { draft, updateDraft, loginUser, goTo } = useOnboarding();
  const [serverError, setServerError] = useState<string>('');

  const {
    register,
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

  const onSubmit = async (values: LoginInput) => {
    setServerError('');
    updateDraft({ email: values.email });
    try {
      await loginUser(values);
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('Connexion impossible pour le moment. Veuillez réessayer.');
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
            Connexion sécurisée
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
            Bon retour sur CYCLEA
          </h1>
          <p className="mt-1.5 text-sm text-[#4C5066] dark:text-[#DCE2EC]">
            Retrouvez votre profil et vos préférences enregistrées.
          </p>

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

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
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
