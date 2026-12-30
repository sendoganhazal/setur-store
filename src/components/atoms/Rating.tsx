'use client';

import styled from 'styled-components';
import { usePreferences } from '@/contexts/PreferencesContext';

const Wrapper = styled.span`
  color: var(--muted);
  font-size: 0.9rem;
`;

export function Rating({ rate, count }: { rate: number; count: number }) {
  const { t } = usePreferences();
  return (
    <Wrapper aria-label={`${t.rating}: ${rate} / 5, ${count} ${t.reviews}`}>
      ★ {rate.toFixed(1)} ({count})
    </Wrapper>
  );
}
