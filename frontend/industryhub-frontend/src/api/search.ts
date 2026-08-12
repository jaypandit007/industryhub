import client from './client';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=280&fit=crop';

function normImg(p: any): any {
  const raw = p.image_url || p.primary_image;
  const img = raw && !raw.startsWith('/') ? raw : FALLBACK_IMG;
  const status = p.stock_status === 'ready_stock' ? 'in_stock' : (p.stock_status ?? 'in_stock');
  return { ...p, image_url: img, stock_status: status };
}

export const search = async (q: string, page = 1) => {
  const { data } = await client.get('/search', { params: { q, page } });
  const d = data.data;
  return {
    ...d,
    products: d.products
      ? { ...d.products, data: (d.products.data ?? []).map(normImg) }
      : { data: [], total: 0, page: 1, limit: 20, pages: 0 },
    vendors: (d.vendors ?? []).map((v: any) => ({
      ...v,
      is_verified: v.is_verified ?? v.vendor_verified ?? false,
    })),
  };
};

export const getSuggestions = async (q: string) => {
  if (q.length < 2) return [];
  const { data } = await client.get('/search/suggestions', { params: { q } });
  return data.data as { type: string; label: string; slug: string }[];
};
