export interface SDKConfig {
  apiKey: string;
  apiUrl: string;
  debug?: boolean;
}

export interface MountOptions {
  amount: number;
  currency?: string;
  description?: string;
  customerEmail?: string;
  theme?: 'light' | 'dark';
  onSuccess: (result: PaymentResult) => void;
  onError: (error: SDKError) => void;
}

export interface PaymentData {
  amount: number;
  currency: string;
  cardHolderName: string;
  cardLast4Digits: string;
  expiryDate: string;
  paymentMethod: string;
  customerEmail?: string;
  description?: string;
}

export interface PaymentResult {
  status: 'success';
  data: {
    payment: {
      _id: string;
      transactionId: string;
      amount: number;
      currency: string;
      status: 'success' | 'failed' | 'pending';
      cardLast4Digits: string;
      cardHolderName: string;
      paymentMethod: string;
      createdAt: string;
    };
  };
}

export interface SDKError {
  message: string;
  code?: string;
  details?: any;
}

export interface RetailerInfo {
  status: 'success';
  data: {
    retailer: {
      id: string;
      name: string;
      status: string;
    };
  };
}
