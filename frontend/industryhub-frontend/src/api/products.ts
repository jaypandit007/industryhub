import client from './client';

export interface ProductsParams {
  category?: string;
  subcategory?: string;
  vendor?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
  sort?: string;
}

// Maps stock_status values from the backend DB view to what the frontend expects
const STOCK_MAP: Record<string, string> = {
  ready_stock: 'in_stock',
  in_stock: 'in_stock',
  on_request: 'on_request',
  out_of_stock: 'out_of_stock',
  discontinued: 'out_of_stock',
};

// Unsplash fallback images indexed by category slug keyword
const CAT_IMAGES: Record<string, string> = {
  'cutting-tools': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=280&fit=crop',
  'end-mills':     'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=280&fit=crop',
  'pneumatics':    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
  'motors':        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
  'servo':         'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
  'bearings':      'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&h=280&fit=crop',
  'linear':        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop',
  'automation':    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=280&fit=crop',
  'plc':           'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=280&fit=crop',
  'sensors':       'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=280&fit=crop',
  'fasteners':     'https://images.unsplash.com/photo-1569154941061-e231b4aa8ebb?w=400&h=280&fit=crop',
  'hydraulics':    'https://images.unsplash.com/photo-1565437347416-c9abb57cfd87?w=400&h=280&fit=crop',
  'abrasives':     'https://images.unsplash.com/photo-1486328228599-85db4443971f?w=400&h=280&fit=crop',
  'safety':        'https://images.unsplash.com/photo-1558171813-8fc6e15eddba?w=400&h=280&fit=crop',
  'measuring':     'https://images.unsplash.com/photo-1589494260531-f6d8bbe8c011?w=400&h=280&fit=crop',
  'packaging':     'https://images.unsplash.com/photo-1565437347416-c9abb57cfd87?w=400&h=280&fit=crop',
  'default':       'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=280&fit=crop',
};

function getFallbackImage(p: any): string {
  const slug = ((p.category_slug || '') + ' ' + (p.subcategory_slug || '') + ' ' + (p.name || '')).toLowerCase();
  for (const [key, url] of Object.entries(CAT_IMAGES)) {
    if (slug.includes(key)) return url;
  }
  return CAT_IMAGES['default'];
}

// Normalize a product from the backend shape → frontend shape
function normalizeProduct(p: any): any {
  const imageUrl = p.image_url || p.primary_image;
  const resolvedImage = (imageUrl && !imageUrl.startsWith('/'))
    ? imageUrl
    : getFallbackImage(p);

  return {
    ...p,
    image_url: resolvedImage,
    stock_status: STOCK_MAP[p.stock_status] || p.stock_status || 'in_stock',
    is_verified: p.is_verified ?? p.vendor_verified ?? false,
  };
}

export const getProducts = async (params: ProductsParams = {}) => {
  const { data } = await client.get('/products', { params });
  const result = data.data as { products: any[]; pagination: any };
  return {
    products: (result.products || []).map(normalizeProduct),
    pagination: result.pagination,
  };
};

export const getFeaturedProducts = async () => {
  const { data } = await client.get('/products/featured');
  return (data.data as any[]).map(normalizeProduct);
};

export const getProductBySlug = async (slug: string) => {
  const { data } = await client.get(`/products/${slug}`);
  const p = data.data;
  if (!p) return null;

  // For images array fallback
  const hasImages = p.images && p.images.length > 0 && p.images.some((i: any) => i.image_url && !i.image_url.startsWith('/'));
  if (!hasImages) {
    p.images = [{ id: 1, image_url: getFallbackImage(p) }];
  }

  return {
    ...normalizeProduct(p),
    vendors: p.vendors ? {
      ...p.vendors,
      is_verified: p.vendors.is_verified ?? p.vendors.vendor_verified ?? false,
    } : null,
  };
};
