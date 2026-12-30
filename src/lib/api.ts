import type { Product } from '@/types/product';

// Adresi env'den okuyorum; böylece testte veya yerelde sahte bir sunucuya yönlendirebiliyorum.
const BASE_URL = process.env.FAKE_STORE_URL ?? 'https://fakestoreapi.com';

// API dokümantasyonunda offset desteği yok (sadece limit ve sort var).
// Bu yüzden tüm listeyi tek seferde alıp filtreleme ve sayfalamayı sunucuda kendim yapıyorum.
// Zaten filtre ve arama da API'de olmadığı için tüm listeye ihtiyacım var.
const FETCH_LIMIT = 1000;

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products?limit=${FETCH_LIMIT}&offset=0`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Ürünler alınamadı (${res.status})`);
  return res.json();
}

export async function getProduct(id: string): Promise<Product | null> {
  // Geçersiz bir id için boşuna istek atmıyorum.
  if (!/^\d+$/.test(id)) return null;

  const res = await fetch(`${BASE_URL}/products/${id}`, { next: { revalidate: 300 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Ürün alınamadı (${res.status})`);

  // Olmayan bir id'de API'nin boş gövde dönebildiğini hesaba katıyorum.
  const body = await res.text();
  return body && body !== 'null' ? (JSON.parse(body) as Product) : null;
}
