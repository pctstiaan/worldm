import axios from 'axios';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Events API
export const eventsAPI = {
  getAll: () => api.get('/events'),
  getById: (id: number) => api.get(`/events/${id}`),
  create: (data: any) => api.post('/events', data),
};

// News API
export const newsAPI = {
  getAll: () => api.get('/news'),
  getBreaking: () => api.get('/news/breaking'),
  fetch: () => api.post('/news/fetch'),
};

// Aircraft API
export const aircraftAPI = {
  getMilitary: () => api.get('/aircraft/military'),
  getInteresting: () => api.get('/aircraft/interesting'),
};

// Ships API
export const shipsAPI = {
  getMilitary: () => api.get('/ships/military'),
};

// Webcams API
export const webcamsAPI = {
  getAll: () => api.get('/webcams'),
  getNear: (lat: number, lon: number, radius?: number) =>
    api.get('/webcams/near', { params: { lat, lon, radius } }),
};

// System API
export const systemAPI = {
  getInfo: () => api.get('/system/info'),
  getHealth: () => api.get('/health'),
};

export default api;
