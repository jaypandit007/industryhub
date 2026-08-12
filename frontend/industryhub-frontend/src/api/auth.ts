import client, { setAuthToken, removeAuthToken } from './client';

export const login = async (email: string, password: string) => {
  const { data } = await client.post('/auth/login', { email, password });
  if (data.data?.token) setAuthToken(data.data.token);
  return data.data;
};

export const register = async (payload: {
  name: string; email: string; password: string;
  phone?: string; company_name?: string; gst_number?: string;
}) => {
  const { data } = await client.post('/auth/register', payload);
  if (data.data?.token) setAuthToken(data.data.token);
  return data.data;
};

export const logout = async () => {
  try { await client.post('/auth/logout'); } catch {}
  removeAuthToken();
};
