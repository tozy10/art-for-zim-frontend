import { api } from './api';
import { User, LoginFormData, RegisterFormData } from '../types';

export const authApi = {
  register: (data: RegisterFormData) => api.post<User>('/auth/register', data),
  login: (data: LoginFormData) => api.post<User>('/auth/login', data),
  logout: () => api.post<{ message: string }>('/auth/logout'),
  refresh: () => api.post<{ message: string }>('/auth/refresh'),
  getMe: () => api.get<User>('/auth/me'),
};
