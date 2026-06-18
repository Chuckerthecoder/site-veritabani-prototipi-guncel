import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authApi = {
  register: (payload) => api.post('/api/auth/register', payload),
  login: (payload) => api.post('/api/auth/login', payload)
};

export const productsApi = {
  list: (params) => api.get('/api/products', { params }),
  detail: (id) => api.get(`/api/products/${id}`)
};

export const ordersApi = {
  create: (payload) => api.post('/api/orders', payload),
  mine: () => api.get('/api/orders/me')
};

export const adminApi = {
  monthlyRevenue: () => api.get('/api/admin/stats/monthly-revenue'),
  topProducts: () => api.get('/api/admin/stats/top-products')
};
