import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Shield, X } from 'lucide-react';
import type { MadovaPreferencesInput, MadovaTone } from '../../shared/validation';
import { CYCLEA_MOTION } from '../../design/tokens';
import { GlassButton } from '../ui/GlassButton';
import { GlassCard } from '../ui/GlassCard';
import { IconBadge } from '../ui/IconBadge';
import { SettingsSegmented } from '../settings/SettingsSegmented';
import { SettingsSwitch } from '../settings/SettingsSwitch';

interface MadovaContextDrawerProps {
  open: boolean;
  preferences: MadovaPreferencesInput;
  saving: boolean;
  onClose: () => void;
  onSavePreferences: (next: MadovaPreferencesInput) => Promise<void>;
}

export function MadovaContextDrawer({
  open,
  preferences,
  saving,
  onClose,
  onSavePreferences,
}: MadovaContextDrawerProps) {
  const [focusDraft, setFocusDraft] = useState(preferences.customFocus || '');

  useEffect(() => {
    if (open) {
      setFocusDraft(preferences.customFocus || '');
    }
  }, [open, preferences.customFocus]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Contexte et préférences Madova"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#20212B]/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={CYCLEA_MOTION.screenTransition}
            className="relative z-10 w-full max-w-md h-full p-3 sm:p-4 flex flex-col"
          >
            <GlassCard variant="frosted" className="h-full flex flex-col p-5 sm:p-6 overflow-hidden">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
                <div className="flex items-center gap-3 min-w-0">
                  <IconBadge size="sm" tone="rose">
                    <Shield className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <div className="min-w-0">
                    <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
                      Contexte & style
                    </h2>
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] truncate">
                      Autorisations vérifiées sur le serveur à chaque message
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Fermer le panneau contexte"
                  onClick={onClose}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8F7FC]/80 dark:bg-[#1B1E36] border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC] active:scale-95 transition-transform cursor-pointer"
                >
                  <X className="h-4.5 w-4.5 opacity-100" />
                </button>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto space-y-5 pr-0.5">
                <div className="rounded-2xl border border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/55 dark:bg-[#1B1E36]/60 px-4 divide-y divide-[#FFFFFF]/60 dark:divide-[#F8F7FC]/14">
                  <SettingsSwitch
                    id="drawer-share-cycle"
                    label="Repères du cycle"
                    description="Date des dernières règles, durée habituelle et objectif."
                    checked={preferences.shareCycleProfile}
                    disabled={saving}
                    onChange={(v) => onSavePreferences({ ...preferences, shareCycleProfile: v })}
                  />
                  <SettingsSwitch
                    id="drawer-share-logs"
                    label="Journal quotidien (14 jours)"
                    description="Flux, humeur, énergie, sommeil et douleurs enregistrés."
                    checked={preferences.shareDailyLogs}
                    disabled={saving}
                    onChange={(v) => onSavePreferences({ ...preferences, shareDailyLogs: v })}
                  />
                  <SettingsSwitch
                    id="drawer-share-notes"
                    label="Notes textuelles libres"
                    description="Inclut vos remarques personnelles écrites chaque jour."
                    checked={preferences.sharePersonalNotes}
                    disabled={saving}
                    onChange={(v) => onSavePreferences({ ...preferences, sharePersonalNotes: v })}
                  />
                  <SettingsSwitch
                    id="drawer-save-history"
                    label="Conserver l’historique"
                    description="Sauvegarde vos échanges pour les reprendre plus tard."
                    checked={preferences.saveHistory}
                    disabled={saving}
                    onChange={(v) => onSavePreferences({ ...preferences, saveHistory: v })}
                  />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                    Longueur des réponses
                  </p>
                  <SettingsSegmented<'concise' | 'balanced' | 'detailed'>
                    ariaLabel="Longueur des réponses"
                    value={preferences.responseStyle || 'balanced'}
                    disabled={saving}
                    onChange={(style) =>
                      onSavePreferences({ ...preferences, responseStyle: style })
                    }
                    options={[
                      { value: 'concise', label: 'Synthétique' },
                      { value: 'balanced', label: 'Équilibré' },
                      { value: 'detailed', label: 'Approfondi' },
                    ]}
                  />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                    Ton préféré
                  </p>
                  <SettingsSegmented<MadovaTone>
                    ariaLabel="Ton de Madova"
                    value={preferences.preferredTone || 'warm'}
                    disabled={saving}
                    onChange={(tone) =>
                      onSavePreferences({ ...preferences, preferredTone: tone })
                    }
                    options={[
                      { value: 'gentle', label: 'Doux' },
                      { value: 'warm', label: 'Bienveillant' },
                      { value: 'direct', label: 'Direct' },
                    ]}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="drawer-custom-focus"
                    className="block text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]"
                  >
                    Priorité d’accompagnement
                  </label>
                  <input
                    id="drawer-custom-focus"
                    type="text"
                    maxLength={140}
                    value={focusDraft}
                    onChange={(e) => setFocusDraft(e.target.value)}
                    placeholder="Ex. Comprendre mes variations d’énergie et de sommeil"
                    className="w-full min-h-[44px] rounded-2xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/75 dark:bg-[#111322]/55 px-3.5 text-xs text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]"
                  />
                  <GlassButton
                    type="button"
                    variant="secondary"
                    fullWidth
                    loading={saving}
                    onClick={() =>
                      onSavePreferences({ ...preferences, customFocus: focusDraft.trim() })
                    }
                    icon={<CheckCircle2 className="h-4 w-4 opacity-100" />}
                  >
                    Enregistrer la priorité
                  </GlassButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
