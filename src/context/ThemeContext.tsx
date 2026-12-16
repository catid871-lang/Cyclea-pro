import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CYCLEA_STORAGE_KEYS, type ThemeMode } from '../design/tokens';
import type { TextScale } from '../shared/validation';

interface AppearancePrefsState {
  textScale: TextScale;
  reducedMotion: boolean;
  highContrast: boolean;
}

interface ThemeContextValue {
  mode: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  setMode: (mode: ThemeMode) => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
  highContrast: boolean;
  setHighContrast: (high: boolean) => void;
  applyAppearancePrefs: (prefs: {
    themeMode?: ThemeMode;
    textScale?: TextScale;
    reducedMotion?: boolean;
    highContrast?: boolean;
  }) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredThemeMode(): ThemeMode {
  try {
    const raw = localStorage.getItem(CYCLEA_STORAGE_KEYS.themeMode);
    if (raw === 'light' || raw === 'dark' || raw === 'auto') {
      return raw;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'auto';
}

function readStoredAppearance(): AppearancePrefsState {
  try {
    const raw = localStorage.getItem(CYCLEA_STORAGE_KEYS.appearance);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppearancePrefsState>;
      return {
        textScale:
          parsed.textScale === 'large' || parsed.textScale === 'xlarge' ? parsed.textScale : 'normal',
        reducedMotion: Boolean(parsed.reducedMotion),
        highContrast: Boolean(parsed.highContrast),
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { textScale: 'normal', reducedMotion: false, highContrast: false };
}

function getSystemDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return true;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readStoredThemeMode);
  const [appearance, setAppearance] = useState<AppearancePrefsState>(readStoredAppearance);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemDark);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    mode === 'dark' || (mode === 'auto' && systemDark) ? 'dark' : 'light';

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [resolvedTheme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textScale = appearance.textScale;
    root.dataset.reducedMotion = appearance.reducedMotion ? 'true' : 'false';
    root.dataset.highContrast = appearance.highContrast ? 'true' : 'false';
    try {
      localStorage.setItem(CYCLEA_STORAGE_KEYS.appearance, JSON.stringify(appearance));
    } catch {
      // Ignore storage errors
    }
  }, [appearance]);

  const setMode = (nextMode: ThemeMode) => {
    setModeState(nextMode);
    try {
      localStorage.setItem(CYCLEA_STORAGE_KEYS.themeMode, nextMode);
    } catch {
      // Ignore storage errors
    }
  };

  const setTextScale = (textScale: TextScale) => {
    setAppearance((prev) => ({ ...prev, textScale }));
  };

  const setReducedMotion = (reducedMotion: boolean) => {
    setAppearance((prev) => ({ ...prev, reducedMotion }));
  };

  const setHighContrast = (highContrast: boolean) => {
    setAppearance((prev) => ({ ...prev, highContrast }));
  };

  const applyAppearancePrefs = (prefs: {
    themeMode?: ThemeMode;
    textScale?: TextScale;
    reducedMotion?: boolean;
    highContrast?: boolean;
  }) => {
    if (prefs.themeMode) {
      setMode(prefs.themeMode);
    }
    setAppearance((prev) => ({
      textScale: prefs.textScale ?? prev.textScale,
      reducedMotion: prefs.reducedMotion ?? prev.reducedMotion,
      highContrast: prefs.highContrast ?? prev.highContrast,
    }));
  };

  const value = useMemo(
    () => ({
      mode,
      resolvedTheme,
      setMode,
      textScale: appearance.textScale,
      setTextScale,
      reducedMotion: appearance.reducedMotion,
      setReducedMotion,
      highContrast: appearance.highContrast,
      setHighContrast,
      applyAppearancePrefs,
    }),
    [appearance, mode, resolvedTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
