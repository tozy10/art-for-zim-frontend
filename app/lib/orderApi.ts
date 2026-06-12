import { api } from './api';
import { Order, CartItem } from '../types';

export interface CreateOrderPayload {
  items: Array<{ productId: string; quantity: number }>;
  shippingAddress: string;
}

export const orderApi = {
  create: (payload: CreateOrderPayload) => api.post<Order>('/orders', payload),
  getMyOrders: () => api.get<Order[]>('/orders/my'),
  getById: (id: string) => api.get<Order>(`/orders/${id}`),
  updateStatus: (id: string, status: string) => api.patch<Order>(`/orders/${id}/status`, { status }),
};

export function cartItemsToOrderPayload(items: CartItem[]): CreateOrderPayload['items'] {
  return items.map((item) => ({
    productId: item.product._id,
    quantity: item.quantity,
  }));
}
