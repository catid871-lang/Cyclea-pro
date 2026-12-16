import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Edit3, Plus, Sparkles, Trash2, X } from 'lucide-react';
import type {
  MadovaMemoryCategory,
  MadovaMemoryCreateInput,
  MadovaMemoryUpdateInput,
} from '../../shared/validation';
import type { MadovaMemoryItem } from '../../types/app';
import { CYCLEA_MOTION } from '../../design/tokens';
import { GlassButton } from '../ui/GlassButton';
import { GlassCard } from '../ui/GlassCard';
import { IconBadge } from '../ui/IconBadge';
import { SettingsConfirmDialog } from '../settings/SettingsConfirmDialog';
import { SettingsSwitch } from '../settings/SettingsSwitch';

interface MadovaMemoryDrawerProps {
  open: boolean;
  memories: MadovaMemoryItem[];
  memoryEnabled: boolean;
  onClose: () => void;
  onToggleMemoryEnabled: (enabled: boolean) => Promise<void>;
  onCreateMemory: (input: MadovaMemoryCreateInput) => Promise<void>;
  onUpdateMemory: (id: string, input: MadovaMemoryUpdateInput) => Promise<void>;
  onDeleteMemory: (id: string) => Promise<void>;
  onClearMemories: () => Promise<void>;
}

const CATEGORY_LABELS: Record<MadovaMemoryCategory, string> = {
  preference: 'Préférence',
  communication: 'Communication',
  personal_context: 'Contexte choisi',
  wellbeing_goal: 'Objectif bien-être',
};

export function MadovaMemoryDrawer({
  open,
  memories,
  memoryEnabled,
  onClose,
  onToggleMemoryEnabled,
  onCreateMemory,
  onUpdateMemory,
  onDeleteMemory,
  onClearMemories,
}: MadovaMemoryDrawerProps) {
  const [adding, setAdding] = useState(false);
  const [newCategory, setNewCategory] = useState<MadovaMemoryCategory>('preference');
  const [newLabel, setNewLabel] = useState('');
  const [newValue, setNewValue] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editValue, setEditValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newLabel.trim().length < 2 || newValue.trim().length < 2) {
      setErrorMsg('Renseignez un titre et une information d’au moins 2 caractères.');
      return;
    }
    setBusy(true);
    setErrorMsg('');
    try {
      await onCreateMemory({
        category: newCategory,
        label: newLabel.trim(),
        value: newValue.trim(),
      });
      setNewLabel('');
      setNewValue('');
      setAdding(false);
    } catch {
      setErrorMsg('Impossible d’ajouter cette information.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveEdit = async (id: string) => {
    if (editLabel.trim().length < 2 || editValue.trim().length < 2) {
      setErrorMsg('Chaque champ doit contenir au moins 2 caractères.');
      return;
    }
    setBusy(true);
    setErrorMsg('');
    try {
      await onUpdateMemory(id, {
        label: editLabel.trim(),
        value: editValue.trim(),
      });
      setEditingId(null);
    } catch {
      setErrorMsg('Impossible de modifier cette information.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mémoire individuelle de Madova"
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
                  <IconBadge size="sm" tone="lavender">
                    <Sparkles className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <div className="min-w-0">
                    <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
                      Mémoire individuelle
                    </h2>
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] truncate">
                      Strictement isolée à votre compte · {memories.length} repère
                      {memories.length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Fermer la mémoire"
                  onClick={onClose}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8F7FC]/80 dark:bg-[#1B1E36] border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC] active:scale-95 transition-transform cursor-pointer"
                >
                  <X className="h-4.5 w-4.5 opacity-100" />
                </button>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto space-y-4 pr-0.5">
                <div className="rounded-2xl border border-[#FFFFFF]/75 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/55 dark:bg-[#1B1E36]/60 px-4 py-1">
                  <SettingsSwitch
                    id="madova-memory-toggle"
                    label="Mémorisation personnelle"
                    description="Madova retient vos préférences de communication et repères choisis sans jamais enregistrer automatiquement de diagnostic médical."
                    checked={memoryEnabled}
                    disabled={busy}
                    onChange={(next) => onToggleMemoryEnabled(next)}
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                    {errorMsg}
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                    Repères enregistrés (indépendants de l’historique)
                  </p>
                  <button
                    type="button"
                    onClick={() => setAdding((v) => !v)}
                    className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-xs font-semibold text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 opacity-100" />
                    <span>{adding ? 'Fermer' : 'Ajouter'}</span>
                  </button>
                </div>

                {adding && (
                  <form
                    onSubmit={handleAdd}
                    className="rounded-2xl border border-[#83B9E0] bg-[#F8F7FC]/82 dark:bg-[#1B1E36]/82 p-4 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      {(Object.keys(CATEGORY_LABELS) as MadovaMemoryCategory[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setNewCategory(cat)}
                          className={`min-h-[36px] px-2.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                            newCategory === cat
                              ? 'bg-[#EAF4FC] border-[#83B9E0] text-[#20212B]'
                              : 'bg-[#F8F7FC]/45 dark:bg-[#F8F7FC]/8 border-[#FFFFFF]/70 dark:border-[#F8F7FC]/16 text-[#20212B] dark:text-[#F8F7FC]'
                          }`}
                        >
                          {CATEGORY_LABELS[cat]}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      maxLength={60}
                      placeholder="Titre (ex. Rythme de réponse, Sommeil…)"
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      className="w-full min-h-[42px] rounded-xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/22 bg-[#FFFFFF]/85 dark:bg-[#111322]/60 px-3 text-xs text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]"
                    />
                    <textarea
                      rows={2}
                      maxLength={240}
                      placeholder="Ce que Madova doit retenir pour vous…"
                      value={newValue}
                      onChange={(e) => setNewValue(e.target.value)}
                      className="w-full rounded-xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/22 bg-[#FFFFFF]/85 dark:bg-[#111322]/60 p-3 text-xs text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]"
                    />
                    <GlassButton type="submit" fullWidth loading={busy} className="min-h-[42px]">
                      Enregistrer dans ma mémoire
                    </GlassButton>
                  </form>
                )}

                {memories.length === 0 ? (
                  <div className="py-10 px-4 text-center space-y-2 rounded-2xl border border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 bg-[#F8F7FC]/40 dark:bg-[#1B1E36]/40">
                    <p className="font-secondary text-base font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      Votre mémoire individuelle est vide
                    </p>
                    <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                      Ajoutez vos préférences d’échange ou laissez Madova retenir vos repères choisis au fil du temps.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {memories.map((mem) => {
                      const isEditing = editingId === mem.id;
                      return (
                        <div
                          key={mem.id}
                          className="rounded-2xl border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18 bg-[#F8F7FC]/62 dark:bg-[#1B1E36]/62 p-3.5 space-y-2"
                        >
                          {isEditing ? (
                            <div className="space-y-2">
                              <input
                                type="text"
                                maxLength={60}
                                value={editLabel}
                                onChange={(e) => setEditLabel(e.target.value)}
                                aria-label="Modifier le libellé"
                                className="w-full min-h-[38px] rounded-xl border border-[#83B9E0] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#20212B]"
                              />
                              <textarea
                                rows={2}
                                maxLength={240}
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                aria-label="Modifier la valeur"
                                className="w-full rounded-xl border border-[#83B9E0] bg-[#FFFFFF] p-2.5 text-xs text-[#20212B]"
                              />
                              <div className="flex justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingId(null)}
                                  className="min-h-[34px] px-3 rounded-lg bg-[#FAECF4] border border-[#F2C6DE] text-xs font-semibold text-[#20212B] cursor-pointer"
                                >
                                  Annuler
                                </button>
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => handleSaveEdit(mem.id)}
                                  className="inline-flex items-center gap-1 min-h-[34px] px-3 rounded-lg bg-[#EAF4FC] border border-[#83B9E0] text-xs font-semibold text-[#20212B] cursor-pointer"
                                >
                                  <Check className="h-3.5 w-3.5 opacity-100" />
                                  <span>Enregistrer</span>
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start justify-between gap-2.5">
                              <div className="min-w-0 space-y-0.5">
                                <p className="text-[11px] font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                                  {CATEGORY_LABELS[mem.category]} ·{' '}
                                  {mem.source === 'madova_learned' ? 'Apprise' : 'Ajoutée par vous'}
                                </p>
                                <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                                  {mem.label}
                                </p>
                                <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                                  {mem.value}
                                </p>
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  aria-label={`Modifier ${mem.label}`}
                                  onClick={() => {
                                    setEditingId(mem.id);
                                    setEditLabel(mem.label);
                                    setEditValue(mem.value);
                                  }}
                                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                                >
                                  <Edit3 className="h-3.5 w-3.5 opacity-100" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Supprimer ${mem.label}`}
                                  disabled={busy}
                                  onClick={() => onDeleteMemory(mem.id)}
                                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5 opacity-100" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {memories.length > 0 && (
                <div className="pt-4 mt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
                  <GlassButton
                    fullWidth
                    variant="secondary"
                    onClick={() => setConfirmClearAll(true)}
                    icon={<Trash2 className="h-4 w-4 opacity-100" />}
                  >
                    Effacer toute ma mémoire ({memories.length})
                  </GlassButton>
                </div>
              )}
            </GlassCard>
          </motion.div>

          <SettingsConfirmDialog
            open={confirmClearAll}
            title="Effacer toute la mémoire personnelle"
            message="Tous les repères personnels mémorisés pour votre compte seront définitivement supprimés. Votre historique de conversations restera intact."
            confirmLabel="Effacer la mémoire"
            loading={busy}
            onCancel={() => setConfirmClearAll(false)}
            onConfirm={async () => {
              setBusy(true);
              try {
                await onClearMemories();
                setConfirmClearAll(false);
              } finally {
                setBusy(false);
              }
            }}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
