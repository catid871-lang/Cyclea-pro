import { useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarHeart, CheckCircle2, Minus, Plus } from 'lucide-react';
import {
  cycleProfileSchema,
  type CycleProfileInput,
} from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import {
  DEFAULT_CYCLE_PROFILE,
  DEFAULT_CYCLE_TRACKING_PREFERENCES,
} from '../../../types/onboarding';
import { addDaysIso, formatReadableDate, toIsoDate } from '../../../utils/cycleMath';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';
import { SettingsSwitch } from '../../../components/settings/SettingsSwitch';

interface CycleSettingsScreenProps {
  onBack: () => void;
}

const GOALS: { value: CycleProfileInput['goal']; label: string }[] = [
  { value: 'track_periods', label: 'Suivre mes règles' },
  { value: 'understand_cycle', label: 'Comprendre mon cycle' },
  { value: 'symptoms_wellbeing', label: 'Bien-être & symptômes' },
  { value: 'fertility_awareness', label: 'Observer ma fertilité' },
  { value: 'later', label: 'Définir plus tard' },
];

const REGULARITIES: { value: CycleProfileInput['regularity']; label: string }[] = [
  { value: 'regular', label: 'Régulier' },
  { value: 'irregular', label: 'Irrégulier' },
  { value: 'unknown', label: 'Non précisé' },
];

export function CycleSettingsScreen({ onBack }: CycleSettingsScreenProps) {
  const { authToken, user, language, syncUserSession } = useOnboarding();
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const initialCycle: CycleProfileInput = {
    ...(user?.cycleProfile || DEFAULT_CYCLE_PROFILE),
    trackingPreferences: {
      ...DEFAULT_CYCLE_TRACKING_PREFERENCES,
      ...(user?.cycleProfile?.trackingPreferences || {}),
    },
  };

  const form = useForm<CycleProfileInput>({
    resolver: zodResolver(cycleProfileSchema),
    defaultValues: initialCycle,
  });

  const lastPeriodDate = form.watch('lastPeriodDate');
  const deferLastPeriodDate = form.watch('deferLastPeriodDate');
  const cycleLengthDays = form.watch('cycleLengthDays') ?? 28;
  const deferCycleLength = form.watch('deferCycleLength');
  const periodLengthDays = form.watch('periodLengthDays') ?? 5;
  const deferPeriodLength = form.watch('deferPeriodLength');
  const trackingPrefs = form.watch('trackingPreferences') || DEFAULT_CYCLE_TRACKING_PREFERENCES;

  const todayIso = toIsoDate(new Date());

  // Transparent indicative ovulation & fertile window computed strictly from entered dates
  const indicativePreview = useMemo(() => {
    if (deferLastPeriodDate || !lastPeriodDate || deferCycleLength || !cycleLengthDays) {
      return null;
    }
    const ovOffset = Math.max(10, cycleLengthDays - 14) - 1;
    const ovulationIso = addDaysIso(lastPeriodDate, ovOffset);
    const fertileStartIso = addDaysIso(ovulationIso, -4);
    const fertileEndIso = addDaysIso(ovulationIso, 1);
    return {
      ovulationIso,
      fertileStartIso,
      fertileEndIso,
    };
  }, [cycleLengthDays, deferCycleLength, deferLastPeriodDate, lastPeriodDate]);

  const onSubmit = async (values: CycleProfileInput) => {
    if (!authToken) return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const payload: CycleProfileInput = {
        ...values,
        lastPeriodDate: values.deferLastPeriodDate ? '' : values.lastPeriodDate,
        cycleLengthDays: values.deferCycleLength ? null : values.cycleLengthDays ?? 28,
        periodLengthDays: values.deferPeriodLength ? null : values.periodLengthDays ?? 5,
        deferredAll: false,
        trackingPreferences: values.trackingPreferences || DEFAULT_CYCLE_TRACKING_PREFERENCES,
      };
      const res = await cycleaApi.saveCycleProfile(authToken, payload);
      syncUserSession(res.user);
      setSuccessMsg('Vos repères de cycle et préférences de suivi sont enregistrés.');
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible d’enregistrer vos repères.'
      );
    }
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · Physiologie & repères"
      title="Mon cycle"
      subtitle="Ajustez vos durées habituelles, dernières règles, régularité et l’affichage indicatif de l’ovulation."
      icon={<CalendarHeart className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="rose"
      onBack={onBack}
      loading={form.formState.isSubmitting}
      error={errorMsg}
      success={successMsg}
    >
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <GlassCard className="p-6 sm:p-8 space-y-6">
          {/* Objectif */}
          <div className="space-y-2.5">
            <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Objectif principal de suivi
            </span>
            <Controller
              name="goal"
              control={form.control}
              render={({ field }) => (
                <div className="flex flex-wrap gap-2">
                  {GOALS.map((g) => {
                    const active = field.value === g.value;
                    return (
                      <button
                        key={g.value}
                        type="button"
                        onClick={() => field.onChange(g.value)}
                        className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                          active
                            ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B] shadow-sm'
                            : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                        }`}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>
              )}
            />
          </div>

          {/* Dernières règles & Régularité */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="cycle-last-period"
                  className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                >
                  Début des dernières règles
                </label>
                <button
                  type="button"
                  onClick={() => form.setValue('deferLastPeriodDate', !deferLastPeriodDate)}
                  className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] hover:underline cursor-pointer"
                >
                  {deferLastPeriodDate ? 'Renseigner une date' : 'Ne pas préciser'}
                </button>
              </div>
              {!deferLastPeriodDate ? (
                <input
                  id="cycle-last-period"
                  type="date"
                  max={todayIso}
                  {...form.register('lastPeriodDate')}
                  className="w-full min-h-[48px] rounded-2xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/75 dark:bg-[#111322]/50 px-3.5 text-sm text-[#20212B] dark:text-[#F8F7FC]"
                />
              ) : (
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  Date masquée : vous pourrez la saisir à tout moment ou depuis votre journal quotidien.
                </p>
              )}
              {form.formState.errors.lastPeriodDate && (
                <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                  {form.formState.errors.lastPeriodDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Régularité habituelle
              </span>
              <Controller
                name="regularity"
                control={form.control}
                render={({ field }) => (
                  <div className="grid grid-cols-3 gap-2">
                    {REGULARITIES.map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => field.onChange(r.value)}
                        className={`min-h-[48px] rounded-xl text-xs font-semibold border cursor-pointer ${
                          field.value === r.value
                            ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B]'
                            : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                )}
              />
            </div>
          </div>

          {/* Durées Cycle & Règles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
            <GlassCard variant="inset" className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Durée habituelle du cycle
                </span>
                <button
                  type="button"
                  onClick={() => form.setValue('deferCycleLength', !deferCycleLength)}
                  className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] cursor-pointer"
                >
                  {deferCycleLength ? 'Préciser' : 'Variable'}
                </button>
              </div>
              {!deferCycleLength ? (
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      form.setValue('cycleLengthDays', Math.max(21, cycleLengthDays - 1))
                    }
                    aria-label="Diminuer la durée du cycle"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] cursor-pointer"
                  >
                    <Minus className="h-4 w-4 opacity-100" />
                  </button>
                  <span className="font-secondary text-xl font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                    {cycleLengthDays} jours
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      form.setValue('cycleLengthDays', Math.min(45, cycleLengthDays + 1))
                    }
                    aria-label="Augmenter la durée du cycle"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] cursor-pointer"
                  >
                    <Plus className="h-4 w-4 opacity-100" />
                  </button>
                </div>
              ) : (
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  Cycle déclaré variable : aucune moyenne figée n’est imposée.
                </p>
              )}
            </GlassCard>

            <GlassCard variant="inset" className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Durée des menstruations
                </span>
                <button
                  type="button"
                  onClick={() => form.setValue('deferPeriodLength', !deferPeriodLength)}
                  className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] cursor-pointer"
                >
                  {deferPeriodLength ? 'Préciser' : 'Masquer'}
                </button>
              </div>
              {!deferPeriodLength ? (
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      form.setValue('periodLengthDays', Math.max(2, periodLengthDays - 1))
                    }
                    aria-label="Diminuer la durée des règles"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] cursor-pointer"
                  >
                    <Minus className="h-4 w-4 opacity-100" />
                  </button>
                  <span className="font-secondary text-xl font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
                    {periodLengthDays} jours
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      form.setValue('periodLengthDays', Math.min(10, periodLengthDays + 1))
                    }
                    aria-label="Augmenter la durée des règles"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] cursor-pointer"
                  >
                    <Plus className="h-4 w-4 opacity-100" />
                  </button>
                </div>
              ) : (
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  Durée masquée pour cette configuration.
                </p>
              )}
            </GlassCard>
          </div>
        </GlassCard>

        {/* Ovulation, fenêtre fertile & préférences de suivi */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <div>
            <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Ovulation, fenêtre fertile & préférences de suivi
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
              Les repères d’ovulation et de fenêtre fertile sont uniquement indicatifs d’après vos dates renseignées et ne constituent en aucun cas une méthode contraceptive.
            </p>
          </div>

          {indicativePreview ? (
            <GlassCard variant="inset" className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[#4C5066] dark:text-[#DCE2EC]">
                  Ovulation indicative (cycle de {cycleLengthDays} j)
                </span>
                <p className="mt-1 font-semibold text-[#20212B] dark:text-[#F8F7FC] capitalize">
                  {formatReadableDate(indicativePreview.ovulationIso, language)}
                </p>
              </div>
              <div>
                <span className="text-[#4C5066] dark:text-[#DCE2EC]">
                  Fenêtre fertile indicative
                </span>
                <p className="mt-1 font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Du {formatReadableDate(indicativePreview.fertileStartIso, language)} au{' '}
                  {formatReadableDate(indicativePreview.fertileEndIso, language)}
                </p>
              </div>
            </GlassCard>
          ) : (
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              Renseignez la date de vos dernières règles et la durée habituelle de votre cycle ci-dessus pour calculer vos repères indicatifs.
            </p>
          )}

          <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
            <SettingsSwitch
              id="toggle-ovulation"
              label="Afficher le repère d’ovulation"
              description="Met en évidence la phase ovulatoire indicative dans l’anneau de Ce mois."
              checked={trackingPrefs.showOvulationWindow}
              onChange={(val) =>
                form.setValue('trackingPreferences', {
                  ...trackingPrefs,
                  showOvulationWindow: val,
                })
              }
            />
            <SettingsSwitch
              id="toggle-fertile"
              label="Afficher la fenêtre fertile indicative"
              description="Affiche les jours estimés autour du milieu de cycle à titre informatif."
              checked={trackingPrefs.showFertileWindow}
              onChange={(val) =>
                form.setValue('trackingPreferences', {
                  ...trackingPrefs,
                  showFertileWindow: val,
                })
              }
            />
            <SettingsSwitch
              id="toggle-cycle-days"
              label="Afficher le numéro de jour du cycle"
              description="Indique J1, J2… sur votre tableau de bord mensuel."
              checked={trackingPrefs.showCycleDayNumbers}
              onChange={(val) =>
                form.setValue('trackingPreferences', {
                  ...trackingPrefs,
                  showCycleDayNumbers: val,
                })
              }
            />
            <SettingsSwitch
              id="toggle-flow-highlight"
              label="Mettre en relief les jours de flux"
              description="Affiche une pastille rose dédiée aux jours de règles enregistrés."
              checked={trackingPrefs.highlightFlowDays}
              onChange={(val) =>
                form.setValue('trackingPreferences', {
                  ...trackingPrefs,
                  highlightFlowDays: val,
                })
              }
            />
          </div>

          <div className="pt-2 flex justify-end">
            <GlassButton
              type="submit"
              loading={form.formState.isSubmitting}
              icon={<CheckCircle2 className="h-4 w-4" />}
            >
              Enregistrer mes réglages de cycle
            </GlassButton>
          </div>
        </GlassCard>
      </form>
    </SettingsSubScreen>
  );
}
