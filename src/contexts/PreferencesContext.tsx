'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { dictionaries, type Dictionary, type Locale } from '@/lib/i18n';

export type Theme = 'light' | 'dark';

interface PreferencesValue {
  locale: Locale;
  t: Dictionary;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

const saveCookie = (name: string, value: string) => {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
};

interface Props {
  initialLocale: Locale;
  initialTheme: Theme;
  children: ReactNode;
}

// Dil ve temayı cookie'de tutuyorum; sunucu doğru HTML'i ilk seferde üretiyor, ekran yanıp sönmüyor.
export function PreferencesProvider({ initialLocale, initialTheme, children }: Props) {
  const router = useRouter();
  const [theme, setTheme] = useState(initialTheme);

  const value: PreferencesValue = {
    locale: initialLocale,
    t: dictionaries[initialLocale],
    theme,
    setLocale: (locale) => {
      saveCookie('locale', locale);
      router.refresh();
    },
    toggleTheme: () => {
      const next = theme === 'light' ? 'dark' : 'light';
      setTheme(next);
      saveCookie('theme', next);
      document.documentElement.dataset.theme = next;
    },
  };

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences, PreferencesProvider içinde kullanılmalı');
  return context;
}
