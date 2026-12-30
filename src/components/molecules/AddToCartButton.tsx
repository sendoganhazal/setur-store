'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/atoms/Button';
import { useCart } from '@/contexts/CartContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import type { Product } from '@/types/product';

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const { t } = usePreferences();
  const [added, setAdded] = useState(false);

  // Kullanıcıya geri bildirim veriyorum; bileşen kapanırsa zamanlayıcıyı temizliyorum.
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <Button
      type="button"
      onClick={() => {
        add(product);
        setAdded(true);
      }}
    >
      <span aria-live="polite">{added ? t.added : t.addToCart}</span>
    </Button>
  );
}
