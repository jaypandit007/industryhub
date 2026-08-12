import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const client = axios.create({ baseURL: API_BASE });

// Attach JWT token if present
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('ih_token');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

export const setAuthToken = (token: string) => localStorage.setItem('ih_token', token);
export const removeAuthToken = () => localStorage.removeItem('ih_token');
export const getAuthToken = () => localStorage.getItem('ih_token');

export default client;
