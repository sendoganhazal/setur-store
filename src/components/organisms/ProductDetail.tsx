'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { Price } from '@/components/atoms/Price';
import { Rating } from '@/components/atoms/Rating';
import { AddToCartButton } from '@/components/molecules/AddToCartButton';
import { usePreferences } from '@/contexts/PreferencesContext';
import type { Product } from '@/types/product';

const Layout = styled.article`
  display: grid;
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ImageBox = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: 12px;
  background: #fff;

  img {
    object-fit: contain;
    padding: 2rem;
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
`;

export function ProductDetail({ product }: { product: Product }) {
  const { t } = usePreferences();
  return (
    <>
      <p>
        <Link href="/">← {t.back}</Link>
      </p>
      <Layout>
        <ImageBox>
          <Image src={product.image} alt={product.title} fill sizes="(max-width: 768px) 100vw, 50vw" loading="eager" />
        </ImageBox>
        <Info>
          <h1>{product.title}</h1>
          <Rating {...product.rating} />
          <p>{product.description}</p>
          <Price value={product.price} />
          <AddToCartButton product={product} />
        </Info>
      </Layout>
    </>
  );
}
