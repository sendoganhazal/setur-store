'use client';

import Link from 'next/link';
import styled from 'styled-components';
import { usePreferences } from '@/contexts/PreferencesContext';
import { buildQuery, type Filters } from '@/lib/filters';

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;

  a,
  span {
    padding: 0.45rem 0.8rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background-color: var(--surface);
  }

  a[aria-current='page'] {
    background: var(--accent);
    color: var(--accent-text);
  }

  span {
    opacity: 0.4;
  }
`;

// Gerçek linkler kullanıyorum; sayfalama JavaScript olmadan da çalışıyor ve aktif filtreler korunuyor.
export function Pagination({ filters, totalPages }: { filters: Filters; totalPages: number }) {
  const { t } = usePreferences();
  if (totalPages <= 1) return null;
  const { page } = filters;
  const href = (p: number) => buildQuery({ ...filters, page: p });

  return (
    <Nav aria-label={t.pages}>
      {page > 1 ? <Link href={href(page - 1)}>{t.prev}</Link> : <span>{t.prev}</span>}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link key={p} href={href(p)} aria-current={p === page ? 'page' : undefined}>
          {p}
        </Link>
      ))}
      {page < totalPages ? <Link href={href(page + 1)}>{t.next}</Link> : <span>{t.next}</span>}
    </Nav>
  );
}
