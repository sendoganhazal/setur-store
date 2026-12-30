'use client';

import Link from 'next/link';
import styled from 'styled-components';
import { GhostButton } from '@/components/atoms/Button';
import { useCart } from '@/contexts/CartContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { locales } from '@/lib/i18n';

const Bar = styled.header`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
`;

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;

  button[aria-pressed='true'] {
    border-color: var(--accent);
    font-weight: 700;
  }
`;

export function Header() {
  const { count } = useCart();
  const { t, locale, setLocale, toggleTheme } = usePreferences();

  return (
    <Bar>
      <Link href="/">
        <strong>{t.store}</strong>
      </Link>
      <Actions>
        <div role="group" aria-label={t.language}>
          {locales.map((l) => (
            <GhostButton key={l} type="button" aria-pressed={l === locale} onClick={() => setLocale(l)}>
              {l.toUpperCase()}
            </GhostButton>
          ))}
        </div>
        <GhostButton type="button" onClick={toggleTheme} aria-label={t.theme}>
          ◐
        </GhostButton>
        <Link href="/cart">
          {t.cart} (<span data-testid="cart-count">{count}</span>)
        </Link>
      </Actions>
    </Bar>
  );
}
