import { api } from './api';
import { Product, PaginatedResponse } from '../types';

export interface ProductQuery {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export const productApi = {
  getAll: (params: ProductQuery = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== '' && v !== 'all') qs.append(k, String(v));
    });
    const query = qs.toString() ? `?${qs.toString()}` : '';
    return api.get<PaginatedResponse<Product>>(`/products${query}`);
  },
  getFeatured: () => api.get<Product[]>('/products/featured'),
  getById: (id: string) => api.get<Product>(`/products/${id}`),
  getMyListings: () => api.get<Product[]>('/products/seller/mine'),
  create: (formData: FormData) => api.upload<Product>('/products', formData, 'POST'),
  update: (id: string, formData: FormData) => api.upload<Product>(`/products/${id}`, formData, 'PUT'),
  delete: (id: string) => api.delete<{ message: string }>(`/products/${id}`),
};
