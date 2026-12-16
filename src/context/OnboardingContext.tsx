import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { CYCLEA_STORAGE_KEYS } from '../design/tokens';
import { normalizeAppLanguage } from '../design/i18n';
import {
  cleanAuthCallbackUrl,
  inspectAuthCallbackUrl,
  startGoogleOAuthWeb,
  subscribeToSupabaseAuth,
  supabase,
} from '../lib/supabase';
import { cycleaApi } from '../services/api';
import { fetchSupabaseUserProfile, translateSupabaseError } from '../services/supabaseData';
import {
  DEFAULT_CYCLE_PROFILE,
  DEFAULT_FINAL_SETUP,
  type OnboardingDraft,
  type OnboardingScreenId,
  type PublicUserProfile,
} from '../types/onboarding';
import type { MainTabId } from '../types/app';
import type {
  AppLanguage,
  CycleProfileInput,
  FinalSetupInput,
  LocaleSettingsInput,
  LoginInput,
  RegisterInput,
} from '../shared/validation';
import { useTheme } from './ThemeContext';

export interface RegisterOutcome {
  email: string;
}

interface OnboardingContextValue {
  screen: OnboardingScreenId;
  history: OnboardingScreenId[];
  user: PublicUserProfile | null;
  authToken: string | null;
  authLoading: boolean;
  authError: string;
  welcomeBanner: string | null;
  passwordRecoveryActive: boolean;
  draft: OnboardingDraft;
  hasSavedProgress: boolean;
  inMainApp: boolean;
  activeTab: MainTabId;
  language: AppLanguage;
  localeSettings: LocaleSettingsInput;
  clearAuthError: () => void;
  setAuthError: (msg: string) => void;
  dismissWelcomeBanner: () => void;
  clearPasswordRecovery: () => void;
  setActiveTab: (tab: MainTabId) => void;
  requestedSettingsSection: string | null;
  openSettingsSection: (section: string) => void;
  clearRequestedSettingsSection: () => void;
  setLanguage: (lang: AppLanguage) => void;
  setLocaleSettings: (locale: LocaleSettingsInput) => void;
  enterMainApp: (tab?: MainTabId) => void;
  exitToOnboardingScreen: (target: OnboardingScreenId) => void;
  goTo: (screen: OnboardingScreenId) => void;
  goBack: () => void;
  updateDraft: (patch: Partial<OnboardingDraft>) => void;
  registerUser: (data: RegisterInput) => Promise<RegisterOutcome>;
  loginUser: (data: LoginInput) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logoutUser: () => Promise<void>;
  saveCycleProfile: (data: CycleProfileInput) => Promise<void>;
  completeSetup: (data: FinalSetupInput) => Promise<void>;
  syncUserSession: (nextUser: PublicUserProfile, nextToken?: string) => void;
  clearLocalDraft: () => void;
  resetAllLocalSession: () => void;
  exportMyData: () => Promise<{ exportedAt: string; user: PublicUserProfile } | null>;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

function readInitialLanguage(): AppLanguage {
  try {
    const raw = localStorage.getItem(CYCLEA_STORAGE_KEYS.language);
    if (raw) return normalizeAppLanguage(raw);
  } catch {
    // Ignore
  }
  return 'fr';
}

function readInitialLocale(): LocaleSettingsInput {
  const lang = readInitialLanguage();
  try {
    const raw = localStorage.getItem(CYCLEA_STORAGE_KEYS.locale);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocaleSettingsInput>;
      return {
        language: parsed.language ? normalizeAppLanguage(parsed.language) : lang,
        dateFormat:
          parsed.dateFormat === 'yyyy-mm-dd' || parsed.dateFormat === 'long'
            ? parsed.dateFormat
            : 'dd/mm/yyyy',
        timeFormat: parsed.timeFormat === '12h' ? '12h' : '24h',
      };
    }
  } catch {
    // Ignore
  }
  return { language: lang, dateFormat: 'dd/mm/yyyy', timeFormat: '24h' };
}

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
  const { mode, setMode, applyAppearancePrefs } = useTheme();
  const initial = useMemo(() => loadInitialDraft(), []);
  const [screen, setScreen] = useState<OnboardingScreenId>('splash');
  const [history, setHistory] = useState<OnboardingScreenId[]>([]);
  const [user, setUser] = useState<PublicUserProfile | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string>('');
  const [welcomeBanner, setWelcomeBanner] = useState<string | null>(null);
  const [passwordRecoveryActive, setPasswordRecoveryActive] = useState<boolean>(false);
  const [draft, setDraft] = useState<OnboardingDraft>(initial.draft);
  const [hasSavedProgress, setHasSavedProgress] = useState<boolean>(initial.hasSaved);
  const [inMainApp, setInMainApp] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<MainTabId>('ce_mois');
  const [requestedSettingsSection, setRequestedSettingsSection] = useState<string | null>(null);
  const [localeSettings, setLocaleSettingsState] = useState<LocaleSettingsInput>(readInitialLocale);
  const language = localeSettings.language;

  const openSettingsSection = useCallback((sectionId: string) => {
    setRequestedSettingsSection(sectionId);
    setActiveTab('parametres');
    setInMainApp(true);
  }, []);

  const clearRequestedSettingsSection = useCallback(() => {
    setRequestedSettingsSection(null);
  }, []);

  const screenRef = useRef<OnboardingScreenId>(screen);
  screenRef.current = screen;
  const inMainAppRef = useRef<boolean>(inMainApp);
  inMainAppRef.current = inMainApp;
  const recoveryUrlRef = useRef<boolean>(false);
  const signupInFlightRef = useRef<boolean>(false);

  const clearAuthError = useCallback(() => setAuthError(''), []);
  const dismissWelcomeBanner = useCallback(() => setWelcomeBanner(null), []);
  const clearPasswordRecovery = useCallback(() => setPasswordRecoveryActive(false), []);

  const setLanguage = useCallback((nextLang: AppLanguage) => {
    setLocaleSettingsState((prev) => {
      const next = { ...prev, language: nextLang };
      try {
        localStorage.setItem(CYCLEA_STORAGE_KEYS.language, nextLang);
        localStorage.setItem(CYCLEA_STORAGE_KEYS.locale, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const setLocaleSettings = useCallback((nextLocale: LocaleSettingsInput) => {
    setLocaleSettingsState(nextLocale);
    try {
      localStorage.setItem(CYCLEA_STORAGE_KEYS.language, nextLocale.language);
      localStorage.setItem(CYCLEA_STORAGE_KEYS.locale, JSON.stringify(nextLocale));
    } catch {
      // Ignore
    }
  }, []);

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
      const next = {
        ...prev,
        themeMode: mode,
        finalSetup: { ...prev.finalSetup, themeMode: mode },
      };
      persistDraft(next);
      return next;
    });
  }, [mode, persistDraft]);

  const applyProfileVisualPrefs = useCallback(
    (profile: PublicUserProfile) => {
      if (profile.appearanceSettings) {
        applyAppearancePrefs(profile.appearanceSettings);
      } else if (profile.finalSetup?.themeMode) {
        setMode(profile.finalSetup.themeMode);
      }
      if (profile.localeSettings) {
        setLocaleSettings(profile.localeSettings);
      } else if (profile.language) {
        setLanguage(profile.language);
      }
    },
    [applyAppearancePrefs, setLanguage, setLocaleSettings, setMode]
  );

  const hydrateAuthenticatedSession = useCallback(
    async (
      accessToken: string,
      profile: PublicUserProfile,
      options: { isRecovery?: boolean; forceNavigate?: boolean; forceMainApp?: boolean } = {}
    ) => {
      setAuthToken(accessToken);
      setUser(profile);
      setAuthError('');
      applyProfileVisualPrefs(profile);

      if (options.isRecovery || recoveryUrlRef.current) {
        recoveryUrlRef.current = false;
        setPasswordRecoveryActive(true);
        setInMainApp(false);
        setScreen('forgot_password');
        cleanAuthCallbackUrl();
        return;
      }

      const curScreen = screenRef.current;
      const isAuthEntryScreen =
        curScreen === 'splash' ||
        curScreen === 'welcome' ||
        curScreen === 'features' ||
        curScreen === 'signup' ||
        curScreen === 'login';

      if (options.forceMainApp || options.forceNavigate || isAuthEntryScreen) {
        if (options.forceMainApp || profile.onboardingCompleted) {
          setActiveTab('ce_mois');
          setInMainApp(true);
          setScreen('completed');
        } else {
          updateDraft({
            firstName: profile.firstName,
            email: profile.email,
            cycleProfile: profile.cycleProfile || draft.cycleProfile,
            finalSetup: profile.finalSetup || draft.finalSetup,
            currentScreen: 'personalization',
          });
          setInMainApp(false);
          setScreen('personalization');
        }
      }
      cleanAuthCallbackUrl();
    },
    [applyProfileVisualPrefs, draft.cycleProfile, draft.finalSetup, updateDraft]
  );

  // Restore Supabase Auth session on mount & listen to auth state changes
  useEffect(() => {
    let mounted = true;
    const urlCheck = inspectAuthCallbackUrl();
    recoveryUrlRef.current = urlCheck.isRecoveryUrl;

    if (urlCheck.errorMessage) {
      setAuthError(urlCheck.errorMessage);
      cleanAuthCallbackUrl();
    }

    async function bootstrapSession() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!mounted) return;
        if (error) {
          setAuthError(translateSupabaseError(error, 'Session invalide.').message);
          cleanAuthCallbackUrl();
          setAuthLoading(false);
          return;
        }
        const session = data.session;
        if (session?.user) {
          const profile = await fetchSupabaseUserProfile(session.user);
          if (!mounted) return;
          await hydrateAuthenticatedSession(session.access_token, profile, {
            isRecovery: urlCheck.isRecoveryUrl,
            forceNavigate: true,
          });
        } else if (urlCheck.errorMessage) {
          setScreen('login');
        }
      } catch (err) {
        if (mounted) {
          setAuthError(
            translateSupabaseError(err, 'Impossible de restaurer votre session.').message
          );
        }
      } finally {
        if (mounted) {
          setAuthLoading(false);
        }
      }
    }

    bootstrapSession();

    const { data: sub } = subscribeToSupabaseAuth((event, session) => {
      if (!mounted) return;

      if (event === 'SIGNED_OUT') {
        setAuthToken(null);
        setUser(null);
        setHistory([]);
        setInMainApp(false);
        setWelcomeBanner(null);
        setPasswordRecoveryActive(false);
        setActiveTab('ce_mois');
        setScreen('welcome');
        setAuthLoading(false);
        return;
      }

      if (event === 'PASSWORD_RECOVERY' && session?.user) {
        setPasswordRecoveryActive(true);
        setAuthToken(session.access_token);
        fetchSupabaseUserProfile(session.user)
          .then((profile) => {
            if (!mounted) return;
            hydrateAuthenticatedSession(session.access_token, profile, {
              isRecovery: true,
              forceNavigate: true,
            });
          })
          .catch(() => {
            if (!mounted) return;
            setInMainApp(false);
            setScreen('forgot_password');
          })
          .finally(() => {
            if (mounted) setAuthLoading(false);
          });
        return;
      }

      if (
        (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') &&
        session?.user
      ) {
        setAuthToken(session.access_token);
        if (event === 'SIGNED_IN' && signupInFlightRef.current) {
          return;
        }
        fetchSupabaseUserProfile(session.user)
          .then((profile) => {
            if (!mounted) return;
            hydrateAuthenticatedSession(session.access_token, profile, {
              isRecovery: false,
              forceNavigate:
                event === 'SIGNED_IN' &&
                !inMainAppRef.current &&
                (screenRef.current === 'splash' ||
                  screenRef.current === 'welcome' ||
                  screenRef.current === 'login' ||
                  screenRef.current === 'signup'),
            });
          })
          .catch(() => undefined)
          .finally(() => {
            if (mounted) setAuthLoading(false);
          });
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [hydrateAuthenticatedSession]);

  const goTo = useCallback(
    (nextScreen: OnboardingScreenId) => {
      setInMainApp(false);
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

  const enterMainApp = useCallback((tab: MainTabId = 'ce_mois') => {
    setActiveTab(tab);
    setInMainApp(true);
  }, []);

  const exitToOnboardingScreen = useCallback((target: OnboardingScreenId) => {
    setInMainApp(false);
    setScreen(target);
  }, []);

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
    async (data: RegisterInput): Promise<RegisterOutcome> => {
      setAuthError('');
      signupInFlightRef.current = true;
      try {
        const res = await cycleaApi.register(data);
        if (!res.token || !res.user) {
          throw new Error(
            'La session du compte n’a pas pu être ouverte automatiquement.'
          );
        }

        updateDraft({
          firstName: res.user.firstName || data.firstName.trim(),
          email: res.user.email || data.email.trim().toLowerCase(),
          currentScreen: 'completed',
        });
        setHasSavedProgress(true);
        setWelcomeBanner('Votre compte est prêt. Bienvenue sur Cyclea.');

        await hydrateAuthenticatedSession(res.token, res.user, {
          forceNavigate: true,
          forceMainApp: true,
        });

        return {
          email: res.user.email,
        };
      } finally {
        signupInFlightRef.current = false;
      }
    },
    [hydrateAuthenticatedSession, updateDraft]
  );

  const loginUser = useCallback(
    async (data: LoginInput) => {
      setAuthError('');
      setWelcomeBanner(null);
      const res = await cycleaApi.login(data);
      await hydrateAuthenticatedSession(res.token, res.user, { forceNavigate: true });
    },
    [hydrateAuthenticatedSession]
  );

  const loginWithGoogle = useCallback(async () => {
    setAuthError('');
    setWelcomeBanner(null);
    try {
      await startGoogleOAuthWeb();
    } catch (err) {
      throw translateSupabaseError(err, 'Impossible de démarrer la connexion avec Google.');
    }
  }, []);

  const resetAllLocalSession = useCallback(() => {
    setAuthToken(null);
    setUser(null);
    setHistory([]);
    setInMainApp(false);
    setWelcomeBanner(null);
    setPasswordRecoveryActive(false);
    setActiveTab('ce_mois');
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
    setScreen('welcome');
  }, [mode]);

  const logoutUser = useCallback(async () => {
    try {
      await cycleaApi.logout(authToken || '');
    } catch {
      // Proceed with client state clear
    }
    setAuthToken(null);
    setUser(null);
    setHistory([]);
    setInMainApp(false);
    setWelcomeBanner(null);
    setPasswordRecoveryActive(false);
    setActiveTab('ce_mois');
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
        setInMainApp(false);
      } else {
        goTo('signup');
      }
    },
    [authToken, goTo, setMode, updateDraft]
  );

  const syncUserSession = useCallback(
    (nextUser: PublicUserProfile, nextToken?: string) => {
      setUser(nextUser);
      if (nextToken) {
        setAuthToken(nextToken);
      }
      applyProfileVisualPrefs(nextUser);
    },
    [applyProfileVisualPrefs]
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
      authLoading,
      authError,
      welcomeBanner,
      passwordRecoveryActive,
      draft,
      hasSavedProgress,
      inMainApp,
      activeTab,
      language,
      localeSettings,
      clearAuthError,
      setAuthError,
      dismissWelcomeBanner,
      clearPasswordRecovery,
      setActiveTab,
      requestedSettingsSection,
      openSettingsSection,
      clearRequestedSettingsSection,
      setLanguage,
      setLocaleSettings,
      enterMainApp,
      exitToOnboardingScreen,
      goTo,
      goBack,
      updateDraft,
      registerUser,
      loginUser,
      loginWithGoogle,
      logoutUser,
      saveCycleProfile,
      completeSetup,
      syncUserSession,
      clearLocalDraft,
      resetAllLocalSession,
      exportMyData,
    }),
    [
      activeTab,
      authError,
      authLoading,
      authToken,
      clearAuthError,
      clearLocalDraft,
      clearPasswordRecovery,
      clearRequestedSettingsSection,
      completeSetup,
      dismissWelcomeBanner,
      draft,
      enterMainApp,
      exitToOnboardingScreen,
      exportMyData,
      goBack,
      goTo,
      hasSavedProgress,
      history,
      inMainApp,
      language,
      localeSettings,
      loginUser,
      loginWithGoogle,
      logoutUser,
      openSettingsSection,
      passwordRecoveryActive,
      registerUser,
      requestedSettingsSection,
      resetAllLocalSession,
      saveCycleProfile,
      screen,
      setLanguage,
      setLocaleSettings,
      syncUserSession,
      updateDraft,
      user,
      welcomeBanner,
    ]
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return ctx;
}
