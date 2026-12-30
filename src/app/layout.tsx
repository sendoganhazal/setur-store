import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Header } from '@/components/organisms/Header';
import { CartProvider } from '@/contexts/CartContext';
import { PreferencesProvider } from '@/contexts/PreferencesContext';
import { dictionaries } from '@/lib/i18n';
import { getPreferences } from '@/lib/preferences';
import StyledRegistry from '@/lib/registry';
import './globals.css';
import { Urbanist } from 'next/font/google';
const urbanist = Urbanist({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-urbanist',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getPreferences();
  const t = dictionaries[locale];
  return { title: t.store, description: t.description };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { locale, theme } = await getPreferences();

  return (
    <html lang={locale} data-theme={theme} className={urbanist.variable}>
      <body>
        <StyledRegistry>
          <PreferencesProvider initialLocale={locale} initialTheme={theme}>
            <CartProvider>
              <Header />
              <main>{children}</main>
            </CartProvider>
          </PreferencesProvider>
        </StyledRegistry>
      </body>
    </html>
  );
}
