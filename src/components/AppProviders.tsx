import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { MotionConfig } from 'motion/react';
import type { Language } from '@/lib/creator-data';

export type ThemeMode = 'dark' | 'light';

interface AppPreferencesContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const THEME_KEY = 'lofty-cobalt-theme';
const PREF_EVENT = 'lofty-preferences-change';

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(PREF_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(PREF_EVENT, onStoreChange);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch {
    return 'light';
  }
}

function getLanguageSnapshot(): Language {
  try {
    const saved = localStorage.getItem('lofty-lang');
    return saved === 'am' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(
  null
);

export function AppProviders({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore<ThemeMode>(
    subscribe,
    getThemeSnapshot,
    () => 'light'
  );
  const language = useSyncExternalStore<Language>(
    subscribe,
    getLanguageSnapshot,
    () => 'en'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setTheme = useCallback((mode: ThemeMode) => {
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch {
      // Ignore storage access restrictions
    }
    document.documentElement.classList.toggle('dark', mode === 'dark');
    window.dispatchEvent(new Event(PREF_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const setLanguage = useCallback((lang: Language) => {
    try {
      localStorage.setItem('lofty-lang', lang);
    } catch {
      // Ignore storage access restrictions
    }
    document.documentElement.lang = lang;
    window.dispatchEvent(new Event(PREF_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'am' : 'en');
  }, [language, setLanguage]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      language,
      setLanguage,
      toggleLanguage,
    }),
    [theme, toggleTheme, setTheme, language, setLanguage, toggleLanguage]
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error('useAppPreferences must be used within AppProviders');
  }
  return ctx;
}
