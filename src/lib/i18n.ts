export const locales = ['tr', 'en'] as const;
export type Locale = (typeof locales)[number];

const tr = {
  store: 'Mağaza', cart: 'Sepet', search: 'Ürün ara', category: 'Kategori', all: 'Tümü',
  min: 'En düşük fiyat', max: 'En yüksek fiyat', sort: 'Sıralama', sortDefault: 'Varsayılan',
  sortAsc: 'Fiyat: artan', sortDesc: 'Fiyat: azalan', apply: 'Uygula', clear: 'Temizle',
  noResults: 'Aramana uygun ürün bulunamadı.', prev: 'Önceki', next: 'Sonraki', pages: 'Sayfalama',
  addToCart: 'Sepete Ekle', added: 'Eklendi', emptyCart: 'Sepetin boş.', remove: 'Kaldır',
  total: 'Toplam', back: 'Ürünlere dön', reviews: 'değerlendirme', rating: 'Puan', quantity: 'Adet',
  increase: 'Artır', decrease: 'Azalt', theme: 'Temayı değiştir', language: 'Dil',
  error: 'Bir şeyler ters gitti.', retry: 'Tekrar dene', notFound: 'Ürün bulunamadı.',
  description: 'Fake Store ürünlerini listele, filtrele ve sepete ekle.',
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  store: 'Store', cart: 'Cart', search: 'Search products', category: 'Category', all: 'All',
  min: 'Min price', max: 'Max price', sort: 'Sort', sortDefault: 'Default',
  sortAsc: 'Price: low to high', sortDesc: 'Price: high to low', apply: 'Apply', clear: 'Clear',
  noResults: 'No products match your search.', prev: 'Previous', next: 'Next', pages: 'Pagination',
  addToCart: 'Add to cart', added: 'Added', emptyCart: 'Your cart is empty.', remove: 'Remove',
  total: 'Total', back: 'Back to products', reviews: 'reviews', rating: 'Rating', quantity: 'Quantity',
  increase: 'Increase', decrease: 'Decrease', theme: 'Toggle theme', language: 'Language',
  error: 'Something went wrong.', retry: 'Try again', notFound: 'Product not found.',
  description: 'Browse, filter and add Fake Store products to your cart.',
};

export const dictionaries: Record<Locale, Dictionary> = { tr, en };

export const toLocale = (value: string | undefined): Locale => (value === 'en' ? 'en' : 'tr');

export const formatPrice = (price: number, locale: Locale) =>
  new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-US', { style: 'currency', currency: 'USD' }).format(price);
