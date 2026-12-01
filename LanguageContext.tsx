import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Language, TranslationKey } from '@/lib/i18n';
import { translate } from '@/lib/i18n';

type LanguageContextValue = {
  lang: Language;
  setLang: (l: Language) => void;
  toggle: () => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'fitsculpt-lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') {
        setLangState(saved);
      }
    })();
  }, []);

  const setLang = (l: Language) => {
    setLangState(l);
    AsyncStorage.setItem(STORAGE_KEY, l);
  };

  const toggle = () => setLang(lang === 'en' ? 'ar' : 'en');

  const t = (key: TranslationKey, params?: Record<string, string | number>) =>
    translate(lang, key, params);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
