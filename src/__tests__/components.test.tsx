import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from '@/components/molecules/Pagination';
import { CartView } from '@/components/organisms/CartView';
import { FilterBar } from '@/components/organisms/FilterBar';
import { Header } from '@/components/organisms/Header';
import { ProductDetail } from '@/components/organisms/ProductDetail';
import { ProductGrid } from '@/components/organisms/ProductGrid';
import { CART_KEY } from '@/contexts/CartContext';
import { parseFilters } from '@/lib/filters';
import { product, renderWithProviders } from '@/test/utils';

const push = jest.fn();
const refresh = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push, refresh }) }));

beforeEach(() => {
  localStorage.clear();
  push.mockClear();
});

const count = () => screen.getByTestId('cart-count').textContent;

describe('sepet', () => {
  it('ürün ekler, header sayacını ve localStorage kaydını günceller', async () => {
    renderWithProviders(<><Header /><ProductDetail product={product()} /></>);
    const button = screen.getByRole('button', { name: 'Sepete Ekle' });
    await userEvent.click(button);
    await userEvent.click(button);
    expect(count()).toBe('2');
    expect(JSON.parse(localStorage.getItem(CART_KEY)!)[0]).toMatchObject({ id: 1, quantity: 2 });
  });

  it('kayıtlı sepeti okur; artırır, azaltır ve kaldırır', async () => {
    localStorage.setItem(CART_KEY, JSON.stringify([{ id: 1, title: 'Ring', price: 10, image: '/a.jpg', quantity: 1 }]));
    renderWithProviders(<><Header /><CartView /></>);
    await userEvent.click(screen.getByRole('button', { name: 'Artır: Ring' }));
    expect(count()).toBe('2');
    await userEvent.click(screen.getByRole('button', { name: 'Azalt: Ring' }));
    expect(count()).toBe('1');
    await userEvent.click(screen.getByRole('button', { name: 'Kaldır' }));
    expect(screen.getByText(/Sepetin boş/)).toBeInTheDocument();
  });

  it('bozuk veride çökmez ve diğer sekmedeki değişikliği alır', () => {
    localStorage.setItem(CART_KEY, '{bozuk');
    renderWithProviders(<Header />);
    expect(count()).toBe('0');
    localStorage.setItem(CART_KEY, JSON.stringify([{ id: 2, price: 1, quantity: 3 }]));
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: CART_KEY }));
    });
    expect(count()).toBe('3');
  });
});

describe('arayüz', () => {
  it('filtre formu URL parametreleri üretir ve temizler', async () => {
    renderWithProviders(<FilterBar filters={parseFilters({ page: '3' })} categories={['jewelery']} />);
    await userEvent.type(screen.getByLabelText('Ürün ara'), 'ring');
    await userEvent.selectOptions(screen.getByLabelText('Kategori'), 'jewelery');
    await userEvent.type(screen.getByLabelText('En düşük fiyat'), '5');
    await userEvent.click(screen.getByRole('button', { name: 'Uygula' }));
    expect(push).toHaveBeenCalledWith('/?q=ring&category=jewelery&min=5');
    await userEvent.click(screen.getByRole('button', { name: 'Temizle' }));
    expect(push).toHaveBeenLastCalledWith('/');
  });

  it('sayfalama linklerinde filtreleri korur', () => {
    renderWithProviders(<Pagination filters={parseFilters({ q: 'a', page: '2' })} totalPages={3} />);
    expect(screen.getByRole('link', { name: 'Sonraki' })).toHaveAttribute('href', '/?q=a&page=3');
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('aria-current', 'page');
  });

  it('ürünleri ya da boş durum mesajını gösterir', () => {
    const { unmount } = renderWithProviders(<ProductGrid products={[product()]} />);
    expect(screen.getByRole('heading', { name: 'Cotton Jacket' })).toBeInTheDocument();
    unmount();
    renderWithProviders(<ProductGrid products={[]} />, 'en');
    expect(screen.getByText('No products match your search.')).toBeInTheDocument();
  });

  it('temayı ve dili cookie ile değiştirir', async () => {
    renderWithProviders(<Header />);
    await userEvent.click(screen.getByRole('button', { name: 'Temayı değiştir' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    await userEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.cookie).toContain('locale=en');
    expect(refresh).toHaveBeenCalled();
  });
});
