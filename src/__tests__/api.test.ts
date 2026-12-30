import { getProduct, getProducts } from '@/lib/api';
import { product } from '@/test/utils';

const respond = (status: number, body: string) =>
  jest.fn().mockResolvedValue({
    ok: status < 400,
    status,
    text: async () => body,
    json: async () => JSON.parse(body),
  });

describe('api', () => {
  it('listeyi limit ve offset ile ister', async () => {
    global.fetch = respond(200, JSON.stringify([product()]));
    await expect(getProducts()).resolves.toHaveLength(1);
    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/products?limit=1000&offset=0'), expect.anything());
  });
  it('liste isteği başarısızsa hata fırlatır', async () => {
    global.fetch = respond(500, '');
    await expect(getProducts()).rejects.toThrow('500');
  });
  it('ürün detayını döner', async () => {
    global.fetch = respond(200, JSON.stringify(product()));
    await expect(getProduct('1')).resolves.toMatchObject({ id: 1 });
  });
  it.each([[200, ''], [404, '']])('ürün yoksa null döner (%i)', async (status, body) => {
    global.fetch = respond(status, body);
    await expect(getProduct('999')).resolves.toBeNull();
  });
  it('geçersiz id için istek atmaz', async () => {
    global.fetch = jest.fn();
    await expect(getProduct('abc')).resolves.toBeNull();
    expect(global.fetch).not.toHaveBeenCalled();
  });
  it('sunucu hatasını yukarı iletir', async () => {
    global.fetch = respond(500, '');
    await expect(getProduct('1')).rejects.toThrow('500');
  });
});
