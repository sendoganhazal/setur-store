import type { Product } from '@/types/product';

export const PAGE_SIZE = 10;

export type Sort = 'price-asc' | 'price-desc';

export interface Filters {
  q: string;
  category: string;
  min?: number;
  max?: number;
  sort?: Sort;
  page: number;
}

export type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? '';

const toPrice = (value: string) => {
  const n = Number(value);
  return value.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : undefined;
};

// URL'i kullanıcı elle değiştirebileceği için her parametreyi burada doğruluyorum.
export function parseFilters(params: SearchParams): Filters {
  const sort = first(params.sort);
  const page = Number(first(params.page));
  return {
    q: first(params.q).trim(),
    category: first(params.category),
    min: toPrice(first(params.min)),
    max: toPrice(first(params.max)),
    sort: sort === 'price-asc' || sort === 'price-desc' ? sort : undefined,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function applyFilters(products: Product[], { q, category, min, max, sort }: Filters): Product[] {
  // Türkçe İ/ı sorunu yaşamamak için karşılaştırmayı sabit bir locale ile yapıyorum (başlıklar İngilizce).
  const needle = q.toLocaleLowerCase('en');
  const result = products.filter(
    (p) =>
      (!needle || p.title.toLocaleLowerCase('en').includes(needle)) &&
      (!category || p.category === category) &&
      (min === undefined || p.price >= min) &&
      (max === undefined || p.price <= max),
  );
  if (sort) result.sort((a, b) => (sort === 'price-asc' ? a.price - b.price : b.price - a.price));
  return result;
}

export function paginate<T>(items: T[], page: number, size = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  // Sayfa numarası aralık dışındaysa boş ekran yerine son sayfayı gösteriyorum.
  const current = Math.min(page, totalPages);
  return { items: items.slice((current - 1) * size, current * size), page: current, totalPages };
}

export function buildQuery(filters: Filters): string {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.category) params.set('category', filters.category);
  if (filters.min !== undefined) params.set('min', String(filters.min));
  if (filters.max !== undefined) params.set('max', String(filters.max));
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.page > 1) params.set('page', String(filters.page));
  const query = params.toString();
  return query ? `/?${query}` : '/';
}
