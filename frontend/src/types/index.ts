export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'admin' | 'retailer' | 'maintainer';
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Retailer {
  _id: string;
  name: string;
  userId: User | string;
  status: 'active' | 'inactive';
  approvalStatus: 'pending' | 'approved' | 'rejected';
  approvedBy?: User | string;
  approvedAt?: string;
  rejectionReason?: string;
  businessDetails: {
    businessName?: string;
    businessType?: string;
    registrationNumber?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      postalCode?: string;
      country?: string;
    };
    contactPerson?: {
      name?: string;
      email?: string;
      phone?: string;
    };
    taxId?: string;
  };
  apiKey?: string;
  commissionRate: number;
  createdAt: string;
  updatedAt: string;
}

export interface RetailerRegistrationData {
  username: string;
  email: string;
  password: string;
  name: string;
  businessDetails: {
    businessName: string;
    businessType: string;
    registrationNumber?: string;
    address: {
      street?: string;
      city: string;
      state?: string;
      postalCode?: string;
      country: string;
    };
    contactPerson: {
      name: string;
      email: string;
      phone: string;
    };
    taxId?: string;
  };
}

export interface Payment {
  _id: string;
  retailerId: Retailer | string;
  amount: number;
  currency: string;
  status: 'success' | 'failed' | 'pending' | 'refunded';
  cardHolderName: string;
  cardLast4Digits: string;
  expiryDate: string;
  transactionId: string;
  paymentGatewayRef?: string;
  paymentMethod: 'credit_card' | 'debit_card' | 'wallet';
  customerEmail?: string;
  description?: string;
  failureReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Terms {
  _id: string;
  title: string;
  description: string;
  version: string;
  isActive: boolean;
  effectiveDate: string;
  createdBy?: User | string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalPayments: {
    count: number;
    amount: number;
  };
  paymentsByStatus: Array<{
    _id: string;
    count: number;
    amount: number;
  }>;
  successRate: number;
  recentPayments: {
    count: number;
    amount: number;
  };
}

export interface PaymentTrend {
  date?: string;
  month?: string;
  count: number;
  totalAmount: number;
  successCount: number;
  failedCount: number;
}

export interface RetailerPaymentStats {
  retailerId: string;
  retailerName: string;
  count: number;
  totalAmount: number;
  successCount: number;
  successRate: number;
}

export interface SystemStats {
  users: {
    total: number;
    active: number;
  };
  retailers: {
    total: number;
    active: number;
  };
  payments: {
    total: number;
  };
}

export interface PaginatedResponse<T> {
  status: string;
  data: {
    [key: string]: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}

export interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  role?: 'admin' | 'retailer' | 'maintainer';
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
