import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetail } from '@/components/organisms/ProductDetail';
import { getProduct } from '@/lib/api';

interface Props {
  params: Promise<{ id: string }>;
}

// Meta tag'leri ürün verisinden üretiyorum. Next aynı fetch'i tekilleştirdiği için çift istek gitmiyor.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).id);
  if (!product) return {};
  return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).id);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
