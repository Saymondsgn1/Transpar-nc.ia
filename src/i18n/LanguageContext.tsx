import { createContext, useContext } from 'react';
import type { TranslationSchema } from './translations';

export type Locale = 'pt' | 'es' | 'en' | 'zh';

export type LocaleOption = {
  code: Locale;
  label: string;
  short: string;
  htmlLang: string;
};

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'pt', label: 'Português', short: 'PT', htmlLang: 'pt-BR' },
  { code: 'es', label: 'Español', short: 'ES', htmlLang: 'es' },
  { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' },
  { code: 'zh', label: '中文', short: 'ZH', htmlLang: 'zh-CN' },
];

export type LanguageContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationSchema;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
