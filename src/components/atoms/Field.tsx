'use client';

import styled from 'styled-components';

export const Label = styled.label`
  display: grid;
  gap: 0.25rem;
  font-size: 0.85rem;
  color: var(--muted);
`;

const control = `
  width: 100%;
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  font: inherit;
`;

export const Input = styled.input`${control}`;
export const Select = styled.select`${control}`;
