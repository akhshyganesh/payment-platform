import api from '../lib/api';
import type {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  ApiResponse,
} from '../types';

export const authService = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    return response.data.data;
  },

  register: async (data: RegisterData) => {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return response.data.data;
  },

  logout: async () => {
    await api.post('/auth/logout');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  getMe: async () => {
    const response = await api.get<ApiResponse<{ user: AuthResponse['user'] }>>('/auth/me');
    return response.data.data.user;
  },

  refreshToken: async (refreshToken: string) => {
    const response = await api.post<ApiResponse<{ accessToken: string }>>('/auth/refresh-token', {
      refreshToken,
    });
    return response.data.data;
  },
};
