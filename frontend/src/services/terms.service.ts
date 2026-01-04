import api from '../lib/api';
import type { Terms, PaginatedResponse, ApiResponse } from '../types';

export const termsService = {
  getAll: async (params?: { isActive?: boolean; page?: number; limit?: number }) => {
    const response = await api.get<PaginatedResponse<Terms>>('/terms', { params });
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await api.get<ApiResponse<{ terms: Terms }>>(`/terms/${id}`);
    return response.data.data.terms;
  },

  getActive: async () => {
    const response = await api.get<ApiResponse<{ terms: Terms }>>('/terms/active');
    return response.data.data.terms;
  },

  create: async (data: Partial<Terms>) => {
    const response = await api.post<ApiResponse<{ terms: Terms }>>('/terms', data);
    return response.data.data.terms;
  },

  update: async (id: string, data: Partial<Terms>) => {
    const response = await api.patch<ApiResponse<{ terms: Terms }>>(`/terms/${id}`, data);
    return response.data.data.terms;
  },

  delete: async (id: string) => {
    await api.delete(`/terms/${id}`);
  },
};
