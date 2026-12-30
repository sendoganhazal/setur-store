'use client';

import { type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { Button, GhostButton } from '@/components/atoms/Button';
import { Input, Label, Select } from '@/components/atoms/Field';
import { usePreferences } from '@/contexts/PreferencesContext';
import { buildQuery, parseFilters, type Filters } from '@/lib/filters';

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  align-items: end;

  @media (min-width: 600px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: 2fr 1.5fr 1fr 1fr 1.5fr auto auto;
  }
`;

export function FilterBar({ filters, categories }: { filters: Filters; categories: string[] }) {
  const router = useRouter();
  const { t } = usePreferences();

  // Tek doğruluk kaynağım URL; formu gönderince sadece adresi güncelliyorum, listeyi sunucu üretiyor.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    // Filtre değişince 1. sayfaya dönüyorum (page'i bilerek göndermiyorum).
    router.push(buildQuery(parseFilters(data)));
  };

  return (
    // key sayesinde geri/ileri tuşunda form alanları URL ile eşleşiyor.
    <Form key={buildQuery(filters)} onSubmit={submit} action="/" role="search">
      <Label>
        {t.search}
        <Input type="search" name="q" defaultValue={filters.q} />
      </Label>
      <Label>
        {t.category}
        <Select name="category" defaultValue={filters.category}>
          <option value="">{t.all}</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </Label>
      <Label>
        {t.min}
        <Input type="number" name="min" min="0" step="any" defaultValue={filters.min} />
      </Label>
      <Label>
        {t.max}
        <Input type="number" name="max" min="0" step="any" defaultValue={filters.max} />
      </Label>
      <Label>
        {t.sort}
        <Select name="sort" defaultValue={filters.sort ?? ''}>
          <option value="">{t.sortDefault}</option>
          <option value="price-asc">{t.sortAsc}</option>
          <option value="price-desc">{t.sortDesc}</option>
        </Select>
      </Label>
      <Button type="submit">{t.apply}</Button>
      <GhostButton type="button" onClick={() => router.push('/')}>
        {t.clear}
      </GhostButton>
    </Form>
  );
}
