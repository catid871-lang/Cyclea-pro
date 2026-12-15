import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight, Calendar, Minus, Plus } from 'lucide-react';
import {
  cycleProfileSchema,
  type CycleProfileInput,
} from '../shared/validation';
import { ApiError } from '../services/api';
import { useOnboarding } from '../context/OnboardingContext';
import { CYCLEA_MOTION } from '../design/tokens';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassCard } from '../components/ui/GlassCard';
import { OnboardingShell } from '../components/ui/OnboardingShell';

const GOALS: { value: CycleProfileInput['goal']; label: string; desc: string }[] = [
  {
    value: 'track_periods',
    label: 'Suivre mes règles',
    desc: 'Consigner les dates de début et la durée réelle.',
  },
  {
    value: 'understand_cycle',
    label: 'Comprendre mon cycle',
    desc: 'Observer mes rythmes personnels mois après mois.',
  },
  {
    value: 'symptoms_wellbeing',
    label: 'Bien-être & symptômes',
    desc: 'Suivre fatigue, humeur, douleurs et énergie.',
  },
  {
    value: 'fertility_awareness',
    label: 'Observer ma fertilité',
    desc: 'Tenir un journal détaillé de mes observations.',
  },
  {
    value: 'later',
    label: 'Définir plus tard',
    desc: 'Je choisirai mon objectif directement dans l’application.',
  },
];

const REGULARITY_LABELS: { value: CycleProfileInput['regularity']; label: string }[] = [
  { value: 'regular', label: 'Régulier' },
  { value: 'irregular', label: 'Irrégulier' },
  { value: 'unknown', label: 'Je ne sais pas encore' },
];

export function PersonalizationScreen() {
  const { draft, user, saveCycleProfile } = useOnboarding();
  const [serverError, setServerError] = useState('');
  const [deferringAll, setDeferringAll] = useState(false);

  const initialProfile = user?.cycleProfile || draft.cycleProfile;

  const {
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CycleProfileInput>({
    resolver: zodResolver(cycleProfileSchema),
    defaultValues: {
      ...initialProfile,
      deferredAll: false,
    },
  });

  const deferLastPeriodDate = watch('deferLastPeriodDate');
  const deferCycleLength = watch('deferCycleLength');
  const deferPeriodLength = watch('deferPeriodLength');
  const cycleLengthDays = watch('cycleLengthDays') ?? 28;
  const periodLengthDays = watch('periodLengthDays') ?? 5;

  const todayIso = new Date().toISOString().split('T')[0];

  const onSubmit = async (values: CycleProfileInput) => {
    setServerError('');
    try {
      const normalized: CycleProfileInput = {
        ...values,
        lastPeriodDate: values.deferLastPeriodDate ? '' : values.lastPeriodDate,
        cycleLengthDays: values.deferCycleLength ? null : values.cycleLengthDays ?? 28,
        periodLengthDays: values.deferPeriodLength ? null : values.periodLengthDays ?? 5,
        deferredAll: false,
      };
      await saveCycleProfile(normalized);
    } catch (err) {
      setServerError(
        err instanceof ApiError
          ? err.message
          : 'Impossible d’enregistrer vos repères pour le moment.'
      );
    }
  };

  const handleDeferAll = async () => {
    setServerError('');
    setDeferringAll(true);
    try {
      await saveCycleProfile({
        goal: 'later',
        deferLastPeriodDate: true,
        lastPeriodDate: '',
        deferCycleLength: true,
        cycleLengthDays: null,
        deferPeriodLength: true,
        periodLengthDays: null,
        regularity: 'unknown',
        deferredAll: true,
      });
    } catch (err) {
      setServerError(
        err instanceof ApiError
          ? err.message
          : 'Impossible d’enregistrer le report de cette étape.'
      );
    } finally {
      setDeferringAll(false);
    }
  };

  return (
    <OnboardingShell stepIndex={4} totalSteps={5}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={CYCLEA_MOTION.screenTransition}
      >
        <GlassCard className="p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
            Étape 4 · Personnalisation facultative
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
            {user?.firstName
              ? `${user.firstName}, adaptez vos repères`
              : 'Adaptez vos repères de cycle'}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            Ces données servent uniquement à personnaliser votre journal. Vous pouvez en reporter tout ou partie.
          </p>

          {serverError && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-4 text-sm text-[#20212B] dark:text-[#F8F7FC]"
            >
              <AlertCircle
                className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                aria-hidden="true"
              />
              <p className="font-semibold">{serverError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-6">
            <div className="space-y-2.5">
              <h2 className="font-secondary text-base font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Objectif principal
              </h2>
              <Controller
                name="goal"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {GOALS.map((g) => {
                      const active = field.value === g.value;
                      return (
                        <button
                          key={g.value}
                          type="button"
                          onClick={() => field.onChange(g.value)}
                          aria-pressed={active}
                          className="relative overflow-hidden min-h-[56px] rounded-2xl p-3.5 text-left transition-transform active:scale-[0.99] cursor-pointer"
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 rounded-2xl border backdrop-blur-md ${
                              active
                                ? 'border-[#83B9E0] bg-gradient-to-br from-[#B9DDF2]/55 via-[#D9C9F0]/45 to-[#F2C6DE]/50 dark:from-[#83B9E0]/28 dark:via-[#D9C9F0]/22 dark:to-[#EBA8D1]/24 shadow-[0_10px_24px_-10px_rgba(131,185,224,0.45)]'
                                : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8'
                            }`}
                          />
                          <span className="relative z-10 block">
                            <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                              {g.label}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                              {g.desc}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              />
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="last-period-date"
                  className="font-secondary text-base font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                >
                  Début des dernières règles (facultatif)
                </label>
                <button
                  type="button"
                  onClick={() => setValue('deferLastPeriodDate', !deferLastPeriodDate)}
                  aria-pressed={deferLastPeriodDate}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    deferLastPeriodDate
                      ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B]'
                      : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/22 bg-[#F8F7FC]/70 dark:bg-[#F8F7FC]/12 text-[#20212B] dark:text-[#F8F7FC]'
                  }`}
                >
                  {deferLastPeriodDate ? 'Information reportée' : 'Reporter'}
                </button>
              </div>

              {!deferLastPeriodDate && (
                <Controller
                  name="lastPeriodDate"
                  control={control}
                  render={({ field }) => (
                    <div className="relative flex items-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#F8F7FC]/72 dark:bg-[#111322]/48 backdrop-blur-md border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24"
                      />
                      <Calendar
                        className="pointer-events-none relative z-10 ml-3.5 h-4 w-4 shrink-0 opacity-100 text-[#20212B] dark:text-[#B9DDF2]"
                        aria-hidden="true"
                      />
                      <input
                        id="last-period-date"
                        type="date"
                        max={todayIso}
                        value={field.value || ''}
                        onChange={(e) => field.onChange(e.target.value)}
                        className="relative z-10 w-full min-h-[48px] rounded-2xl bg-transparent pl-3 pr-4 text-[15px] text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75"
                      />
                    </div>
                  )}
                />
              )}
              {errors.lastPeriodDate && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-[12.5px] font-semibold text-[#6B3354] dark:text-[#F2C6DE]"
                >
                  <AlertCircle
                    className="h-4 w-4 shrink-0 mt-0.5 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]"
                    aria-hidden="true"
                  />
                  <span>{errors.lastPeriodDate.message}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
              <GlassCard variant="inset" className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                    Durée du cycle
                  </span>
                  <button
                    type="button"
                    onClick={() => setValue('deferCycleLength', !deferCycleLength)}
                    className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] hover:underline cursor-pointer"
                  >
                    {deferCycleLength ? 'Renseigner' : 'Variable / Plus tard'}
                  </button>
                </div>

                {deferCycleLength ? (
                  <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                    Non renseigné — configurable plus tard.
                  </p>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      aria-label="Diminuer la durée du cycle"
                      onClick={() =>
                        setValue('cycleLengthDays', Math.max(21, cycleLengthDays - 1))
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B9DDF2] bg-[#EAF4FC] text-[#20212B] hover:bg-[#DCEAF7] cursor-pointer"
                    >
                      <Minus className="h-4 w-4 opacity-100" />
                    </button>
                    <span className="font-secondary text-xl font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                      {cycleLengthDays} j
                    </span>
                    <button
                      type="button"
                      aria-label="Augmenter la durée du cycle"
                      onClick={() =>
                        setValue('cycleLengthDays', Math.min(45, cycleLengthDays + 1))
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B9DDF2] bg-[#EAF4FC] text-[#20212B] hover:bg-[#DCEAF7] cursor-pointer"
                    >
                      <Plus className="h-4 w-4 opacity-100" />
                    </button>
                  </div>
                )}
              </GlassCard>

              <GlassCard variant="inset" className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                    Durée des règles
                  </span>
                  <button
                    type="button"
                    onClick={() => setValue('deferPeriodLength', !deferPeriodLength)}
                    className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] hover:underline cursor-pointer"
                  >
                    {deferPeriodLength ? 'Renseigner' : 'Plus tard'}
                  </button>
                </div>

                {deferPeriodLength ? (
                  <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                    Non renseigné — configurable plus tard.
                  </p>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      aria-label="Diminuer la durée des règles"
                      onClick={() =>
                        setValue('periodLengthDays', Math.max(2, periodLengthDays - 1))
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F2C6DE] bg-[#FAECF4] text-[#20212B] hover:bg-[#F3DFEB] cursor-pointer"
                    >
                      <Minus className="h-4 w-4 opacity-100" />
                    </button>
                    <span className="font-secondary text-xl font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                      {periodLengthDays} j
                    </span>
                    <button
                      type="button"
                      aria-label="Augmenter la durée des règles"
                      onClick={() =>
                        setValue('periodLengthDays', Math.min(10, periodLengthDays + 1))
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F2C6DE] bg-[#FAECF4] text-[#20212B] hover:bg-[#F3DFEB] cursor-pointer"
                    >
                      <Plus className="h-4 w-4 opacity-100" />
                    </button>
                  </div>
                )}
              </GlassCard>
            </div>

            <div className="space-y-2">
              <span className="block font-secondary text-base font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Régularité habituelle
              </span>
              <Controller
                name="regularity"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {REGULARITY_LABELS.map((item) => {
                      const active = field.value === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => field.onChange(item.value)}
                          className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#83B9E0] bg-gradient-to-r from-[#B9DDF2] to-[#D9C9F0] text-[#20212B] shadow-sm'
                              : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/10 text-[#20212B] dark:text-[#F8F7FC]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              />
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
              Note médicale : CYCLEA enregistre vos repères personnels tels que vous les saisissez, sans produire de prédiction médicale automatisée.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <GlassButton
                type="button"
                variant="secondary"
                loading={deferringAll}
                onClick={handleDeferAll}
                className="sm:w-auto"
              >
                Compléter plus tard
              </GlassButton>
              <GlassButton
                type="submit"
                fullWidth
                loading={isSubmitting}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Enregistrer et continuer
              </GlassButton>
            </div>
          </form>
        </GlassCard>
      </motion.div>
    </OnboardingShell>
  );
}
