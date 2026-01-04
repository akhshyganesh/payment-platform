import api from '../lib/api';
import type { Retailer, RetailerRegistrationData, PaginatedResponse, ApiResponse } from '../types';

export const retailerService = {
  getAll: async (params?: { status?: string; approvalStatus?: string; page?: number; limit?: number }) => {
    const response = await api.get<PaginatedResponse<Retailer>>('/retailers', { params });
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await api.get<ApiResponse<{ retailer: Retailer }>>(`/retailers/${id}`);
    return response.data.data.retailer;
  },

  getMyRetailer: async () => {
    const response = await api.get<ApiResponse<{ retailer: Retailer }>>('/retailers/me');
    return response.data.data.retailer;
  },

  register: async (data: RetailerRegistrationData) => {
    const response = await api.post<ApiResponse<{ retailer: Retailer }>>('/retailers/register', data);
    return response.data;
  },

  create: async (data: Partial<Retailer>) => {
    const response = await api.post<ApiResponse<{ retailer: Retailer }>>('/retailers', data);
    return response.data.data.retailer;
  },

  update: async (id: string, data: Partial<Retailer>) => {
    const response = await api.patch<ApiResponse<{ retailer: Retailer }>>(`/retailers/${id}`, data);
    return response.data.data.retailer;
  },

  delete: async (id: string) => {
    await api.delete(`/retailers/${id}`);
  },

  toggleStatus: async (id: string) => {
    const response = await api.patch<ApiResponse<{ retailer: Retailer }>>(
      `/retailers/${id}/toggle-status`
    );
    return response.data.data.retailer;
  },

  approve: async (id: string, data: { approvalStatus: 'approved' | 'rejected'; rejectionReason?: string }) => {
    const response = await api.patch<ApiResponse<{ retailer: Retailer }>>(
      `/retailers/${id}/approve`,
      data
    );
    return response.data.data.retailer;
  },

  regenerateApiKey: async (id: string) => {
    const response = await api.post<ApiResponse<{ retailer: Retailer }>>(
      `/retailers/${id}/regenerate-api-key`
    );
    return response.data.data.retailer;
  },
};
