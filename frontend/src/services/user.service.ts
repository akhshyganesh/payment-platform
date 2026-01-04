import api from '../lib/api';
import type { User, PaginatedResponse, ApiResponse } from '../types';

export const userService = {
  getAll: async (params?: {
    role?: string;
    isActive?: boolean;
    page?: number;
    limit?: number;
  }) => {
    const response = await api.get<PaginatedResponse<User>>('/users', { params });
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await api.get<ApiResponse<{ user: User }>>(`/users/${id}`);
    return response.data.data.user;
  },

  create: async (data: {
    username: string;
    email: string;
    password: string;
    role: string;
  }) => {
    const response = await api.post<ApiResponse<{ user: User }>>('/users', data);
    return response.data.data.user;
  },

  update: async (
    id: string,
    data: {
      username?: string;
      email?: string;
      role?: string;
      isActive?: boolean;
    }
  ) => {
    const response = await api.patch<ApiResponse<{ user: User }>>(`/users/${id}`, data);
    return response.data.data.user;
  },

  delete: async (id: string) => {
    await api.delete(`/users/${id}`);
  },

  resetPassword: async (id: string, newPassword: string) => {
    await api.post(`/users/${id}/reset-password`, { newPassword });
  },
};
