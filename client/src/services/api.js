import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Interceptor to inject Bearer Token from localStorage
API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : null;

  if (userInfo && userInfo.token) {
    config.headers.Authorization = `Bearer ${userInfo.token}`;
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;
