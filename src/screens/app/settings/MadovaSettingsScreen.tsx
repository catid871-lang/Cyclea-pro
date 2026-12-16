import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';
import type { MadovaPreferencesInput, MadovaTone } from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import { getIntlLocale } from '../../../utils/cycleMath';
import { DEFAULT_MADOVA_PREFERENCES } from '../../../types/onboarding';
import type { MadovaThread } from '../../../types/app';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { MadovaEmblem } from '../../../components/ui/MadovaEmblem';
import { SettingsConfirmDialog } from '../../../components/settings/SettingsConfirmDialog';
import { SettingsSegmented } from '../../../components/settings/SettingsSegmented';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';
import { SettingsSwitch } from '../../../components/settings/SettingsSwitch';

interface MadovaSettingsScreenProps {
  onBack: () => void;
}

export function MadovaSettingsScreen({ onBack }: MadovaSettingsScreenProps) {
  const { authToken, user, language, syncUserSession } = useOnboarding();
  const [prefs, setPrefs] = useState<MadovaPreferencesInput>({
    ...DEFAULT_MADOVA_PREFERENCES,
    ...(user?.madovaPreferences || {}),
  });
  const [threads, setThreads] = useState<MadovaThread[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const loadState = useCallback(async () => {
    if (!authToken) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await cycleaApi.getMadovaState(authToken);
      setPrefs({ ...DEFAULT_MADOVA_PREFERENCES, ...res.preferences });
      setThreads(res.threads);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible de charger les réglages Madova.'
      );
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    loadState();
  }, [loadState]);

  const handleSavePrefs = async (nextPrefs: MadovaPreferencesInput) => {
    if (!authToken) return;
    setPrefs(nextPrefs);
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.saveMadovaPreferences(authToken, nextPrefs);
      setPrefs({ ...DEFAULT_MADOVA_PREFERENCES, ...res.preferences });
      if (user) {
        syncUserSession({ ...user, madovaPreferences: res.preferences });
      }
      setSuccessMsg('Autorisations et personnalisation Madova appliquées côté serveur.');
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible d’enregistrer les préférences Madova.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteThread = async (threadId: string) => {
    if (!authToken) return;
    setErrorMsg('');
    try {
      await cycleaApi.deleteMadovaThread(authToken, threadId);
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      setSuccessMsg('Conversation supprimée.');
    } catch {
      setErrorMsg('Impossible de supprimer cette conversation.');
    }
  };

  const handlePurgeHistory = async () => {
    if (!authToken) return;
    setSaving(true);
    setErrorMsg('');
    try {
      await cycleaApi.clearMadovaHistory(authToken);
      setThreads([]);
      setConfirmClearAll(false);
      setSuccessMsg('Tout l’historique des échanges Madova a été effacé.');
    } catch {
      setErrorMsg('Impossible de purger l’historique Madova.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · Accompagnement personnel"
      title="Madova"
      subtitle="Contrôlez l’accès à vos données, personnalisez le style de réponse et gérez votre mémoire conversationnelle."
      icon={<MadovaEmblem size={24} />}
      tone="lavender"
      onBack={onBack}
      loading={loading || saving}
      error={errorMsg}
      success={successMsg}
    >
      <div className="space-y-6">
        {/* Data Access */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <div>
            <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Accès aux données autorisées
            </h2>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] mt-0.5">
              Chaque autorisation est vérifiée sur le serveur avant chaque requête adressée à Madova.
            </p>
          </div>

          <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
            <SettingsSwitch
              id="madova-cycle-profile"
              label="Repères généraux du cycle"
              description="Autorise la lecture de votre objectif, dernière date de règles et durée habituelle."
              checked={prefs.shareCycleProfile}
              disabled={saving}
              onChange={(val) => handleSavePrefs({ ...prefs, shareCycleProfile: val })}
            />
            <SettingsSwitch
              id="madova-daily-logs"
              label="Journal quotidien (14 derniers jours)"
              description="Partage vos niveaux réels de flux, humeur, énergie, sommeil et douleur."
              checked={prefs.shareDailyLogs}
              disabled={saving}
              onChange={(val) => handleSavePrefs({ ...prefs, shareDailyLogs: val })}
            />
            <SettingsSwitch
              id="madova-personal-notes"
              label="Notes textuelles libres"
              description="Inclut vos remarques rédigées à la main dans chaque fiche journalière."
              checked={prefs.sharePersonalNotes}
              disabled={saving}
              onChange={(val) => handleSavePrefs({ ...prefs, sharePersonalNotes: val })}
            />
          </div>
        </GlassCard>

        {/* Personalization */}
        <GlassCard className="p-6 sm:p-8 space-y-5">
          <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            Personnalisation des réponses
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Longueur & niveau de détail
              </p>
              <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                Oriente directement les instructions système de Madova.
              </p>
            </div>
            <SettingsSegmented<'concise' | 'balanced' | 'detailed'>
              ariaLabel="Style de réponse Madova"
              value={prefs.responseStyle || 'balanced'}
              disabled={saving}
              onChange={(style) => handleSavePrefs({ ...prefs, responseStyle: style })}
              options={[
                { value: 'concise', label: 'Synthétique' },
                { value: 'balanced', label: 'Équilibré' },
                { value: 'detailed', label: 'Approfondi' },
              ]}
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
            <div>
              <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Ton de l’échange
              </p>
              <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                Adapte la posture relationnelle de Madova.
              </p>
            </div>
            <SettingsSegmented<MadovaTone>
              ariaLabel="Ton préféré de Madova"
              value={prefs.preferredTone || 'warm'}
              disabled={saving}
              onChange={(tone) => handleSavePrefs({ ...prefs, preferredTone: tone })}
              options={[
                { value: 'gentle', label: 'Doux' },
                { value: 'warm', label: 'Bienveillant' },
                { value: 'direct', label: 'Direct' },
              ]}
            />
          </div>

          <div className="space-y-2 pt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
            <div className="flex items-center justify-between">
              <label
                htmlFor="madova-focus"
                className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]"
              >
                Priorité d’accompagnement (facultative)
              </label>
              <span className="text-[11px] tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                {(prefs.customFocus || '').length} / 140
              </span>
            </div>
            <input
              id="madova-focus"
              type="text"
              maxLength={140}
              placeholder="Ex. Comprendre mes variations d’énergie et de sommeil en fin de cycle"
              value={prefs.customFocus || ''}
              onChange={(e) => setPrefs((p) => ({ ...p, customFocus: e.target.value }))}
              className="w-full min-h-[46px] rounded-2xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/72 dark:bg-[#111322]/48 px-3.5 text-sm text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75"
            />
            <div className="flex justify-end">
              <GlassButton
                type="button"
                variant="secondary"
                loading={saving}
                onClick={() => handleSavePrefs(prefs)}
                icon={<CheckCircle2 className="h-4 w-4" />}
                className="min-h-[42px] px-4 text-xs"
              >
                Enregistrer la personnalisation
              </GlassButton>
            </div>
          </div>
        </GlassCard>

        {/* Memory & Conversation Deletion */}
        <GlassCard className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                Mémoire & historique ({threads.length})
              </h2>
              <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                Conservez ou supprimez vos fils de discussion enregistrés sur votre compte.
              </p>
            </div>
            {threads.length > 0 && (
              <GlassButton
                type="button"
                variant="secondary"
                onClick={() => setConfirmClearAll(true)}
                icon={<Trash2 className="h-4 w-4" />}
                className="min-h-[42px] px-4 text-xs"
              >
                Supprimer tout l’historique
              </GlassButton>
            )}
          </div>

          <div className="border-y border-[#FFFFFF]/60 dark:border-[#F8F7FC]/14 divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
            <SettingsSwitch
              id="madova-save-history"
              label="Conserver mes conversations Madova"
              description="Si désactivé, vos prochains échanges resteront éphémères et ne seront plus stockés."
              checked={prefs.saveHistory}
              disabled={saving}
              onChange={(val) => handleSavePrefs({ ...prefs, saveHistory: val })}
            />
            <SettingsSwitch
              id="madova-memory-enabled"
              label="Mémoire individuelle personnalisée"
              description="Autorise Madova à retenir vos préférences de communication sans enregistrer de diagnostic."
              checked={prefs.memoryEnabled ?? true}
              disabled={saving}
              onChange={(val) => handleSavePrefs({ ...prefs, memoryEnabled: val })}
            />
          </div>

          {threads.length === 0 ? (
            <p className="text-sm text-[#4C5066] dark:text-[#DCE2EC]">
              Aucune conversation Madova conservée sur le serveur.
            </p>
          ) : (
            <div className="divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
              {threads.map((t) => (
                <div key={t.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
                      {t.title}
                    </p>
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] tabular-nums">
                      {t.messages.length} message{t.messages.length > 1 ? 's' : ''} ·{' '}
                      {new Date(t.updatedAt).toLocaleDateString(
                        getIntlLocale(language)
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Supprimer ${t.title}`}
                    onClick={() => handleDeleteThread(t.id)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4 opacity-100" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      <SettingsConfirmDialog
        open={confirmClearAll}
        title="Supprimer l’historique Madova"
        message="Toutes vos conversations Madova enregistrées seront définitivement effacées. Votre journal quotidien et votre profil seront conservés."
        confirmLabel="Tout supprimer"
        loading={saving}
        onCancel={() => setConfirmClearAll(false)}
        onConfirm={handlePurgeHistory}
      />
    </SettingsSubScreen>
  );
}
