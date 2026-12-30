'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem, Product } from '@/types/product';

export const CART_KEY = 'cart';

interface CartValue {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product) => void;
  setQuantity: (id: number, quantity: number) => void;
  remove: (id: number) => void;
}

const CartContext = createContext<CartValue | null>(null);

// localStorage bozuk ya da erişilemez olabilir; uygulamanın bu yüzden çökmesini istemiyorum.
function readCart(): CartItem[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(CART_KEY) ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(
      (i): i is CartItem => typeof i?.id === 'number' && typeof i?.price === 'number' && i?.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Sunucuda localStorage olmadığı için boş başlıyorum, yoksa hydration hatası alırım.
  // null = "henüz okumadım"; bu sayede kayıtlı sepetin üzerine boş dizi yazmıyorum.
  const [stored, setStored] = useState<CartItem[] | null>(null);

  useEffect(() => {
    setStored(readCart());
    // Başka sekmede sepet değişirse burayı da güncelliyorum.
    const sync = (e: StorageEvent) => e.key === CART_KEY && setStored(readCart());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  useEffect(() => {
    if (stored === null) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(stored));
    } catch {
      // Kota doluysa sepet sadece bellekte kalıyor.
    }
  }, [stored]);

  const value = useMemo<CartValue>(() => {
    const items = stored ?? [];
    return {
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      // Kuruş hatası birikmesin diye toplamı tam sayı üzerinden hesaplıyorum.
      total: items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0) / 100,
      add: ({ id, title, price, image }) =>
        setStored((prev) => {
          const list = prev ?? readCart();
          return list.some((i) => i.id === id)
            ? list.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
            : [...list, { id, title, price, image, quantity: 1 }];
        }),
      setQuantity: (id, quantity) =>
        setStored((prev) =>
          (prev ?? []).flatMap((i) => (i.id !== id ? [i] : quantity > 0 ? [{ ...i, quantity }] : [])),
        ),
      remove: (id) => setStored((prev) => (prev ?? []).filter((i) => i.id !== id)),
    };
  }, [stored]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart, CartProvider içinde kullanılmalı');
  return context;
}
