'use client';

import styled from 'styled-components';
import { usePreferences } from '@/contexts/PreferencesContext';
import { formatPrice } from '@/lib/i18n';

const Value = styled.strong`
  font-size: 1.1rem;
`;

export function Price({ value }: { value: number }) {
  const { locale } = usePreferences();
  return <Value>{formatPrice(value, locale)}</Value>;
}
