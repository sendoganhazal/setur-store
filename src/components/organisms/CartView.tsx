'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { GhostButton } from '@/components/atoms/Button';
import { Price } from '@/components/atoms/Price';
import { useCart } from '@/contexts/CartContext';
import { usePreferences } from '@/contexts/PreferencesContext';

const Row = styled.li`
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border);

  img {
    object-fit: contain;
    background: #fff;
    border-radius: 8px;
  }
`;

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  margin-top: 0.5rem;
`;

export function CartView() {
  const { items, total, setQuantity, remove } = useCart();
  const { t } = usePreferences();

  return (
    <section>
      <h1>{t.cart}</h1>
      {items.length === 0 ? (
        <p>
          {t.emptyCart} <Link href="/">{t.back}</Link>
        </p>
      ) : (
        <>
          <ul style={{ padding: 0 }}>
            {items.map((item) => (
              <Row key={item.id}>
                <Image src={item.image} alt="" width={64} height={64} />
                <div>
                  <Link href={`/products/${item.id}`}>{item.title}</Link>
                  <Controls>
                    <GhostButton
                      type="button"
                      aria-label={`${t.decrease}: ${item.title}`}
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </GhostButton>
                    <span aria-label={t.quantity}>{item.quantity}</span>
                    <GhostButton
                      type="button"
                      aria-label={`${t.increase}: ${item.title}`}
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </GhostButton>
                    <GhostButton type="button" onClick={() => remove(item.id)}>
                      {t.remove}
                    </GhostButton>
                    <Price value={item.price * item.quantity} />
                  </Controls>
                </div>
              </Row>
            ))}
          </ul>
          <p>
            {t.total}: <Price value={total} />
          </p>
        </>
      )}
    </section>
  );
}
