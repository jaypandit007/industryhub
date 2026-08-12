import client from './client';

export const getCategories = async () => {
  const { data } = await client.get('/categories');
  return data.data as any[];
};

export const getCategoryBySlug = async (slug: string) => {
  const { data } = await client.get(`/categories/${slug}`);
  return data.data;
};
