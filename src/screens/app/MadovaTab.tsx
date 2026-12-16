import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Archive,
  ArrowDown,
  Check,
  Clock,
  Copy,
  Edit3,
  MessageSquarePlus,
  MoreVertical,
  Plus,
  RefreshCw,
  Send,
  SlidersHorizontal,
  Sparkles,
  Square,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  X,
} from 'lucide-react';
import {
  madovaChatSchema,
  type MadovaMemoryCreateInput,
  type MadovaMemoryUpdateInput,
  type MadovaPreferencesInput,
} from '../../shared/validation';
import { stripMadovaFormatting } from '../../shared/madovaRichText';
import { ApiError, cycleaApi } from '../../services/api';
import { useOnboarding } from '../../context/OnboardingContext';
import { useTheme } from '../../context/ThemeContext';
import { CYCLEA_MOTION } from '../../design/tokens';
import { DEFAULT_MADOVA_PREFERENCES } from '../../types/onboarding';
import type {
  DailyLogEntry,
  MadovaMemoryItem,
  MadovaMessage,
  MadovaThread,
} from '../../types/app';
import { computeCycleSnapshot, toIsoDate } from '../../utils/cycleMath';
import { MadovaEmblem } from '../../components/ui/MadovaEmblem';
import { SettingsConfirmDialog } from '../../components/settings/SettingsConfirmDialog';
import { MadovaHistoryDrawer } from '../../components/madova/MadovaHistoryDrawer';
import { MadovaMemoryDrawer } from '../../components/madova/MadovaMemoryDrawer';
import { MadovaContextDrawer } from '../../components/madova/MadovaContextDrawer';
import { MadovaLiveThinkingAura } from '../../components/madova/MadovaLiveThinkingAura';
import { MadovaRichMessage } from '../../components/madova/MadovaRichMessage';

// Exactly 3 initial suggestions when conversation is empty
const INITIAL_SUGGESTIONS = [
  'Comprendre mon cycle.',
  'Parler de mes symptômes.',
  "J'ai besoin de parler.",
] as const;

export function MadovaTab() {
  const { authToken, user, language, syncUserSession } = useOnboarding();
  const { reducedMotion } = useTheme();

  const [preferences, setPreferences] = useState<MadovaPreferencesInput>({
    ...DEFAULT_MADOVA_PREFERENCES,
    ...(user?.madovaPreferences || {}),
  });
  const [threads, setThreads] = useState<MadovaThread[]>([]);
  const [memories, setMemories] = useState<MadovaMemoryItem[]>([]);
  const [activeThread, setActiveThread] = useState<MadovaThread | null>(null);
  const [recentLogs, setRecentLogs] = useState<DailyLogEntry[]>([]);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [chatError, setChatError] = useState('');
  const [notice, setNotice] = useState('');

  const [draftMsg, setDraftMsg] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [pendingUserMessage, setPendingUserMessage] = useState<MadovaMessage | null>(null);

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [viewportBottomPad, setViewportBottomPad] = useState(0);

  // Drawers & menus
  const [historyOpen, setHistoryOpen] = useState(false);
  const [memoryOpen, setMemoryOpen] = useState(false);
  const [contextOpen, setContextOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [plusTrayOpen, setPlusTrayOpen] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);

  // Active thread rename / delete modals
  const [renamingActive, setRenamingActive] = useState(false);
  const [renameValue, setRenameValue] = useState('');
  const [confirmDeleteActive, setConfirmDeleteActive] = useState(false);

  // Per-message copy state
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Smart auto-scroll
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const optionsMenuRef = useRef<HTMLDivElement | null>(null);
  const isNearBottomRef = useRef(true);
  const [showJumpToBottom, setShowJumpToBottom] = useState(false);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Android soft-keyboard adaptation via visualViewport
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const handleViewportChange = () => {
      const keyboardOffset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      setViewportBottomPad(keyboardOffset > 60 ? keyboardOffset : 0);
      if (keyboardOffset > 60 && isNearBottomRef.current && scrollContainerRef.current) {
        requestAnimationFrame(() => {
          const el = scrollContainerRef.current;
          if (el) el.scrollTop = el.scrollHeight;
        });
      }
    };
    vv.addEventListener('resize', handleViewportChange);
    vv.addEventListener('scroll', handleViewportChange);
    return () => {
      vv.removeEventListener('resize', handleViewportChange);
      vv.removeEventListener('scroll', handleViewportChange);
    };
  }, []);

  useEffect(() => {
    if (!optionsOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (optionsMenuRef.current && !optionsMenuRef.current.contains(e.target as Node)) {
        setOptionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [optionsOpen]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const showTransientNotice = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((prev) => (prev === msg ? '' : prev));
    }, 3000);
  }, []);

  const loadMadovaData = useCallback(async () => {
    if (!authToken) return;
    setLoading(true);
    setLoadError('');
    try {
      const [madovaRes, logsRes] = await Promise.all([
        cycleaApi.getMadovaState(authToken),
        cycleaApi.getCycleLogs(authToken),
      ]);
      setPreferences({
        ...DEFAULT_MADOVA_PREFERENCES,
        ...madovaRes.preferences,
      });
      setThreads(madovaRes.threads);
      setMemories(madovaRes.memories || []);
      setRecentLogs(logsRes.logs);

      setActiveThread((current) => {
        if (current) {
          const refreshed = madovaRes.threads.find((t) => t.id === current.id);
          return refreshed || current;
        }
        return madovaRes.threads.find((t) => !t.archived) || null;
      });
    } catch (err) {
      setLoadError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de charger votre espace Madova.'
      );
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    loadMadovaData();
  }, [loadMadovaData]);

  // Auto-sizing textarea for short and very long messages
  useEffect(() => {
    const el = composerRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
  }, [draftMsg]);

  const scrollToBottom = useCallback(
    (smooth = true) => {
      const el = scrollContainerRef.current;
      if (!el) return;
      el.scrollTo({
        top: el.scrollHeight,
        behavior: smooth && !reducedMotion ? 'smooth' : 'auto',
      });
      isNearBottomRef.current = true;
      setShowJumpToBottom(false);
    },
    [reducedMotion]
  );

  const handleScrollMessages = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const near = distanceFromBottom < 84;
    isNearBottomRef.current = near;
    setShowJumpToBottom(!near && (activeThread?.messages.length || 0) > 2);
  };

  useEffect(() => {
    if (isNearBottomRef.current) {
      const el = scrollContainerRef.current;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    }
  }, [activeThread?.messages.length, pendingUserMessage, streamingText]);

  const snapshot = useMemo(
    () =>
      computeCycleSnapshot(
        user?.cycleProfile || null,
        recentLogs,
        toIsoDate(new Date()),
        language
      ),
    [language, recentLogs, user?.cycleProfile]
  );

  const quickCycleNote = useMemo(() => {
    const parts: string[] = [];
    if (preferences.shareCycleProfile && snapshot.hasStartDate) {
      parts.push(`Jour ${snapshot.currentCycleDay} (${snapshot.phaseLabel})`);
    }
    if (preferences.shareDailyLogs && recentLogs.length > 0) {
      const latest = recentLogs[0];
      const energyNote =
        latest.energy !== null ? `Énergie ${latest.energy}/5` : 'Énergie non renseignée';
      parts.push(
        `${energyNote}, sommeil ${latest.sleepHours}h, douleur ${latest.painLevel}/5`
      );
    }
    return parts.join(' · ');
  }, [preferences.shareCycleProfile, preferences.shareDailyLogs, recentLogs, snapshot]);

  const displayedMessages = useMemo(() => {
    const base = activeThread?.messages ? [...activeThread.messages] : [];
    if (pendingUserMessage && !base.some((m) => m.id === pendingUserMessage.id)) {
      base.push(pendingUserMessage);
    }
    return base;
  }, [activeThread?.messages, pendingUserMessage]);

  const lastMadovaMsgId = useMemo(() => {
    for (let i = displayedMessages.length - 1; i >= 0; i -= 1) {
      if (displayedMessages[i].role === 'madova') {
        return displayedMessages[i].id;
      }
    }
    return null;
  }, [displayedMessages]);

  const startNewChat = () => {
    if (streaming) {
      abortControllerRef.current?.abort();
    }
    setActiveThread(null);
    setPendingUserMessage(null);
    setStreamingText('');
    setChatError('');
    setPlusTrayOpen(false);
    setOptionsOpen(false);
    setRenamingActive(false);
    requestAnimationFrame(() => composerRef.current?.focus());
  };

  const stopGeneration = () => {
    abortControllerRef.current?.abort();
  };

  const sendMessage = async (
    textToSend: string,
    opts: { forceNewThread?: boolean; regenerate?: boolean } = {}
  ) => {
    if (!authToken || streaming) return;
    if (!isOnline) {
      setChatError('Connexion réseau indisponible. Vérifiez votre accès internet.');
      return;
    }

    setChatError('');
    setPlusTrayOpen(false);

    const parsed = madovaChatSchema.safeParse({
      threadId: opts.forceNewThread ? undefined : activeThread?.id,
      message: textToSend,
      regenerate: opts.regenerate,
    });
    if (!parsed.success) {
      setChatError(parsed.error.issues[0]?.message || 'Message invalide.');
      return;
    }

    const prevThreadSnapshot = activeThread;
    if (opts.regenerate && activeThread) {
      const msgs = [...activeThread.messages];
      if (msgs[msgs.length - 1]?.role === 'madova') msgs.pop();
      if (msgs[msgs.length - 1]?.role === 'user') msgs.pop();
      setActiveThread({ ...activeThread, messages: msgs });
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setStreaming(true);
    setStreamingText('');
    isNearBottomRef.current = true;

    let liveThreadId = opts.forceNewThread ? '' : activeThread?.id || '';
    let liveUserMsg: MadovaMessage | null = null;
    let accumulated = '';
    let completed = false;

    try {
      await cycleaApi.streamMadovaMessage(authToken, parsed.data, {
        signal: controller.signal,
        onStart: ({ threadId, userMessage }) => {
          liveThreadId = threadId;
          liveUserMsg = userMessage;
          setPendingUserMessage(userMessage);
          if (!opts.regenerate) {
            setDraftMsg('');
          }
        },
        onDelta: (chunk) => {
          accumulated += chunk;
          setStreamingText(accumulated);
        },
        onDone: ({ thread, historySaved, learnedMemories }) => {
          completed = true;
          setPendingUserMessage(null);
          setStreamingText('');
          setActiveThread(thread);
          if (historySaved) {
            setThreads((prev) => {
              const rest = prev.filter((t) => t.id !== thread.id);
              return [thread, ...rest];
            });
          }
          if (learnedMemories && learnedMemories.length > 0) {
            setMemories((prev) => {
              const next = [...prev];
              for (const item of learnedMemories) {
                const idx = next.findIndex((m) => m.id === item.id);
                if (idx >= 0) next[idx] = item;
                else next.unshift(item);
              }
              return next;
            });
            showTransientNotice('Repère enregistré dans votre mémoire individuelle.');
          }
        },
      });

      if (!completed && !controller.signal.aborted && accumulated.trim()) {
        await loadMadovaData();
      }
    } catch (err) {
      const isAbort =
        controller.signal.aborted ||
        (err instanceof DOMException && err.name === 'AbortError') ||
        (err instanceof Error && err.name === 'AbortError');

      if (isAbort) {
        const partialContent = accumulated.trim();
        if (liveUserMsg) {
          const partialReply: MadovaMessage = {
            id: `aborted-${Date.now()}`,
            role: 'madova',
            content: partialContent || 'Réponse interrompue.',
            createdAt: new Date().toISOString(),
            aborted: true,
          };
          const baseMessages =
            opts.regenerate && prevThreadSnapshot
              ? prevThreadSnapshot.messages.slice(0, -2)
              : activeThread?.messages || [];
          const mergedThread: MadovaThread = {
            id: liveThreadId || activeThread?.id || `local-${Date.now()}`,
            userId: user?.id,
            title:
              activeThread?.title ||
              (parsed.data.message.length > 52
                ? `${parsed.data.message.slice(0, 52)}…`
                : parsed.data.message),
            archived: activeThread?.archived || false,
            createdAt: activeThread?.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            messages: [...baseMessages, liveUserMsg, partialReply],
          };
          setActiveThread(mergedThread);
          if (preferences.saveHistory && partialContent) {
            setThreads((prev) => {
              const rest = prev.filter((t) => t.id !== mergedThread.id);
              return [mergedThread, ...rest];
            });
          }
        }
        setPendingUserMessage(null);
        setStreamingText('');
        showTransientNotice('Génération interrompue.');
      } else {
        if (opts.regenerate && prevThreadSnapshot) {
          setActiveThread(prevThreadSnapshot);
        }
        setPendingUserMessage(null);
        setStreamingText('');
        setChatError(
          err instanceof ApiError
            ? err.message
            : 'Madova ne parvient pas à répondre pour le moment. Réessayez.'
        );
      }
    } finally {
      abortControllerRef.current = null;
      setStreaming(false);
    }
  };

  const handleSubmitForm = (e: FormEvent) => {
    e.preventDefault();
    if (streaming) {
      stopGeneration();
      return;
    }
    sendMessage(draftMsg, { forceNewThread: !activeThread });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!streaming && draftMsg.trim()) {
        sendMessage(draftMsg, { forceNewThread: !activeThread });
      }
    }
  };

  const handleRegenerate = () => {
    if (!activeThread || streaming) return;
    const lastUserMsg = [...activeThread.messages].reverse().find((m) => m.role === 'user');
    if (!lastUserMsg) return;
    sendMessage(lastUserMsg.content, { regenerate: true });
  };

  const handleCopyMessage = async (msg: MadovaMessage) => {
    try {
      await navigator.clipboard.writeText(stripMadovaFormatting(msg.content));
      setCopiedId(msg.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === msg.id ? null : cur));
      }, 2000);
    } catch {
      setChatError('Copie automatique refusée par ce navigateur.');
    }
  };

  const handleFeedback = async (msg: MadovaMessage, value: 'up' | 'down') => {
    if (!authToken || !activeThread) return;
    const nextValue = msg.feedback === value ? null : value;
    setActiveThread((prev) =>
      prev
        ? {
            ...prev,
            messages: prev.messages.map((m) =>
              m.id === msg.id ? { ...m, feedback: nextValue } : m
            ),
          }
        : null
    );
    try {
      const res = await cycleaApi.submitMadovaFeedback(
        authToken,
        activeThread.id,
        msg.id,
        { feedback: nextValue }
      );
      setActiveThread(res.thread);
      setThreads((prev) => prev.map((t) => (t.id === res.thread.id ? res.thread : t)));
    } catch {
      // Non-fatal if ephemeral thread wasn't persisted
    }
  };

  const handleRenameThread = async (threadId: string, title: string) => {
    if (!authToken) return;
    const res = await cycleaApi.updateMadovaThread(authToken, threadId, { title });
    setThreads((prev) => prev.map((t) => (t.id === threadId ? res.thread : t)));
    if (activeThread?.id === threadId) {
      setActiveThread(res.thread);
    }
    showTransientNotice('Conversation renommée.');
  };

  const handleArchiveThread = async (threadId: string, archived: boolean) => {
    if (!authToken) return;
    const res = await cycleaApi.updateMadovaThread(authToken, threadId, { archived });
    setThreads((prev) => prev.map((t) => (t.id === threadId ? res.thread : t)));
    if (activeThread?.id === threadId) {
      if (archived) {
        setActiveThread(null);
        showTransientNotice('Conversation archivée.');
      } else {
        setActiveThread(res.thread);
        showTransientNotice('Conversation restaurée.');
      }
    }
  };

  const handleDeleteThread = async (threadId: string) => {
    if (!authToken) return;
    await cycleaApi.deleteMadovaThread(authToken, threadId);
    setThreads((prev) => prev.filter((t) => t.id !== threadId));
    if (activeThread?.id === threadId) {
      setActiveThread(null);
    }
    showTransientNotice('Conversation supprimée.');
  };

  const handleClearAllHistory = async () => {
    if (!authToken) return;
    await cycleaApi.clearMadovaHistory(authToken);
    setThreads([]);
    setActiveThread(null);
    showTransientNotice('Historique Madova effacé.');
  };

  const handleSavePreferences = async (next: MadovaPreferencesInput) => {
    if (!authToken) return;
    const previous = preferences;
    setPreferences(next);
    setSavingPrefs(true);
    try {
      const res = await cycleaApi.saveMadovaPreferences(authToken, next);
      setPreferences({ ...DEFAULT_MADOVA_PREFERENCES, ...res.preferences });
      if (user) {
        syncUserSession({ ...user, madovaPreferences: res.preferences });
      }
      showTransientNotice('Réglages Madova enregistrés.');
    } catch (err) {
      setPreferences(previous);
      setChatError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de mettre à jour les réglages.'
      );
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleCreateMemory = async (input: MadovaMemoryCreateInput) => {
    if (!authToken) return;
    const res = await cycleaApi.createMadovaMemory(authToken, input);
    setMemories((prev) => [res.memory, ...prev]);
    showTransientNotice('Repère ajouté à votre mémoire.');
  };

  const handleUpdateMemory = async (id: string, input: MadovaMemoryUpdateInput) => {
    if (!authToken) return;
    const res = await cycleaApi.updateMadovaMemory(authToken, id, input);
    setMemories((prev) => prev.map((m) => (m.id === id ? res.memory : m)));
  };

  const handleDeleteMemory = async (id: string) => {
    if (!authToken) return;
    await cycleaApi.deleteMadovaMemory(authToken, id);
    setMemories((prev) => prev.filter((m) => m.id !== id));
    showTransientNotice('Repère supprimé de votre mémoire.');
  };

  const handleClearMemories = async () => {
    if (!authToken) return;
    await cycleaApi.clearMadovaMemories(authToken);
    setMemories([]);
    showTransientNotice('Mémoire individuelle réinitialisée.');
  };

  const availabilityLabel = !isOnline
    ? 'Hors ligne'
    : streaming
    ? 'Réflexion en cours…'
    : 'Disponible';

  const isEmptyConversation =
    displayedMessages.length === 0 && !streaming && !loading;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={CYCLEA_MOTION.screenTransition}
      style={viewportBottomPad > 0 ? { paddingBottom: `${viewportBottomPad}px` } : undefined}
      className="relative h-[calc(100dvh-8.5rem)] lg:h-[calc(100dvh-4.75rem)] min-h-[440px] flex flex-col"
    >
      {/* Signature 4-edge Live Thinking border aura — ONLY visible during active generation */}
      <MadovaLiveThinkingAura active={streaming} />

      {/* COMPACT FLOATING HEADER — no enclosing card */}
      <header className="shrink-0 px-1.5 sm:px-2 py-2 flex items-center justify-between gap-2 border-b border-[#20212B]/8 dark:border-[#F8F7FC]/12">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F7FC]/85 dark:bg-[#1B1E36]/85 border border-[#FFFFFF]/90 dark:border-[#F8F7FC]/24 shadow-sm">
            <MadovaEmblem size={20} />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC] leading-none">
                Madova
              </h1>
              <span className="text-[11.5px] font-medium text-[#4C5066] dark:text-[#DCE2EC] whitespace-nowrap">
                · {availabilityLabel}
              </span>
            </div>
            <p className="mt-0.5 text-[11.5px] text-[#4C5066] dark:text-[#DCE2EC] truncate max-w-[175px] sm:max-w-[340px]">
              {activeThread
                ? activeThread.title
                : preferences.saveHistory
                ? 'Nouvelle conversation'
                : 'Mode éphémère'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={startNewChat}
            title="Nouveau chat"
            aria-label="Nouveau chat"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-2xl bg-[#F8F7FC]/68 dark:bg-[#1B1E36]/70 backdrop-blur-md border border-[#FFFFFF]/82 dark:border-[#F8F7FC]/20 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] active:scale-[0.94] transition-transform duration-150 cursor-pointer"
          >
            <MessageSquarePlus className="h-4 w-4 opacity-100 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Nouveau chat</span>
          </button>

          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            title="Historique des conversations"
            aria-label="Historique des conversations"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-2xl bg-[#F8F7FC]/68 dark:bg-[#1B1E36]/70 backdrop-blur-md border border-[#FFFFFF]/82 dark:border-[#F8F7FC]/20 text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] active:scale-[0.94] transition-transform duration-150 cursor-pointer"
          >
            <Clock className="h-4 w-4 opacity-100 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">Historique</span>
            {threads.length > 0 && (
              <span className="text-[11px] tabular-nums text-[#3B6488] dark:text-[#B9DDF2]">
                ({threads.filter((t) => !t.archived).length})
              </span>
            )}
          </button>

          <div className="relative" ref={optionsMenuRef}>
            <button
              type="button"
              aria-label="Menu des options Madova"
              aria-expanded={optionsOpen}
              onClick={() => setOptionsOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8F7FC]/68 dark:bg-[#1B1E36]/70 backdrop-blur-md border border-[#FFFFFF]/82 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC] active:scale-[0.94] transition-transform duration-150 cursor-pointer"
            >
              <MoreVertical className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {optionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  role="menu"
                  className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#FFFFFF]/90 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/95 dark:bg-[#1B1E36]/96 backdrop-blur-2xl shadow-[0_18px_40px_-14px_rgba(32,33,43,0.28)] p-1.5 z-40 space-y-1"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOptionsOpen(false);
                      setMemoryOpen(true);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-xl flex items-center justify-between text-left text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#EFEAF9]/80 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Sparkles className="h-4 w-4 opacity-100 text-[#6B4F8E] dark:text-[#D9C9F0]" />
                      <span>Mémoire individuelle</span>
                    </span>
                    <span className="text-[11px] tabular-nums text-[#4C5066] dark:text-[#DCE2EC]">
                      {memories.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOptionsOpen(false);
                      setContextOpen(true);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#EAF4FC]/80 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <SlidersHorizontal className="h-4 w-4 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]" />
                    <span>Contexte & style</span>
                  </button>

                  {activeThread && (
                    <>
                      <div className="my-1 border-t border-[#FFFFFF]/70 dark:border-[#F8F7FC]/14" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOptionsOpen(false);
                          setRenameValue(activeThread.title);
                          setRenamingActive(true);
                        }}
                        className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#EAF4FC]/80 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.98] transition-transform cursor-pointer"
                      >
                        <Edit3 className="h-4 w-4 opacity-100" />
                        <span>Renommer ce fil</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOptionsOpen(false);
                          handleArchiveThread(activeThread.id, !activeThread.archived);
                        }}
                        className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#EFEAF9]/80 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.98] transition-transform cursor-pointer"
                      >
                        <Archive className="h-4 w-4 opacity-100" />
                        <span>
                          {activeThread.archived ? 'Désarchiver ce fil' : 'Archiver ce fil'}
                        </span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOptionsOpen(false);
                          setConfirmDeleteActive(true);
                        }}
                        className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE] hover:bg-[#FAECF4]/80 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.98] transition-transform cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4 opacity-100" />
                        <span>Supprimer ce fil</span>
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Inline Rename Strip */}
      {renamingActive && activeThread && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!renameValue.trim()) return;
            await handleRenameThread(activeThread.id, renameValue.trim());
            setRenamingActive(false);
          }}
          className="shrink-0 px-2 py-2 flex items-center gap-2 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14"
        >
          <input
            type="text"
            maxLength={80}
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            aria-label="Renommer la conversation"
            autoFocus
            className="flex-1 min-h-[42px] rounded-2xl border border-[#83B9E0] bg-[#FFFFFF]/90 px-3.5 text-xs font-semibold text-[#20212B] focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-[42px] px-3.5 rounded-2xl bg-[#D9C9F0] text-xs font-semibold text-[#20212B] active:scale-95 transition-transform cursor-pointer"
          >
            Valider
          </button>
          <button
            type="button"
            onClick={() => setRenamingActive(false)}
            aria-label="Annuler le renommage"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FAECF4] border border-[#F2C6DE] text-[#20212B] active:scale-95 transition-transform cursor-pointer"
          >
            <X className="h-4 w-4 opacity-100" />
          </button>
        </form>
      )}

      {/* Alerts / Transient Notice */}
      {loadError && (
        <div
          role="alert"
          className="shrink-0 mx-2 mt-2 flex items-center justify-between gap-3 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4]/90 dark:bg-[#1B1E36]/90 px-3.5 py-2.5 text-xs text-[#20212B] dark:text-[#F8F7FC]"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 opacity-100 text-[#6B3354] dark:text-[#EBA8D1]" />
            {loadError}
          </span>
          <button
            type="button"
            onClick={loadMadovaData}
            className="font-semibold underline cursor-pointer"
          >
            Réessayer
          </button>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="shrink-0 mx-2 mt-2 rounded-xl bg-[#EAF4FC]/85 dark:bg-[#1B1E36]/90 border border-[#B9DDF2] dark:border-[#83B9E0]/50 px-3 py-1.5 text-xs font-semibold text-[#20212B] dark:text-[#B9DDF2] flex items-center justify-between"
        >
          <span>{notice}</span>
          <button
            type="button"
            aria-label="Fermer la notification"
            onClick={() => setNotice('')}
            className="p-0.5 cursor-pointer"
          >
            <X className="h-3.5 w-3.5 opacity-100" />
          </button>
        </div>
      )}

      {/* CENTRAL OPEN-CANVAS STREAM — NO CARD CONTAINER AROUND MESSAGES */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        <div
          ref={scrollContainerRef}
          onScroll={handleScrollMessages}
          className="flex-1 overflow-y-auto px-2 sm:px-5 py-4 sm:py-6 scroll-smooth"
        >
          <div className="max-w-3xl mx-auto min-h-full flex flex-col">
            {loading && displayedMessages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F7FC]/85 dark:bg-[#1B1E36]/85 border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24">
                  <MadovaEmblem size={26} />
                </span>
                <p className="text-xs font-medium text-[#4C5066] dark:text-[#DCE2EC]">
                  Préparation de votre espace d’échange…
                </p>
              </div>
            ) : isEmptyConversation ? (
              /* EMPTY CONVERSATION — OPEN EDITORIAL ENTRY + EXACTLY 3 INITIAL SUGGESTIONS */
              <div className="flex-1 flex flex-col items-center justify-center py-6 px-2 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8F7FC]/88 dark:bg-[#1B1E36]/88 border border-[#FFFFFF]/90 dark:border-[#F8F7FC]/24 shadow-sm mb-5">
                  <MadovaEmblem size={32} />
                </span>

                <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC] text-balance">
                  {user?.firstName ? `Bonjour ${user.firstName}` : 'Bonjour'}
                </h2>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                  Parlez librement avec Madova de votre cycle, de votre énergie ou de ce que vous traversez aujourd’hui.
                </p>

                <div className="mt-8 w-full max-w-md space-y-2.5">
                  {INITIAL_SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      disabled={streaming}
                      onClick={() => sendMessage(suggestion, { forceNewThread: true })}
                      className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl border border-[#FFFFFF]/86 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/64 dark:bg-[#1B1E36]/66 backdrop-blur-xl hover:bg-[#EAF4FC]/82 dark:hover:bg-[#1B1E36]/88 text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC] text-left flex items-center justify-between gap-3 active:scale-[0.97] transition-all duration-150 cursor-pointer"
                    >
                      <span>{suggestion}</span>
                      <Send
                        className="h-4 w-4 shrink-0 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6 pb-4">
                {displayedMessages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const isLatestMadova = msg.id === lastMadovaMsgId;

                  if (isUser) {
                    return (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[86%] sm:max-w-[74%] rounded-[22px] rounded-br-md px-4 py-2.5 bg-[#F8F7FC]/80 dark:bg-[#1B1E36]/82 backdrop-blur-xl border border-[#FFFFFF]/90 dark:border-[#F8F7FC]/22 shadow-[0_8px_20px_-14px_rgba(32,33,43,0.16)] text-[14.5px] leading-relaxed text-[#20212B] dark:text-[#F8F7FC]">
                          <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                        </div>
                      </div>
                    );
                  }

                  /* MADOVA REPLY — OPEN IN CONVERSATION CANVAS WITH TYPOGRAPHIC STAGING (NO BOX/CARD) */
                  return (
                    <article key={msg.id} className="flex items-start gap-3">
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F8F7FC]/88 dark:bg-[#1B1E36]/88 border border-[#FFFFFF]/90 dark:border-[#F8F7FC]/22">
                        <MadovaEmblem size={18} />
                      </span>

                      <div className="flex-1 min-w-0">
                        <MadovaRichMessage content={msg.content} isStreaming={false} />

                        {msg.aborted && (
                          <p className="mt-1.5 text-[11.5px] font-medium text-[#4C5066] dark:text-[#DCE2EC]">
                            Génération interrompue
                          </p>
                        )}

                        <div className="mt-2.5 flex flex-wrap items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg)}
                            aria-label="Copier la réponse"
                            className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-xl text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:bg-[#F8F7FC]/65 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.94] transition-transform duration-150 cursor-pointer"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 opacity-100 text-[#3B6488] dark:text-[#B9DDF2]" />
                                <span>Copié</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 opacity-100" />
                                <span>Copier</span>
                              </>
                            )}
                          </button>

                          {isLatestMadova && !streaming && (
                            <button
                              type="button"
                              onClick={handleRegenerate}
                              aria-label="Régénérer la réponse"
                              className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-xl text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC] hover:bg-[#F8F7FC]/65 dark:hover:bg-[#F8F7FC]/10 active:scale-[0.94] transition-transform duration-150 cursor-pointer"
                            >
                              <RefreshCw className="h-3.5 w-3.5 opacity-100" />
                              <span>Régénérer</span>
                            </button>
                          )}

                          {activeThread && !msg.id.startsWith('aborted-') && (
                            <>
                              <button
                                type="button"
                                aria-label="Réponse utile"
                                aria-pressed={msg.feedback === 'up'}
                                onClick={() => handleFeedback(msg, 'up')}
                                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-150 active:scale-[0.92] cursor-pointer ${
                                  msg.feedback === 'up'
                                    ? 'bg-[#EAF4FC] border border-[#83B9E0] text-[#20212B]'
                                    : 'text-[#4C5066] dark:text-[#DCE2EC] hover:bg-[#F8F7FC]/65 dark:hover:bg-[#F8F7FC]/10'
                                }`}
                              >
                                <ThumbsUp className="h-3.5 w-3.5 opacity-100" />
                              </button>
                              <button
                                type="button"
                                aria-label="Réponse peu utile"
                                aria-pressed={msg.feedback === 'down'}
                                onClick={() => handleFeedback(msg, 'down')}
                                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-150 active:scale-[0.92] cursor-pointer ${
                                  msg.feedback === 'down'
                                    ? 'bg-[#FAECF4] border border-[#EBA8D1] text-[#20212B]'
                                    : 'text-[#4C5066] dark:text-[#DCE2EC] hover:bg-[#F8F7FC]/65 dark:hover:bg-[#F8F7FC]/10'
                                }`}
                              >
                                <ThumbsDown className="h-3.5 w-3.5 opacity-100" />
                              </button>
                            </>
                          )}

                          {msg.contextUsed && msg.contextUsed.length > 0 && (
                            <span className="ml-1 text-[11px] text-[#4C5066] dark:text-[#DCE2EC]">
                              · {msg.contextUsed.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}

                {/* LIVE STREAMING REPLY — DIRECTLY IN OPEN CANVAS */}
                {streaming && (
                  <article className="flex items-start gap-3">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F8F7FC]/92 dark:bg-[#1B1E36]/92 border border-[#83B9E0]">
                      <MadovaEmblem size={18} />
                    </span>

                    <div className="flex-1 min-w-0">
                      {streamingText ? (
                        <MadovaRichMessage content={streamingText} isStreaming={true} />
                      ) : (
                        <p className="pt-1.5 text-sm font-medium text-[#4C5066] dark:text-[#DCE2EC]">
                          Madova rassemble vos repères…
                        </p>
                      )}
                    </div>
                  </article>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Jump-to-bottom button when scrolled up */}
        <AnimatePresence>
          {showJumpToBottom && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={() => scrollToBottom(true)}
              aria-label="Revenir aux derniers messages"
              className="absolute bottom-3 right-3 sm:right-5 z-20 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-2xl bg-[#F8F7FC]/92 dark:bg-[#1B1E36]/92 backdrop-blur-xl border border-[#83B9E0] text-xs font-semibold text-[#20212B] dark:text-[#F8F7FC] shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <ArrowDown className="h-3.5 w-3.5 opacity-100" />
              <span>Bas de page</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ERROR BANNER */}
      {chatError && (
        <div
          role="alert"
          className="shrink-0 mx-auto w-full max-w-3xl mb-2 flex items-center justify-between gap-2 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4]/92 dark:bg-[#1B1E36]/92 px-3.5 py-2.5 text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]"
        >
          <span className="flex items-center gap-2 min-w-0">
            <AlertCircle className="h-4 w-4 shrink-0 opacity-100" aria-hidden="true" />
            <span className="truncate">{chatError}</span>
          </span>
          <button
            type="button"
            onClick={() => setChatError('')}
            aria-label="Fermer l'alerte"
            className="p-1 cursor-pointer"
          >
            <X className="h-3.5 w-3.5 opacity-100" />
          </button>
        </div>
      )}

      {/* BOTTOM COMPOSER DOCK — ANCHORED CLEANLY OVER PASTEL BACKDROP */}
      <div className="shrink-0 pt-1.5 pb-1 px-1 sm:px-3">
        <div className="max-w-3xl mx-auto space-y-2">
          <AnimatePresence>
            {plusTrayOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="flex flex-wrap items-center gap-2 px-1"
              >
                {quickCycleNote && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftMsg((prev) =>
                        prev.trim()
                          ? `${prev.trim()}\nRepère du jour : ${quickCycleNote}`
                          : `Voici mes repères du jour : ${quickCycleNote}. `
                      );
                      setPlusTrayOpen(false);
                      composerRef.current?.focus();
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-2xl bg-[#EAF4FC]/92 border border-[#B9DDF2] text-xs font-semibold text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 opacity-100" />
                    <span>Joindre mon repère du jour</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setPlusTrayOpen(false);
                    setMemoryOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-2xl bg-[#EFEAF9]/92 border border-[#D9C9F0] text-xs font-semibold text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 opacity-100" />
                  <span>Mémoire ({memories.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPlusTrayOpen(false);
                    setContextOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-2xl bg-[#FAECF4]/92 border border-[#F2C6DE] text-xs font-semibold text-[#20212B] active:scale-95 transition-transform cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 opacity-100" />
                  <span>Contexte & style</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <form
            onSubmit={handleSubmitForm}
            className="rounded-[26px] border border-[#FFFFFF]/90 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/78 dark:bg-[#1B1E36]/80 backdrop-blur-2xl shadow-[0_12px_30px_-14px_rgba(32,33,43,0.18)] p-1.5 flex items-end gap-1.5"
          >
            <button
              type="button"
              onClick={() => setPlusTrayOpen((v) => !v)}
              aria-label="Ajouter un repère ou ouvrir les options"
              aria-expanded={plusTrayOpen}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-150 active:scale-[0.92] cursor-pointer ${
                plusTrayOpen
                  ? 'bg-[#D9C9F0] text-[#20212B]'
                  : 'bg-[#F8F7FC]/85 dark:bg-[#111322]/60 text-[#20212B] dark:text-[#F8F7FC]'
              }`}
            >
              <Plus
                className={`h-5 w-5 opacity-100 transition-transform ${
                  plusTrayOpen ? 'rotate-45' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div className="flex-1 min-w-0">
              <label htmlFor="madova-composer" className="sr-only">
                Votre message pour Madova
              </label>
              <textarea
                ref={composerRef}
                id="madova-composer"
                rows={1}
                maxLength={1200}
                value={draftMsg}
                onChange={(e) => setDraftMsg(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => {
                  window.setTimeout(() => {
                    if (isNearBottomRef.current) scrollToBottom(false);
                  }, 150);
                }}
                placeholder="Écrire à Madova…"
                className="w-full min-h-[44px] max-h-[144px] resize-none bg-transparent px-2.5 py-2.5 text-sm leading-snug text-[#20212B] dark:text-[#F8F7FC] placeholder:text-[#4C5066]/75 dark:placeholder:text-[#DCE2EC]/60 focus:outline-none"
              />
            </div>

            {streaming ? (
              <button
                type="button"
                onClick={stopGeneration}
                aria-label="Interrompre la réponse de Madova"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAECF4] border border-[#EBA8D1] text-[#20212B] shadow-sm active:scale-[0.92] transition-transform duration-150 cursor-pointer"
              >
                <Square className="h-4 w-4 fill-current opacity-100" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!draftMsg.trim() || !isOnline}
                aria-label="Envoyer le message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border border-[#FFFFFF] text-[#20212B] shadow-sm disabled:opacity-45 disabled:pointer-events-none active:scale-[0.92] transition-transform duration-150 cursor-pointer"
              >
                <Send className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
      </div>

      {/* DRAWERS & CONFIRMATIONS */}
      <MadovaHistoryDrawer
        open={historyOpen}
        threads={threads}
        activeThreadId={activeThread?.id}
        saveHistory={preferences.saveHistory}
        lang={language}
        onClose={() => setHistoryOpen(false)}
        onNewChat={startNewChat}
        onSelectThread={(thread) => {
          setActiveThread(thread);
          setChatError('');
          isNearBottomRef.current = true;
        }}
        onRenameThread={handleRenameThread}
        onArchiveThread={handleArchiveThread}
        onDeleteThread={handleDeleteThread}
        onClearAll={handleClearAllHistory}
      />

      <MadovaMemoryDrawer
        open={memoryOpen}
        memories={memories}
        memoryEnabled={preferences.memoryEnabled ?? true}
        onClose={() => setMemoryOpen(false)}
        onToggleMemoryEnabled={(enabled) =>
          handleSavePreferences({ ...preferences, memoryEnabled: enabled })
        }
        onCreateMemory={handleCreateMemory}
        onUpdateMemory={handleUpdateMemory}
        onDeleteMemory={handleDeleteMemory}
        onClearMemories={handleClearMemories}
      />

      <MadovaContextDrawer
        open={contextOpen}
        preferences={preferences}
        saving={savingPrefs}
        onClose={() => setContextOpen(false)}
        onSavePreferences={handleSavePreferences}
      />

      <SettingsConfirmDialog
        open={confirmDeleteActive}
        title="Supprimer cette conversation"
        message={`L’échange « ${activeThread?.title || ''} » sera définitivement effacé de votre historique.`}
        confirmLabel="Supprimer"
        onCancel={() => setConfirmDeleteActive(false)}
        onConfirm={async () => {
          if (activeThread) {
            await handleDeleteThread(activeThread.id);
          }
          setConfirmDeleteActive(false);
        }}
      />
    </motion.div>
  );
}
