import client from './client';

export const createSession = async () => {
  const { data } = await client.post('/cart/session');
  return data.data;
};

export const getCart = async () => {
  const { data } = await client.get('/cart');
  return data.data as any[];
};

export const addToCart = async (product_id: string, quantity: number) => {
  const { data } = await client.post('/cart', { product_id, quantity });
  return data.data;
};

export const updateCartItem = async (id: string, quantity: number) => {
  const { data } = await client.patch(`/cart/${id}`, { quantity });
  return data.data;
};

export const removeCartItem = async (id: string) => {
  const { data } = await client.delete(`/cart/${id}`);
  return data;
};
