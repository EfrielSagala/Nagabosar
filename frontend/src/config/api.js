import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5006/api';
const UPLOADS_BASE_URL = import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace('/api', '') : 'http://localhost:5006';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('admin_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('admin_token');
            localStorage.removeItem('admin_user');
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: (credentials) => api.post('/auth/login', credentials),
    verify: () => api.get('/auth/verify'),
    logout: () => api.post('/auth/logout'),
};

// Home Content API
export const homeAPI = {
    getAll: () => api.get('/home'),
    getOne: (id) => api.get(`/home/${id}`),
    create: (formData) => api.post('/home?type=home', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    update: (id, formData) => api.put(`/home/${id}?type=home`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    delete: (id) => api.delete(`/home/${id}`),
};

// Gallery API
export const galleryAPI = {
    getAll: (params) => api.get('/gallery', { params }),
    getOne: (id) => api.get(`/gallery/${id}`),
    upload: (formData) => api.post('/gallery', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    update: (id, formData) => api.put(`/gallery/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    delete: (id) => api.delete(`/gallery/${id}`),
};

// Village Info API
export const villageAPI = {
    get: () => api.get('/village'),
    update: (data) => api.put('/village', data),
};

// Helper to get full image URL
export const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `${UPLOADS_BASE_URL}${path}`;
};

export default api;
