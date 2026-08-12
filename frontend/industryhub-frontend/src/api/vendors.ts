import client from './client';

function normalizeVendor(v: any): any {
  return {
    ...v,
    is_verified: v.is_verified ?? v.vendor_verified ?? false,
    product_count: v.product_count ?? 0,
    rating: v.rating ?? 4.5,
    review_count: v.review_count ?? 0,
    specialties: v.specialties ?? [],
    location: v.location ?? 'Ahmedabad',
  };
}

export const getVendors = async () => {
  const { data } = await client.get('/vendors');
  return (data.data as any[]).map(normalizeVendor);
};

export const getVendorBySlug = async (slug: string, category?: string) => {
  const { data } = await client.get(`/vendors/${slug}`, { params: category ? { category } : {} });
  const v = data.data;
  if (!v) return null;
  return {
    ...normalizeVendor(v),
    products: (v.products ?? []).map((p: any) => ({
      ...p,
      image_url: (p.image_url || p.primary_image) && !(p.primary_image || '').startsWith('/')
        ? (p.image_url || p.primary_image)
        : undefined,
      stock_status: p.stock_status === 'ready_stock' ? 'in_stock' : (p.stock_status ?? 'in_stock'),
    })),
    categories: v.categories ?? [],
  };
};
