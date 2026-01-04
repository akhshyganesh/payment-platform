import type { SDKConfig, PaymentData, PaymentResult, RetailerInfo, SDKError } from './types';

export class APIClient {
  private apiKey: string;
  private apiUrl: string;
  private debug: boolean;

  constructor(config: SDKConfig) {
    this.apiKey = config.apiKey;
    this.apiUrl = config.apiUrl.replace(/\/$/, ''); // Remove trailing slash
    this.debug = config.debug || false;
  }

  private log(...args: any[]): void {
    if (this.debug) {
      console.log('[CWM Payment SDK]', ...args);
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.apiUrl}${endpoint}`;
    
    const headers = {
      'Content-Type': 'application/json',
      'X-API-Key': this.apiKey,
      ...options.headers,
    };

    this.log('Request:', url, options);

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw {
          message: data.message || 'Payment request failed',
          code: data.status || 'UNKNOWN_ERROR',
          details: data,
        } as SDKError;
      }

      this.log('Response:', data);
      return data as T;
    } catch (error: any) {
      this.log('Error:', error);
      
      if (error.message && error.code) {
        throw error as SDKError;
      }

      throw {
        message: error.message || 'Network error occurred',
        code: 'NETWORK_ERROR',
        details: error,
      } as SDKError;
    }
  }

  async verifyApiKey(): Promise<RetailerInfo> {
    return this.request<RetailerInfo>('/sdk/verify', {
      method: 'GET',
    });
  }

  async createPayment(paymentData: PaymentData): Promise<PaymentResult> {
    return this.request<PaymentResult>('/sdk/payment', {
      method: 'POST',
      body: JSON.stringify(paymentData),
    });
  }
}
