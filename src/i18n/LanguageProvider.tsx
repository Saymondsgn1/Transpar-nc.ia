import React, { useEffect, useMemo, useState } from 'react';
import {
  LanguageContext,
  LOCALE_OPTIONS,
  type LanguageContextValue,
  type Locale,
} from './LanguageContext';
import { TRANSLATIONS } from './translations';

const STORAGE_KEY = 'transparencia_locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'pt';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'es' || saved === 'en' || saved === 'zh') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'pt';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const meta = LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];
    document.documentElement.lang = meta.htmlLang;
    document.title = TRANSLATIONS[locale].meta.documentTitle;
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: TRANSLATIONS[locale],
    }),
    [locale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
