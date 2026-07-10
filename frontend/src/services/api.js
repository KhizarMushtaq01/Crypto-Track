import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

// Request interceptor - add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor - handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && error.response?.data?.code === 'TOKEN_EXPIRED' && !original._retry) {
      original._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post('/api/auth/refresh', { refreshToken });
        localStorage.setItem('accessToken', data.accessToken);
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch (_) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/auth';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post(`/auth/reset-password/${token}`, { password }),
  verifyEmail: (token) => api.get(`/auth/verify-email/${token}`),
  resendVerification: (email) => api.post('/auth/resend-verification', { email }),
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
};

// User
export const userAPI = {
  getProfile: () => api.get('/users/me'),
  updateProfile: (data) => api.put('/users/me', data),
  updatePreferences: (preferences) => api.put('/users/me/preferences', { preferences }),
  changePassword: (data) => api.put('/users/me/password', data),
  updateEmail: (newEmail) => api.put('/users/me/email', { newEmail }),
  deleteAccount: () => api.delete('/users/me'),
  getStats: () => api.get('/users/me/stats'),
};

// Crypto
export const cryptoAPI = {
  getMarkets: (params = {}) => api.get('/crypto/markets', { params }),
  getGlobal: () => api.get('/crypto/global'),
  getTrending: () => api.get('/crypto/trending'),
  getCoin: (id) => api.get(`/crypto/${id}`),
  getHistory: (id, days, currency) => api.get(`/crypto/${id}/history`, { params: { days, currency } }),
  getPrices: (ids, currency) => api.get('/crypto/prices', { params: { ids: ids?.join(','), currency } }),
};

// Stocks
export const stockAPI = {
  getMarkets: (params = {}) => api.get('/stocks/markets', { params }),
  getQuote: (symbol) => api.get(`/stocks/quote/${symbol}`),
  getSectors: () => api.get('/stocks/sectors'),
};

// Watchlist
export const watchlistAPI = {
  getAll: () => api.get('/watchlist'),
  create: (data) => api.post('/watchlist', data),
  update: (id, data) => api.put(`/watchlist/${id}`, data),
  delete: (id) => api.delete(`/watchlist/${id}`),
  addItem: (id, item) => api.post(`/watchlist/${id}/items`, item),
  removeItem: (id, symbol) => api.delete(`/watchlist/${id}/items/${symbol}`),
};

// Alerts
export const alertAPI = {
  getAll: () => api.get('/alerts'),
  create: (data) => api.post('/alerts', data),
  update: (id, data) => api.put(`/alerts/${id}`, data),
  delete: (id) => api.delete(`/alerts/${id}`),
};

// Portfolio
export const portfolioAPI = {
  getAll: () => api.get('/portfolio'),
  create: (data) => api.post('/portfolio', data),
  update: (id, data) => api.put(`/portfolio/${id}`, data),
  delete: (id) => api.delete(`/portfolio/${id}`),
  addTransaction: (id, data) => api.post(`/portfolio/${id}/transactions`, data),
};

// News
export const newsAPI = {
  getNews: (params = {}) => api.get('/news', { params }),
};

// Contact
export const contactAPI = {
  submit: (data) => api.post('/contact', data),
};

// Admin
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params = {}) => api.get('/admin/users', { params }),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getContacts: (params = {}) => api.get('/admin/contacts', { params }),
  updateContact: (id, data) => api.put(`/admin/contacts/${id}`, data),
};
