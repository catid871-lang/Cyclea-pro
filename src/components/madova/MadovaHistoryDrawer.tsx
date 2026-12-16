import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Archive,
  ArchiveRestore,
  Check,
  Clock,
  Edit3,
  MessageSquarePlus,
  Trash2,
  X,
} from 'lucide-react';
import type { AppLanguage } from '../../shared/validation';
import type { MadovaThread } from '../../types/app';
import { CYCLEA_MOTION } from '../../design/tokens';
import { getIntlLocale } from '../../utils/cycleMath';
import { GlassButton } from '../ui/GlassButton';
import { GlassCard } from '../ui/GlassCard';
import { IconBadge } from '../ui/IconBadge';
import { SettingsConfirmDialog } from '../settings/SettingsConfirmDialog';

interface MadovaHistoryDrawerProps {
  open: boolean;
  threads: MadovaThread[];
  activeThreadId?: string;
  saveHistory: boolean;
  lang: AppLanguage;
  onClose: () => void;
  onNewChat: () => void;
  onSelectThread: (thread: MadovaThread) => void;
  onRenameThread: (threadId: string, title: string) => Promise<void>;
  onArchiveThread: (threadId: string, archived: boolean) => Promise<void>;
  onDeleteThread: (threadId: string) => Promise<void>;
  onClearAll: () => Promise<void>;
}

export function MadovaHistoryDrawer({
  open,
  threads,
  activeThreadId,
  saveHistory,
  lang,
  onClose,
  onNewChat,
  onSelectThread,
  onRenameThread,
  onArchiveThread,
  onDeleteThread,
  onClearAll,
}: MadovaHistoryDrawerProps) {
  const [filter, setFilter] = useState<'active' | 'archived'>('active');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MadovaThread | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const activeCount = useMemo(
    () => threads.filter((t) => !t.archived).length,
    [threads]
  );
  const archivedCount = useMemo(
    () => threads.filter((t) => Boolean(t.archived)).length,
    [threads]
  );

  const visibleThreads = useMemo(
    () =>
      threads.filter((t) =>
        filter === 'archived' ? Boolean(t.archived) : !t.archived
      ),
    [filter, threads]
  );

  const startRename = (thread: MadovaThread) => {
    setEditingId(thread.id);
    setEditTitle(thread.title);
  };

  const submitRename = async (threadId: string) => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    setBusyId(threadId);
    try {
      await onRenameThread(threadId, trimmed);
      setEditingId(null);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Historique des conversations Madova"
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
                  <IconBadge size="sm" tone="glacier">
                    <Clock className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
                  </IconBadge>
                  <div className="min-w-0">
                    <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
                      Historique
                    </h2>
                    <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] truncate">
                      {saveHistory
                        ? `${threads.length} discussion${threads.length > 1 ? 's' : ''} sur votre compte`
                        : 'Sauvegarde désactivée (échanges éphémères)'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Fermer l’historique"
                  onClick={onClose}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8F7FC]/80 dark:bg-[#1B1E36] border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC] active:scale-95 transition-transform cursor-pointer"
                >
                  <X className="h-4.5 w-4.5 opacity-100" />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <div className="inline-flex rounded-xl p-1 bg-[#F8F7FC]/70 dark:bg-[#1B1E36]/75 border border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20">
                  <button
                    type="button"
                    onClick={() => setFilter('active')}
                    className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      filter === 'active'
                        ? 'bg-gradient-to-r from-[#B9DDF2] to-[#D9C9F0] text-[#20212B] shadow-sm'
                        : 'text-[#4C5066] dark:text-[#DCE2EC]'
                    }`}
                  >
                    En cours ({activeCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('archived')}
                    className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      filter === 'archived'
                        ? 'bg-gradient-to-r from-[#B9DDF2] to-[#D9C9F0] text-[#20212B] shadow-sm'
                        : 'text-[#4C5066] dark:text-[#DCE2EC]'
                    }`}
                  >
                    Archivées ({archivedCount})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onNewChat();
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-xs font-semibold text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                >
                  <MessageSquarePlus className="h-4 w-4 opacity-100" />
                  <span>Nouveau</span>
                </button>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto space-y-2 pr-0.5">
                {visibleThreads.length === 0 ? (
                  <div className="py-12 px-4 text-center space-y-2">
                    <p className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                      {filter === 'archived'
                        ? 'Aucune conversation archivée'
                        : 'Aucun échange enregistré'}
                    </p>
                    <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                      {filter === 'archived'
                        ? 'Archivez un fil pour le garder à l’écart sans le supprimer.'
                        : 'Lancez une conversation avec Madova pour retrouver ici vos discussions.'}
                    </p>
                  </div>
                ) : (
                  visibleThreads.map((t) => {
                    const isActive = t.id === activeThreadId;
                    const isEditing = editingId === t.id;
                    const isBusy = busyId === t.id;

                    return (
                      <div
                        key={t.id}
                        className={`rounded-2xl border p-3.5 transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-[#EAF4FC]/95 to-[#EFEAF9]/95 border-[#83B9E0] text-[#20212B]'
                            : 'bg-[#F8F7FC]/62 dark:bg-[#1B1E36]/62 border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18 text-[#20212B] dark:text-[#F8F7FC]'
                        }`}
                      >
                        {isEditing ? (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              submitRename(t.id);
                            }}
                            className="flex items-center gap-2"
                          >
                            <input
                              type="text"
                              maxLength={80}
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              aria-label="Nouveau nom de conversation"
                              autoFocus
                              className="flex-1 min-h-[40px] rounded-xl border border-[#83B9E0] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#20212B] focus:outline-none"
                            />
                            <button
                              type="submit"
                              disabled={isBusy || !editTitle.trim()}
                              aria-label="Valider le nouveau nom"
                              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#83B9E0] text-[#20212B] cursor-pointer"
                            >
                              <Check className="h-4 w-4 opacity-100" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              aria-label="Annuler le renommage"
                              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] cursor-pointer"
                            >
                              <X className="h-4 w-4 opacity-100" />
                            </button>
                          </form>
                        ) : (
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                onSelectThread(t);
                                onClose();
                              }}
                              className="flex-1 text-left min-w-0 cursor-pointer"
                            >
                              <p className="text-sm font-semibold truncate">{t.title}</p>
                              <p
                                className={`text-[11.5px] mt-0.5 tabular-nums ${
                                  isActive
                                    ? 'text-[#3B6488]'
                                    : 'text-[#4C5066] dark:text-[#DCE2EC]'
                                }`}
                              >
                                {t.messages.length} message{t.messages.length > 1 ? 's' : ''} ·{' '}
                                {new Date(t.updatedAt).toLocaleDateString(
                                  getIntlLocale(lang)
                                )}
                              </p>
                            </button>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                aria-label={`Renommer ${t.title}`}
                                onClick={() => startRename(t)}
                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                              >
                                <Edit3 className="h-3.5 w-3.5 opacity-100" />
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                aria-label={
                                  t.archived
                                    ? `Désarchiver ${t.title}`
                                    : `Archiver ${t.title}`
                                }
                                onClick={async () => {
                                  setBusyId(t.id);
                                  try {
                                    await onArchiveThread(t.id, !t.archived);
                                  } finally {
                                    setBusyId(null);
                                  }
                                }}
                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFEAF9] border border-[#D9C9F0] text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                              >
                                {t.archived ? (
                                  <ArchiveRestore className="h-3.5 w-3.5 opacity-100" />
                                ) : (
                                  <Archive className="h-3.5 w-3.5 opacity-100" />
                                )}
                              </button>
                              <button
                                type="button"
                                aria-label={`Supprimer ${t.title}`}
                                onClick={() => setDeleteTarget(t)}
                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5 opacity-100" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {threads.length > 0 && (
                <div className="pt-4 mt-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
                  <GlassButton
                    fullWidth
                    variant="secondary"
                    onClick={() => setConfirmClearAll(true)}
                    icon={<Trash2 className="h-4 w-4 opacity-100" />}
                  >
                    Tout effacer ({threads.length})
                  </GlassButton>
                </div>
              )}
            </GlassCard>
          </motion.div>

          <SettingsConfirmDialog
            open={Boolean(deleteTarget)}
            title="Supprimer cette conversation"
            message={`L’échange « ${deleteTarget?.title || ''} » sera définitivement supprimé de votre historique.`}
            confirmLabel="Supprimer"
            onCancel={() => setDeleteTarget(null)}
            onConfirm={async () => {
              if (!deleteTarget) return;
              await onDeleteThread(deleteTarget.id);
              setDeleteTarget(null);
            }}
          />

          <SettingsConfirmDialog
            open={confirmClearAll}
            title="Effacer tout l’historique"
            message="Toutes vos conversations Madova enregistrées seront supprimées. Votre mémoire individuelle personnelle restera intacte."
            confirmLabel="Tout effacer"
            onCancel={() => setConfirmClearAll(false)}
            onConfirm={async () => {
              await onClearAll();
              setConfirmClearAll(false);
            }}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
