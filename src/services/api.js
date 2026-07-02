import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const { token } = JSON.parse(userInfo);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth Services
export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const googleLogin = async (credentials) => {
  const payload = typeof credentials === 'string' ? { idToken: credentials } : credentials;
  const response = await api.post('/auth/google', payload);
  return response.data;
};

export const register = async (name, email, password) => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data;
};

// User Profile Services
export const updateProfile = async (userData) => {
  const response = await api.put('/users/profile', userData);
  return response.data;
};

export const updatePassword = async (passwordData) => {
  const response = await api.put('/users/password', passwordData);
  return response.data;
};

export const uploadAvatar = async (formData) => {
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getUserActivity = async () => {
  const response = await api.get('/users/activity');
  return response.data;
};

// Business Services
export const getBusinesses = async () => {
  const response = await api.get('/businesses');
  return response.data;
};

export const getBusinessById = async (id) => {
  const response = await api.get(`/businesses/${id}`);
  return response.data;
};

export const addBusiness = async (businessData) => {
  const response = await api.post('/businesses', businessData);
  return response.data;
};

export const bulkAddBusinesses = async (businessesData) => {
  const response = await api.post('/businesses/bulk', { businesses: businessesData });
  return response.data;
};

export const updateBusiness = async (id, businessData) => {
  const response = await api.put(`/businesses/${id}`, businessData);
  return response.data;
};

export const deleteBusiness = async (id) => {
  const response = await api.delete(`/businesses/${id}`);
  return response.data;
};

// Score Services
export const generateScore = async (businessId) => {
  const response = await api.post(`/scores/generate/${businessId}`);
  return response.data;
};

export const getScoreHistory = async (businessId) => {
  const response = await api.get(`/scores/history/${businessId}`);
  return response.data;
};

// Notification Services
export const getNotifications = async () => {
  const response = await api.get('/notifications');
  return response.data;
};

export const markNotificationAsRead = async (id) => {
  const response = await api.put(`/notifications/${id}/read`);
  return response.data;
};

const apiService = {
  login,
  googleLogin,
  register,
  getBusinesses,
  getBusinessById,
  addBusiness,
  bulkAddBusinesses,
  createBusiness: addBusiness, // alias for AddBusiness.jsx
  updateBusiness,
  deleteBusiness,
  generateScore,
  getScoreHistory,
  getNotifications,
  markNotificationAsRead,
  updateProfile,
  updatePassword,
  uploadAvatar,
  getUserActivity
};

export default apiService;
