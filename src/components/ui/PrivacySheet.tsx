import { AnimatePresence, motion } from 'motion/react';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { GlassButton } from './GlassButton';
import { IconBadge } from './IconBadge';
import { CYCLEA_MOTION } from '../../design/tokens';

interface PrivacySheetProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacySheet({ open, onClose }: PrivacySheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-sheet-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111322]/56 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={CYCLEA_MOTION.screenTransition}
            className="relative z-10 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[85vh]"
          >
            {/* Separated glass plate layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 cyclea-frost-card rounded-t-3xl sm:rounded-3xl"
            />

            {/* Content layer above glass */}
            <div className="relative z-10 p-6 sm:p-7 max-h-[85vh] overflow-y-auto">
              <div
                aria-hidden="true"
                className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#4C5066] dark:bg-[#DCE2EC] sm:hidden"
              />

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <IconBadge size="md" tone="glacier">
                    <ShieldCheck className="h-5 w-5 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <div>
                    <h2
                      id="privacy-sheet-title"
                      className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                    >
                      Protection de vos données de santé
                    </h2>
                    <p className="text-xs font-medium text-[#4C5066] dark:text-[#DCE2EC]">
                      Engagements CYCLEA · Transparence & contrôle
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer la notice de confidentialité"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] hover:bg-[#DCEAF7] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5 opacity-100" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
                <div className="relative rounded-2xl overflow-hidden p-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 cyclea-frost-inset rounded-2xl"
                  />
                  <div className="relative z-10">
                    <h3 className="font-secondary text-base font-semibold text-[#20212B] dark:text-[#F8F7FC] flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EFEAF9] border border-[#D9C9F0] text-[#20212B] shrink-0">
                        <Lock className="h-3.5 w-3.5 opacity-100" aria-hidden="true" />
                      </span>
                      <span>Données minimales & chiffrées</span>
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-[#4C5066] dark:text-[#DCE2EC]">
                      Vos identifiants sont protégés par hachage cryptographique salé côté serveur. Aucune donnée personnelle n’est vendue ni partagée à des tiers publicitaires.
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-[13.5px] text-[#4C5066] dark:text-[#DCE2EC]">
                  <p>
                    <strong className="text-[#20212B] dark:text-[#F8F7FC]">Informations facultatives :</strong>{' '}
                    Toutes les informations liées à votre cycle peuvent être reportées à plus tard ou modifiées à tout moment.
                  </p>
                  <p>
                    <strong className="text-[#20212B] dark:text-[#F8F7FC]">Aucune prédiction médicale automatisée :</strong>{' '}
                    CYCLEA est un outil personnel de journalisation et de repères. Il ne remplace jamais l’avis d’un professionnel de santé et ne génère pas de diagnostic médical.
                  </p>
                  <p>
                    <strong className="text-[#20212B] dark:text-[#F8F7FC]">Contrôle local :</strong>{' '}
                    Vous pouvez exporter vos données au format JSON ou supprimer votre brouillon local à tout moment.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <GlassButton fullWidth onClick={onClose}>
                  J’ai compris
                </GlassButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
