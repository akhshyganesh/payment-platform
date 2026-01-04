import api from '../lib/api';
import type {
  DashboardStats,
  PaymentTrend,
  RetailerPaymentStats,
  SystemStats,
  ApiResponse,
} from '../types';

export const analyticsService = {
  getDashboardStats: async () => {
    const response = await api.get<ApiResponse<DashboardStats>>('/analytics/dashboard');
    return response.data.data;
  },

  getDailyTrends: async (days: number = 30) => {
    const response = await api.get<ApiResponse<PaymentTrend[]>>('/analytics/daily-trends', {
      params: { days },
    });
    return response.data.data;
  },

  getMonthlyTrends: async (months: number = 12) => {
    const response = await api.get<ApiResponse<PaymentTrend[]>>('/analytics/monthly-trends', {
      params: { months },
    });
    return response.data.data;
  },

  getPaymentsByRetailer: async () => {
    const response = await api.get<ApiResponse<RetailerPaymentStats[]>>('/analytics/retailers');
    return response.data.data;
  },

  getSystemStats: async () => {
    const response = await api.get<ApiResponse<SystemStats>>('/analytics/system');
    return response.data.data;
  },
};
