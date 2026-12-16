import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronDown, FileText, HelpCircle, Send } from 'lucide-react';
import {
  supportTicketSchema,
  type SupportTicketInput,
} from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import type { SupportTicketRecord } from '../../../types/app';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { GlassInput } from '../../../components/ui/GlassInput';
import { PrivacySheet } from '../../../components/ui/PrivacySheet';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';

interface HelpSupportScreenProps {
  onBack: () => void;
}

const SUPPORT_CATEGORIES: { value: SupportTicketInput['category']; label: string }[] = [
  { value: 'cycle', label: 'Suivi du cycle' },
  { value: 'privacy', label: 'Confidentialité & données' },
  { value: 'account', label: 'Compte & connexion' },
  { value: 'bug', label: 'Signalement technique' },
];

const FAQ_ITEMS = [
  {
    q: 'Les estimations d’ovulation et de prochaines règles ont-elles une valeur médicale ?',
    a: 'Non. CYCLEA affiche uniquement des repères indicatifs calculés à partir de vos propres saisies et durées habituelles. Ils ne constituent ni un diagnostic médical, ni une méthode contraceptive.',
  },
  {
    q: 'Quelles données Madova consulte-t-elle lors de nos échanges ?',
    a: 'Uniquement les catégories que vous avez activées dans Paramètres → Madova (repères de cycle, journal des 14 derniers jours, notes libres). Le serveur applique strictement ces choix avant chaque requête.',
  },
  {
    q: 'Comment récupérer ou effacer toutes mes données ?',
    a: 'Dans Paramètres → Confidentialité, vous pouvez télécharger une archive JSON complète ou purger séparément votre journal, vos échanges Madova et votre progression. La suppression totale du compte est accessible dans Paramètres → Sécurité.',
  },
];

export function HelpSupportScreen({ onBack }: HelpSupportScreenProps) {
  const { authToken } = useOnboarding();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [tickets, setTickets] = useState<SupportTicketRecord[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const form = useForm<SupportTicketInput>({
    resolver: zodResolver(supportTicketSchema),
    defaultValues: { category: 'cycle', subject: '', message: '' },
  });

  useEffect(() => {
    if (!authToken) return;
    setLoadingTickets(true);
    cycleaApi
      .getSupportTickets(authToken)
      .then((res) => setTickets(res.tickets))
      .catch(() => undefined)
      .finally(() => setLoadingTickets(false));
  }, [authToken]);

  const onSubmit = async (values: SupportTicketInput) => {
    if (!authToken) return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.submitSupportTicket(authToken, values);
      setTickets((prev) => [res.ticket, ...prev]);
      form.reset({ category: 'cycle', subject: '', message: '' });
      setSuccessMsg(`Demande enregistrée sous la référence ${res.ticket.reference}.`);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible d’enregistrer votre message.'
      );
    }
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · Informations & support"
      title="Aide"
      subtitle="Consultez la FAQ, contactez l’assistance, signalez un dysfonctionnement et vérifiez nos engagements."
      icon={<HelpCircle className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="rose"
      onBack={onBack}
      loading={loadingTickets || form.formState.isSubmitting}
      error={errorMsg}
      success={successMsg}
    >
      <div className="space-y-6">
        {/* FAQ */}
        <GlassCard className="p-6 sm:p-8 space-y-3">
          <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            Questions fréquentes
          </h2>
          <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-3">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 opacity-100 text-[#3B6488] dark:text-[#B9DDF2] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Assistance & Signalement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8 space-y-4">
              <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Assistance & signalement
              </h2>
              <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                    Catégorie
                  </span>
                  <Controller
                    name="category"
                    control={form.control}
                    render={({ field }) => (
                      <div className="flex flex-wrap gap-2">
                        {SUPPORT_CATEGORIES.map((c) => (
                          <button
                            key={c.value}
                            type="button"
                            onClick={() => field.onChange(c.value)}
                            className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                              field.value === c.value
                                ? 'border-[#83B9E0] bg-[#EAF4FC] text-[#20212B]'
                                : 'border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8 text-[#20212B] dark:text-[#F8F7FC]'
                            }`}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    )}
                  />
                </div>

                <GlassInput
                  label="Objet"
                  placeholder="Ex. Question sur mes rappels ou signalement d’affichage"
                  error={form.formState.errors.subject?.message}
                  {...form.register('subject')}
                />

                <div className="space-y-1.5">
                  <label
                    htmlFor="help-message"
                    className="block text-[13px] font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                  >
                    Message détaillé
                  </label>
                  <textarea
                    id="help-message"
                    rows={4}
                    placeholder="Décrivez votre question ou le contexte du signalement…"
                    {...form.register('message')}
                    className="w-full rounded-2xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/72 dark:bg-[#111322]/48 p-3.5 text-sm text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75"
                  />
                  {form.formState.errors.message && (
                    <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                      {form.formState.errors.message.message}
                    </p>
                  )}
                </div>

                <GlassButton
                  type="submit"
                  loading={form.formState.isSubmitting}
                  icon={<Send className="h-4 w-4" />}
                >
                  Envoyer à l’assistance
                </GlassButton>
              </form>
            </GlassCard>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <GlassCard className="p-6 space-y-3">
              <h3 className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Demandes enregistrées ({tickets.length})
              </h3>
              {tickets.length === 0 ? (
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  Aucune demande enregistrée sur votre compte.
                </p>
              ) : (
                <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
                  {tickets.map((t) => (
                    <div key={t.id} className="py-3 space-y-1">
                      <div className="flex justify-between text-xs font-semibold tabular-nums text-[#3B6488] dark:text-[#B9DDF2]">
                        <span>{t.reference}</span>
                        <span>{new Date(t.createdAt).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                        {t.subject}
                      </p>
                      <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] line-clamp-2">
                        {t.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>

            <GlassCard className="p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4.5 w-4.5 opacity-100 text-[#20212B] dark:text-[#B9DDF2]" />
                <h3 className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Conditions & à propos de CYCLEA
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                CYCLEA est un compagnon personnel de suivi du cycle et du bien-être. L’application ne fournit aucun avis médical, diagnostic ni recommandation thérapeutique. En cas de symptôme inhabituel ou de douleur intense, consultez un professionnel de santé.
              </p>
              <GlassButton
                type="button"
                variant="secondary"
                onClick={() => setPrivacyOpen(true)}
                className="min-h-[40px] px-4 text-xs"
              >
                Lire la notice de confidentialité
              </GlassButton>
            </GlassCard>
          </div>
        </div>
      </div>

      <PrivacySheet open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </SettingsSubScreen>
  );
}
