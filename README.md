# Setur Store

Fake Store API ile ürün listeleme, ürün detayı ve sepet uygulaması.

## Kurulum
Node 20.9+ gerekir.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

`FAKE_STORE_URL` ortam değişkeni ile farklı bir API adresi verilebilir.

## Teknolojiler
Next.js (App Router), React, TypeScript, Styled Components, Context API, Jest + Testing Library.

## Özellikler
- 10'lu sayfalama; desktop'ta 4, tablette 2, mobilde 1 sütun
- Arama, kategori, fiyat aralığı ve fiyat sıralaması, hepsi URL parametrelerinde
- Sunucuda render edilen liste ve detay; ürüne özel `title` ve `description`
- `localStorage`'da saklanan, context ile yönetilen sepet
- TR/EN dil desteği, açık/koyu tema, `next/image`

## Aldığım kararlar
- **Sayfalama:** API dokümantasyonunda `offset` yok (yalnızca `limit` ve `sort`). İsteği `limit` ve `offset` ile atıyorum ama tüm listeyi alıp sunucuda filtreleyip sayfalıyorum. Böylece filtreler sadece görünen sayfaya değil, tüm ürünlere uygulanıyor. Katalog büyükse bunun API tarafında yapılması gerekir.
- **Dil ve tema cookie'de:** Sunucu doğru HTML'i ilk seferde üretiyor. Karşılığında sayfalar dinamik render ediliyor.
- Ürün başlıkları ve açıklamaları API'den geldiği için İngilizce kalıyor.

## Atomic Design
- `components/atoms`: `Button`, `Field`, `Price`, `Rating`
- `components/molecules`: `ProductCard`, `AddToCartButton`, `Pagination`
- `components/organisms`: `Header`, `FilterBar`, `ProductGrid`, `ProductDetail`, `CartView`

Örnek: `Price` ve `Rating` atomları `ProductCard` molekülünde birleşiyor; `ProductGrid` organizması da bu kartları diziyor.

## Test coverage
Sayfa dosyaları (`app/`) birim testlerine dahil değil ama coverage hesabına dahil.

```bash
npm run test:coverage
```

```
 PASS  src/__tests__/components.test.tsx
-------------------------|---------|----------|---------|---------|-------------------
File                     | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------------|---------|----------|---------|---------|-------------------
All files                |    76.6 |    81.19 |   80.76 |    77.4 |                   
 app                     |       0 |      100 |       0 |       0 |                   
  error.tsx              |       0 |      100 |       0 |       0 | 3-8               
  layout.tsx             |       0 |      100 |       0 |       0 | 3-24              
  not-found.tsx          |       0 |      100 |       0 |       0 | 1-6               
  page.tsx               |       0 |      100 |       0 |       0 | 1-12              
 app/cart                |       0 |      100 |       0 |       0 |                   
  page.tsx               |       0 |      100 |       0 |       0 | 1-4               
 app/products/[id]       |       0 |        0 |       0 |       0 |                   
  page.tsx               |       0 |        0 |       0 |       0 | 2-19              
 components/atoms        |     100 |      100 |     100 |     100 |                   
  Button.tsx             |     100 |      100 |     100 |     100 |                   
  Field.tsx              |     100 |      100 |     100 |     100 |                   
  Price.tsx              |     100 |      100 |     100 |     100 |                   
  Rating.tsx             |     100 |      100 |     100 |     100 |                   
 components/molecules    |   94.59 |    76.92 |      90 |     100 |                   
  AddToCartButton.tsx    |   94.11 |      100 |      80 |     100 |                   
  Pagination.tsx         |    92.3 |    83.33 |     100 |     100 | 36                
  ProductCard.tsx        |     100 |    33.33 |     100 |     100 | 50-60             
 components/organisms    |     100 |      100 |     100 |     100 |                   
  CartView.tsx           |     100 |      100 |     100 |     100 |                   
  FilterBar.tsx          |     100 |      100 |     100 |     100 |                   
  Header.tsx             |     100 |      100 |     100 |     100 |                   
  ProductDetail.tsx      |     100 |      100 |     100 |     100 |                   
  ProductGrid.tsx        |     100 |      100 |     100 |     100 |                   
 contexts                |   95.52 |    69.69 |     100 |     100 |                   
  CartContext.tsx        |   95.65 |    72.41 |     100 |     100 | 23,63,65-81       
  PreferencesContext.tsx |   95.23 |       50 |     100 |     100 | 43-55             
 lib                     |   78.31 |    92.18 |   68.75 |   77.77 |                   
  api.ts                 |     100 |      100 |     100 |     100 |                   
  filters.ts             |   97.43 |      100 |     100 |     100 |                   
  i18n.ts                |   83.33 |       25 |      50 |     100 | 32-35             
  preferences.ts         |       0 |        0 |       0 |       0 | 1-7               
  registry.tsx           |       0 |      100 |       0 |       0 | 3-13              
-------------------------|---------|----------|---------|---------|-------------------

Test Suites: 3 passed, 3 total
Tests:       21 passed, 21 total
Snapshots:   0 total
Time:        8.377 s
Ran all test suites.
```

## Lisans
Apache 2.0
