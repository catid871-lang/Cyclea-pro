import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CYCLEA_STORAGE_KEYS } from '../design/tokens';
import { cycleaApi } from '../services/api';
import {
  DEFAULT_CYCLE_PROFILE,
  DEFAULT_FINAL_SETUP,
  type OnboardingDraft,
  type OnboardingScreenId,
  type PublicUserProfile,
} from '../types/onboarding';
import type {
  CycleProfileInput,
  FinalSetupInput,
  LoginInput,
  RegisterInput,
} from '../shared/validation';
import { useTheme } from './ThemeContext';

interface OnboardingContextValue {
  screen: OnboardingScreenId;
  history: OnboardingScreenId[];
  user: PublicUserProfile | null;
  authToken: string | null;
  draft: OnboardingDraft;
  hasSavedProgress: boolean;
  goTo: (screen: OnboardingScreenId) => void;
  goBack: () => void;
  updateDraft: (patch: Partial<OnboardingDraft>) => void;
  registerUser: (data: RegisterInput) => Promise<void>;
  loginUser: (data: LoginInput) => Promise<void>;
  logoutUser: () => Promise<void>;
  saveCycleProfile: (data: CycleProfileInput) => Promise<void>;
  completeSetup: (data: FinalSetupInput) => Promise<void>;
  clearLocalDraft: () => void;
  exportMyData: () => Promise<{ exportedAt: string; user: PublicUserProfile } | null>;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

function loadInitialDraft(): { draft: OnboardingDraft; hasSaved: boolean } {
  const fallback: OnboardingDraft = {
    currentScreen: 'welcome',
    featureSlide: 0,
    firstName: '',
    email: '',
    cycleProfile: DEFAULT_CYCLE_PROFILE,
    finalSetup: DEFAULT_FINAL_SETUP,
    themeMode: 'auto',
    updatedAt: '',
  };

  try {
    const raw = localStorage.getItem(CYCLEA_STORAGE_KEYS.onboardingDraft);
    if (!raw) return { draft: fallback, hasSaved: false };
    const parsed = JSON.parse(raw) as Partial<OnboardingDraft>;
    const merged: OnboardingDraft = {
      ...fallback,
      ...parsed,
      cycleProfile: {
        ...DEFAULT_CYCLE_PROFILE,
        ...(parsed.cycleProfile || {}),
      },
      finalSetup: {
        ...DEFAULT_FINAL_SETUP,
        ...(parsed.finalSetup || {}),
      },
    };
    const meaningful =
      Boolean(merged.firstName) ||
      Boolean(merged.email) ||
      merged.currentScreen !== 'welcome' ||
      merged.featureSlide > 0;
    return { draft: merged, hasSaved: meaningful };
  } catch {
    return { draft: fallback, hasSaved: false };
  }
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const { mode, setMode } = useTheme();
  const initial = useMemo(() => loadInitialDraft(), []);
  const [screen, setScreen] = useState<OnboardingScreenId>('splash');
  const [history, setHistory] = useState<OnboardingScreenId[]>([]);
  const [user, setUser] = useState<PublicUserProfile | null>(null);
  // Bearer token held strictly in React memory (never persisted in localStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [draft, setDraft] = useState<OnboardingDraft>(initial.draft);
  const [hasSavedProgress, setHasSavedProgress] = useState<boolean>(initial.hasSaved);

  const persistDraft = useCallback((next: OnboardingDraft) => {
    if (!next.finalSetup.localDraftSyncEnabled) return;
    try {
      localStorage.setItem(CYCLEA_STORAGE_KEYS.onboardingDraft, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const updateDraft = useCallback(
    (patch: Partial<OnboardingDraft>) => {
      setDraft((prev) => {
        const next: OnboardingDraft = {
          ...prev,
          ...patch,
          updatedAt: new Date().toISOString(),
        };
        persistDraft(next);
        return next;
      });
    },
    [persistDraft]
  );

  // Keep draft themeMode synced
  useEffect(() => {
    setDraft((prev) => {
      if (prev.themeMode === mode) return prev;
      const next = { ...prev, themeMode: mode, finalSetup: { ...prev.finalSetup, themeMode: mode } };
      persistDraft(next);
      return next;
    });
  }, [mode, persistDraft]);

  const goTo = useCallback(
    (nextScreen: OnboardingScreenId) => {
      setScreen((prev) => {
        if (prev !== nextScreen && prev !== 'splash') {
          setHistory((h) => [...h.slice(-12), prev]);
        }
        return nextScreen;
      });
      if (nextScreen !== 'splash' && nextScreen !== 'completed') {
        updateDraft({ currentScreen: nextScreen });
      }
    },
    [updateDraft]
  );

  const goBack = useCallback(() => {
    setHistory((prevHistory) => {
      if (prevHistory.length > 0) {
        const target = prevHistory[prevHistory.length - 1];
        setScreen(target);
        updateDraft({ currentScreen: target });
        return prevHistory.slice(0, -1);
      }
      setScreen('welcome');
      return [];
    });
  }, [updateDraft]);

  const registerUser = useCallback(
    async (data: RegisterInput) => {
      const res = await cycleaApi.register(data);
      setAuthToken(res.token);
      setUser(res.user);
      updateDraft({
        firstName: res.user.firstName,
        email: res.user.email,
        currentScreen: 'personalization',
      });
      setHasSavedProgress(true);
      goTo('personalization');
    },
    [goTo, updateDraft]
  );

  const loginUser = useCallback(
    async (data: LoginInput) => {
      const res = await cycleaApi.login(data);
      setAuthToken(res.token);
      setUser(res.user);
      if (res.user.finalSetup?.themeMode) {
        setMode(res.user.finalSetup.themeMode);
      }
      if (res.user.onboardingCompleted) {
        setScreen('completed');
      } else {
        updateDraft({
          firstName: res.user.firstName,
          email: res.user.email,
          cycleProfile: res.user.cycleProfile || draft.cycleProfile,
          finalSetup: res.user.finalSetup || draft.finalSetup,
        });
        goTo('personalization');
      }
    },
    [draft.cycleProfile, draft.finalSetup, goTo, setMode, updateDraft]
  );

  const logoutUser = useCallback(async () => {
    if (authToken) {
      try {
        await cycleaApi.logout(authToken);
      } catch {
        // Proceed with client state clear
      }
    }
    setAuthToken(null);
    setUser(null);
    setHistory([]);
    setScreen('welcome');
  }, [authToken]);

  const saveCycleProfile = useCallback(
    async (data: CycleProfileInput) => {
      updateDraft({ cycleProfile: data });
      if (authToken) {
        const res = await cycleaApi.saveCycleProfile(authToken, data);
        setUser(res.user);
      }
      goTo('final_setup');
    },
    [authToken, goTo, updateDraft]
  );

  const completeSetup = useCallback(
    async (data: FinalSetupInput) => {
      setMode(data.themeMode);
      updateDraft({ finalSetup: data, themeMode: data.themeMode });
      if (authToken) {
        const res = await cycleaApi.completeOnboarding(authToken, data);
        setUser(res.user);
        setScreen('completed');
      } else {
        // If user navigated to final_setup without signing up yet, prompt account creation
        goTo('signup');
      }
    },
    [authToken, goTo, setMode, updateDraft]
  );

  const clearLocalDraft = useCallback(() => {
    try {
      localStorage.removeItem(CYCLEA_STORAGE_KEYS.onboardingDraft);
    } catch {
      // Ignore
    }
    setHasSavedProgress(false);
    setDraft({
      currentScreen: 'welcome',
      featureSlide: 0,
      firstName: '',
      email: '',
      cycleProfile: DEFAULT_CYCLE_PROFILE,
      finalSetup: DEFAULT_FINAL_SETUP,
      themeMode: mode,
      updatedAt: '',
    });
  }, [mode]);

  const exportMyData = useCallback(async () => {
    if (!authToken) return null;
    return cycleaApi.exportUserData(authToken);
  }, [authToken]);

  const value = useMemo<OnboardingContextValue>(
    () => ({
      screen,
      history,
      user,
      authToken,
      draft,
      hasSavedProgress,
      goTo,
      goBack,
      updateDraft,
      registerUser,
      loginUser,
      logoutUser,
      saveCycleProfile,
      completeSetup,
      clearLocalDraft,
      exportMyData,
    }),
    [
      authToken,
      clearLocalDraft,
      completeSetup,
      draft,
      exportMyData,
      goBack,
      goTo,
      hasSavedProgress,
      history,
      loginUser,
      logoutUser,
      registerUser,
      saveCycleProfile,
      screen,
      updateDraft,
      user,
    ]
  );

  return (
    <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return ctx;
}
