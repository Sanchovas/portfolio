import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { normalizeLang, readStoredLang, translations } from './i18n';

const AppContext = createContext(null);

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
  const [theme, setTheme] = useState(readTheme);
  const [lang, setLangState] = useState(readStoredLang);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;

    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* ignore */
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#141413' : '#F9F8F6');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;

    try {
      window.localStorage.setItem('portfolio-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  const setLang = useCallback((next) => {
    setLangState(normalizeLang(next));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      lang,
      setLang,
      t: translations[lang],
    }),
    [theme, toggleTheme, lang, setLang],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside <AppProvider>');
  return context;
}
