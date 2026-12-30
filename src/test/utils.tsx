import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { CartProvider } from '@/contexts/CartContext';
import { PreferencesProvider } from '@/contexts/PreferencesContext';
import type { Locale } from '@/lib/i18n';
import type { Product } from '@/types/product';

export const product = (over: Partial<Product> = {}): Product => ({
  id: 1,
  title: 'Cotton Jacket',
  price: 55.99,
  description: 'Warm jacket',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/1.jpg',
  rating: { rate: 4.7, count: 500 },
  ...over,
});

export const renderWithProviders = (ui: ReactElement, locale: Locale = 'tr') =>
  render(
    <PreferencesProvider initialLocale={locale} initialTheme="light">
      <CartProvider>{ui}</CartProvider>
    </PreferencesProvider>,
  );
