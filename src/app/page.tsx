import { Pagination } from '@/components/molecules/Pagination';
import { FilterBar } from '@/components/organisms/FilterBar';
import { ProductGrid } from '@/components/organisms/ProductGrid';
import { getProducts } from '@/lib/api';
import { applyFilters, paginate, parseFilters, type SearchParams } from '@/lib/filters';

export default async function HomePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const filters = parseFilters(await searchParams);
  const products = await getProducts();
  // Sıra önemli: önce filtreliyorum, sonra sayfalıyorum; yoksa filtre sadece o sayfaya uygulanır.
  const { items, page, totalPages } = paginate(applyFilters(products, filters), filters.page);
  const categories = [...new Set(products.map((p) => p.category))].sort();

  return (
    <>
      <FilterBar filters={filters} categories={categories} />
      <ProductGrid products={items} />
      <Pagination filters={{ ...filters, page }} totalPages={totalPages} />
    </>
  );
}
