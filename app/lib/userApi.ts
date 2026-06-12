import { api } from './api';
import { User } from '../types';

export const userApi = {
  getProfile: () => api.get<User>('/users/profile'),
  updateProfile: (formData: FormData) => api.upload<User>('/users/profile', formData, 'PUT'),
};
