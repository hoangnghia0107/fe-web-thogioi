import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// Auto attach JWT token for admin requests
api.interceptors.request.use((config) => {
  const token = Cookies.get('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 - redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      const isAdminRoute = window.location.pathname.startsWith('/admin');
      if (isAdminRoute && window.location.pathname !== '/admin/login') {
        Cookies.remove('admin_token');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// Public API helpers
export const publicApi = {
  getConfig: () => api.get('/config').then(r => r.data.data),
  getServices: (params) => api.get('/services', { params: { active: 'true', ...params } }).then(r => r.data.data),
  getService: (slug) => api.get(`/services/${slug}`).then(r => r.data.data),
  getProjects: (params) => api.get('/projects', { params: { active: 'true', ...params } }).then(r => r.data),
  getProject: (slug) => api.get(`/projects/${slug}`).then(r => r.data.data),
  getWorkers: (params) => api.get('/workers', { params: { active: 'true', ...params } }).then(r => r.data.data),
  getTestimonials: () => api.get('/testimonials', { params: { active: 'true' } }).then(r => r.data.data),
  getBlogPosts: (params) => api.get('/blog', { params: { published: 'true', ...params } }).then(r => r.data),
  getBlogPost: (slug) => api.get(`/blog/${slug}`).then(r => r.data.data),
  submitContact: (data) => api.post('/contacts', data).then(r => r.data),
};

// Admin API helpers
export const adminApi = {
  login: (data) => api.post('/auth/login', data).then(r => r.data),
  getMe: () => api.get('/auth/me').then(r => r.data.data),
  changePassword: (data) => api.put('/auth/change-password', data).then(r => r.data),

  // Services
  getServices: () => api.get('/services').then(r => r.data.data),
  createService: (data) => api.post('/services', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  updateService: (id, data) => api.put(`/services/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  deleteService: (id) => api.delete(`/services/${id}`).then(r => r.data),

  // Projects
  getProjects: (params) => api.get('/projects', { params }).then(r => r.data),
  createProject: (data) => api.post('/projects', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  updateProject: (id, data) => api.put(`/projects/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  deleteProject: (id) => api.delete(`/projects/${id}`).then(r => r.data),

  // Workers
  getWorkers: () => api.get('/workers').then(r => r.data.data),
  createWorker: (data) => api.post('/workers', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  updateWorker: (id, data) => api.put(`/workers/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  deleteWorker: (id) => api.delete(`/workers/${id}`).then(r => r.data),

  // Contacts
  getContacts: (params) => api.get('/contacts', { params }).then(r => r.data),
  getContactStats: () => api.get('/contacts/stats').then(r => r.data.data),
  updateContact: (id, data) => api.put(`/contacts/${id}`, data).then(r => r.data),
  deleteContact: (id) => api.delete(`/contacts/${id}`).then(r => r.data),

  // Testimonials
  getTestimonials: () => api.get('/testimonials').then(r => r.data.data),
  createTestimonial: (data) => api.post('/testimonials', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  updateTestimonial: (id, data) => api.put(`/testimonials/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  deleteTestimonial: (id) => api.delete(`/testimonials/${id}`).then(r => r.data),

  // Blog
  getBlogPosts: (params) => api.get('/blog', { params }).then(r => r.data),
  createBlogPost: (data) => api.post('/blog', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  updateBlogPost: (id, data) => api.put(`/blog/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  deleteBlogPost: (id) => api.delete(`/blog/${id}`).then(r => r.data),

  // Config
  getConfig: () => api.get('/config').then(r => r.data.data),
  updateConfig: (data) => api.put('/config', data).then(r => r.data),
};

export const getImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}${path}`;
};

export default api;
