import { APIClient } from './api';
import { PaymentUI } from './ui';
import type { SDKConfig, MountOptions, PaymentData } from './types';

export class CWMPaymentSDK {
  private apiClient: APIClient;
  private ui: PaymentUI | null = null;
  private isInitialized = false;

  constructor(config: SDKConfig) {
    if (!config.apiKey) {
      throw new Error('API key is required');
    }
    if (!config.apiUrl) {
      throw new Error('API URL is required');
    }

    this.apiClient = new APIClient(config);
  }

  /**
   * Initialize and verify the API key
   */
  async init(): Promise<void> {
    try {
      await this.apiClient.verifyApiKey();
      this.isInitialized = true;
    } catch (error: any) {
      throw new Error(`SDK initialization failed: ${error.message}`);
    }
  }

  /**
   * Mount the payment widget to a DOM element
   */
  async mount(selector: string | HTMLElement, options: MountOptions): Promise<void> {
    // Auto-initialize if not already done
    if (!this.isInitialized) {
      await this.init();
    }

    // Get container element
    const container = typeof selector === 'string' 
      ? document.querySelector(selector) as HTMLElement
      : selector;

    if (!container) {
      throw new Error(`Container not found: ${selector}`);
    }

    // Validate options
    if (typeof options.amount !== 'number' || options.amount <= 0) {
      throw new Error('Invalid payment amount');
    }

    if (!options.onSuccess || typeof options.onSuccess !== 'function') {
      throw new Error('onSuccess callback is required');
    }

    if (!options.onError || typeof options.onError !== 'function') {
      throw new Error('onError callback is required');
    }

    // Create and render UI
    this.ui = new PaymentUI(container, options);
    this.ui.render();

    // Listen for payment submission
    container.addEventListener('cwm-payment-submit', async (event: Event) => {
      const customEvent = event as CustomEvent<PaymentData>;
      await this.processPayment(customEvent.detail, options);
    });
  }

  /**
   * Process the payment
   */
  private async processPayment(paymentData: PaymentData, options: MountOptions): Promise<void> {
    try {
      const result = await this.apiClient.createPayment(paymentData);
      
      if (result.status === 'success' && result.data.payment.status === 'success') {
        this.ui?.showSuccess(result.data.payment.transactionId);
        options.onSuccess(result);
      } else {
        throw {
          message: 'Payment was not successful',
          code: 'PAYMENT_FAILED',
        };
      }
    } catch (error: any) {
      this.ui?.showError(error);
      options.onError(error);
    }
  }

  /**
   * Unmount and cleanup the widget
   */
  unmount(): void {
    this.ui?.destroy();
    this.ui = null;
  }
}

// Export for browser global usage
if (typeof window !== 'undefined') {
  (window as any).CWMPaymentSDK = CWMPaymentSDK;
}
