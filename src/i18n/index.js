import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from './locales/en';
import pt from './locales/pt';

const translations = { en, pt };

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'pt', label: 'PT', name: 'Português', flag: '🇧🇷' },
];

const I18nContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: en,
});

function resolveInitialLanguage(defaultLanguage) {
  if (typeof window === 'undefined') return defaultLanguage;
  const stored = window.localStorage.getItem('language');
  if (stored && translations[stored]) return stored;
  const browser = (window.navigator.language || '').toLowerCase();
  if (browser.startsWith('pt')) return 'pt';
  return defaultLanguage;
}

export function I18nProvider({ children, defaultLanguage = 'en' }) {
  const [language, setLanguage] = useState(() => resolveInitialLanguage(defaultLanguage));

  useEffect(() => {
    window.localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    const t = translations[language] || translations.en;
    return { language, setLanguage, t };
  }, [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  return useContext(I18nContext);
}
