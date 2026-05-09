import axios from 'axios';

interface ApiEnvelope<T> {
  code: number;
  msg: string;
  data: T;
}

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 12000,
});

http.interceptors.request.use(config => {
  const token = localStorage.getItem('jm_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status;
    if (status === 401) {
      localStorage.removeItem('jm_token');
      localStorage.removeItem('jm_user');
      if (!location.hash.includes('/login')) location.hash = '#/login';
    }
    return Promise.reject(new Error(error.response?.data?.msg || error.message || '请求失败'));
  }
);

export async function get<T>(url: string, params?: Record<string, unknown>) {
  const response = await http.get<ApiEnvelope<T>>(url, { params });
  return response.data.data;
}

export async function post<T>(url: string, data?: Record<string, unknown>) {
  const response = await http.post<ApiEnvelope<T>>(url, data);
  return response.data.data;
}

export async function put<T>(url: string, data?: Record<string, unknown>) {
  const response = await http.put<ApiEnvelope<T>>(url, data);
  return response.data.data;
}

export async function del<T>(url: string) {
  const response = await http.delete<ApiEnvelope<T>>(url);
  return response.data.data;
}
