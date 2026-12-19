import { en } from './i18n.en';
import { ru } from './i18n.ru';

export const LANGS = ['ru', 'en'];
export const translations = { ru, en };
export const DEFAULT_LANG = 'ru';

export function normalizeLang(value) {
  return value === 'en' ? 'en' : 'ru';
}

export function readStoredLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const stored = window.localStorage.getItem('portfolio-lang');
    if (stored === 'ru' || stored === 'en') return stored;
  } catch {
    /* localStorage can be unavailable (private mode) */
  }
  return DEFAULT_LANG;
}
