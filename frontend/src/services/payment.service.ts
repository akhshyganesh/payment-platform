import api from '../lib/api';
import type { Payment, PaginatedResponse, ApiResponse } from '../types';

export const paymentService = {
  getAll: async (params?: {
    retailerId?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }) => {
    const response = await api.get<PaginatedResponse<Payment>>('/payments', { params });
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await api.get<ApiResponse<{ payment: Payment }>>(`/payments/${id}`);
    return response.data.data.payment;
  },

  create: async (data: Partial<Payment>) => {
    const response = await api.post<ApiResponse<{ payment: Payment }>>('/payments', data);
    return response.data.data.payment;
  },

  update: async (id: string, data: { status?: string; failureReason?: string }) => {
    const response = await api.patch<ApiResponse<{ payment: Payment }>>(`/payments/${id}`, data);
    return response.data.data.payment;
  },

  refund: async (id: string, reason?: string) => {
    const response = await api.post<ApiResponse<{ payment: Payment }>>(`/payments/${id}/refund`, { reason });
    return response.data.data.payment;
  },
};
