'use client';

import styled from 'styled-components';
import { ProductCard } from '@/components/molecules/ProductCard';
import { usePreferences } from '@/contexts/PreferencesContext';
import type { Product } from '@/types/product';

// Mobilde tek sütun, desktop'ta istenen 4'lü düzen. Tablette 2 sütun kullanıyorum.
const Grid = styled.ul`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding: 0;
  list-style: none;

  li {
    display: grid;
  }

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export function ProductGrid({ products }: { products: Product[] }) {
  const { t } = usePreferences();
  if (products.length === 0) return <p role="status">{t.noResults}</p>;
  return (
    <Grid>
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductCard product={p} eager={i < 4} />
        </li>
      ))}
    </Grid>
  );
}
