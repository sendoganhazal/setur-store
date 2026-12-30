'use client';

import styled from 'styled-components';

export const Button = styled.button`
  padding: 0.6rem 1rem;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: var(--accent);
  color: var(--accent-text);
  font: inherit;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

export const GhostButton = styled(Button)`
  background: var(--surface);
  border-color: var(--border);
  color: var(--text);
`;
