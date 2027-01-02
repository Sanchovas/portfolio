import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { DEFAULT_LANG, normalizeLang, readStoredLang, translations } from './i18n';
import { THEME_COLORS } from './constants';

const AppContext = createContext(null);
const defaultPreferences = { theme: 'light', lang: DEFAULT_LANG };

function readTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem('portfolio-theme');
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    /* localStorage can be unavailable (private mode) */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function AppProvider({ children }) {
  const [preferences, setPreferences] = useState(null);
  const { theme, lang } = preferences ?? defaultPreferences;
  const ready = preferences !== null;

  // The prerender and the first hydration render must use the same preferences.
  useLayoutEffect(() => {
    setPreferences({ theme: readTheme(), lang: readStoredLang() });
  }, []);

  useLayoutEffect(() => {
    if (!preferences) return;
    const { theme, lang } = preferences;
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    root.lang = lang;

    try {
      window.localStorage.setItem('portfolio-theme', theme);
      window.localStorage.setItem('portfolio-lang', lang);
    } catch {
      /* ignore */
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', THEME_COLORS[theme]);
  }, [preferences]);

  const toggleTheme = useCallback(() => {
    setPreferences((current) => {
      const { theme, lang } = current ?? defaultPreferences;
      return { theme: theme === 'dark' ? 'light' : 'dark', lang };
    });
  }, []);

  const setLang = useCallback((next) => {
    setPreferences((current) => ({ ...(current ?? defaultPreferences), lang: normalizeLang(next) }));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      lang,
      ready,
      setLang,
      t: translations[lang],
    }),
    [theme, toggleTheme, lang, ready, setLang],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside <AppProvider>');
  return context;
}
