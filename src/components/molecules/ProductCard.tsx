'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { Price } from '@/components/atoms/Price';
import { Rating } from '@/components/atoms/Rating';
import { AddToCartButton } from '@/components/molecules/AddToCartButton';
import type { Product } from '@/types/product';

const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
`;

const ImageBox = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: 8px;
  background: #fff;

  img {
    object-fit: contain;
    padding: 1rem;
  }
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
`;

// İlk satırdaki görseller ekranda hemen göründüğü için onları lazy yüklemiyorum (LCP için).
export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <Card>
      <Link href={`/products/${product.id}`}>
        <ImageBox>
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
            loading={eager ? 'eager' : 'lazy'}
          />
        </ImageBox>
        <Title>{product.title}</Title>
      </Link>
      <Meta>
        <Rating {...product.rating} />
        <Price value={product.price} />
      </Meta>
      <AddToCartButton product={product} />
    </Card>
  );
}
