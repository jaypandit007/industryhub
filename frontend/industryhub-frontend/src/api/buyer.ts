import client from './client';

export const getProfile = async () => {
  const { data } = await client.get('/buyer/profile');
  return data.data;
};

export const updateProfile = async (payload: Record<string, string>) => {
  const { data } = await client.patch('/buyer/profile', payload);
  return data.data;
};

export const changePassword = async (current_password: string, new_password: string) => {
  const { data } = await client.patch('/buyer/password', { current_password, new_password });
  return data;
};
