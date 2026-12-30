import { applyFilters, buildQuery, paginate, parseFilters } from '@/lib/filters';
import { product } from '@/test/utils';

const list = [
  product({ id: 1, title: 'Gold Ring', price: 100, category: 'jewelery' }),
  product({ id: 2, title: 'Cotton Jacket', price: 50 }),
  product({ id: 3, title: 'SSD Drive', price: 200, category: 'electronics' }),
];
const ids = (params: Record<string, string>) => applyFilters(list, parseFilters(params)).map((p) => p.id);

describe('filtreler', () => {
  it('başlığa göre büyük/küçük harf duyarsız arar', () => expect(ids({ q: 'ssd' })).toEqual([3]));
  it('kategoriye göre filtreler', () => expect(ids({ category: 'jewelery' })).toEqual([1]));
  it('fiyat aralığının sınırlarını dahil eder', () => expect(ids({ min: '50', max: '100' })).toEqual([1, 2]));
  it('fiyata göre iki yönde sıralar', () => {
    expect(ids({ sort: 'price-asc' })).toEqual([2, 1, 3]);
    expect(ids({ sort: 'price-desc' })).toEqual([3, 1, 2]);
  });
  it('geçersiz parametreleri yok sayar', () => {
    expect(parseFilters({ min: 'abc', max: '-1', sort: 'x', page: '0', q: ['  a ', 'b'] })).toEqual({
      q: 'a', category: '', min: undefined, max: undefined, sort: undefined, page: 1,
    });
  });
  it('sayfa başına 10 ürün verir ve aralık dışı sayfayı sona çeker', () => {
    const items = Array.from({ length: 23 }, (_, i) => i);
    expect(paginate(items, 1).items).toHaveLength(10);
    expect(paginate(items, 99)).toEqual({ items: [20, 21, 22], page: 3, totalPages: 3 });
    expect(paginate([], 1).totalPages).toBe(1);
  });
  it('URL üretirken boş değerleri atlar', () => {
    expect(buildQuery(parseFilters({}))).toBe('/');
    expect(buildQuery(parseFilters({ q: 'a', category: 'x', min: '0', max: '9', sort: 'price-asc', page: '2' }))).toBe(
      '/?q=a&category=x&min=0&max=9&sort=price-asc&page=2',
    );
  });
});
