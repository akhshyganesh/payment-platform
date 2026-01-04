import type { MountOptions, PaymentData, SDKError } from './types';
import { styles } from './styles';

export class PaymentUI {
  private container: HTMLElement;
  private options: MountOptions;
  private isProcessing = false;

  constructor(container: HTMLElement, options: MountOptions) {
    this.container = container;
    this.options = {
      currency: 'USD',
      theme: 'light',
      ...options,
    };
  }

  private injectStyles(): void {
    if (!document.getElementById('cwm-payment-styles')) {
      const styleElement = document.createElement('style');
      styleElement.id = 'cwm-payment-styles';
      styleElement.textContent = styles;
      document.head.appendChild(styleElement);
    }
  }

  private formatAmount(amount: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  }

  private validateCardNumber(cardNumber: string): boolean {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (!/^\d{13,19}$/.test(cleaned)) return false;

    // Luhn algorithm
    let sum = 0;
    let isEven = false;
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i], 10);
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      isEven = !isEven;
    }
    return sum % 10 === 0;
  }

  private validateExpiryDate(expiryDate: string): boolean {
    if (!/^\d{2}\/\d{2}$/.test(expiryDate)) return false;
    
    const [month, year] = expiryDate.split('/').map(Number);
    if (month < 1 || month > 12) return false;

    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;

    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      return false;
    }

    return true;
  }

  private validateCVV(cvv: string): boolean {
    return /^\d{3,4}$/.test(cvv);
  }

  private formatCardNumber(value: string): string {
    const cleaned = value.replace(/\s/g, '');
    const groups = cleaned.match(/.{1,4}/g) || [];
    return groups.join(' ');
  }

  private formatExpiryDate(value: string): string {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  }

  render(): void {
    this.injectStyles();
    
    const theme = this.options.theme || 'light';
    
    this.container.innerHTML = `
      <div class="cwm-payment-widget ${theme}">
        <div class="cwm-payment-header">
          <h2 class="cwm-payment-title">Payment Details</h2>
          <p class="cwm-payment-amount">${this.formatAmount(this.options.amount, this.options.currency || 'USD')}</p>
          ${this.options.description ? `<p style="margin-top: 8px; font-size: 14px; color: #6b7280;">${this.options.description}</p>` : ''}
        </div>

        <form id="cwm-payment-form">
          ${this.options.customerEmail ? `
            <div class="cwm-form-group">
              <label class="cwm-form-label">Email</label>
              <input 
                type="email" 
                class="cwm-form-input" 
                value="${this.options.customerEmail}"
                readonly
              />
            </div>
          ` : ''}

          <div class="cwm-form-group">
            <label class="cwm-form-label">Cardholder Name *</label>
            <input 
              type="text" 
              id="cwm-cardholder-name"
              class="cwm-form-input" 
              placeholder="John Doe"
              required
            />
            <div class="cwm-error-message" id="cwm-error-cardholder"></div>
          </div>

          <div class="cwm-form-group">
            <label class="cwm-form-label">Card Number *</label>
            <input 
              type="text" 
              id="cwm-card-number"
              class="cwm-form-input" 
              placeholder="1234 5678 9012 3456"
              maxlength="19"
              required
            />
            <div class="cwm-card-icons">
              <div class="cwm-card-icon">VISA</div>
              <div class="cwm-card-icon">MC</div>
              <div class="cwm-card-icon">AMEX</div>
            </div>
            <div class="cwm-error-message" id="cwm-error-card"></div>
          </div>

          <div class="cwm-form-row">
            <div class="cwm-form-group">
              <label class="cwm-form-label">Expiry Date *</label>
              <input 
                type="text" 
                id="cwm-expiry-date"
                class="cwm-form-input" 
                placeholder="MM/YY"
                maxlength="5"
                required
              />
              <div class="cwm-error-message" id="cwm-error-expiry"></div>
            </div>

            <div class="cwm-form-group">
              <label class="cwm-form-label">CVV *</label>
              <input 
                type="text" 
                id="cwm-cvv"
                class="cwm-form-input" 
                placeholder="123"
                maxlength="4"
                required
              />
              <div class="cwm-error-message" id="cwm-error-cvv"></div>
            </div>
          </div>

          <button type="submit" class="cwm-submit-button" id="cwm-submit-btn">
            Pay ${this.formatAmount(this.options.amount, this.options.currency || 'USD')}
          </button>
        </form>

        <div class="cwm-powered-by">
          Secured by CWM Payment Gateway
        </div>
      </div>
    `;

    this.attachEventListeners();
  }

  private attachEventListeners(): void {
    const form = document.getElementById('cwm-payment-form') as HTMLFormElement;
    const cardNumberInput = document.getElementById('cwm-card-number') as HTMLInputElement;
    const expiryDateInput = document.getElementById('cwm-expiry-date') as HTMLInputElement;
    const cvvInput = document.getElementById('cwm-cvv') as HTMLInputElement;

    // Format card number as user types
    cardNumberInput?.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      const cursorPosition = input.selectionStart || 0;
      const previousLength = input.value.length;
      input.value = this.formatCardNumber(input.value);
      const newLength = input.value.length;
      
      // Adjust cursor position
      const diff = newLength - previousLength;
      input.setSelectionRange(cursorPosition + diff, cursorPosition + diff);
    });

    // Format expiry date as user types
    expiryDateInput?.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      input.value = this.formatExpiryDate(input.value);
    });

    // Only allow numbers in CVV
    cvvInput?.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      input.value = input.value.replace(/\D/g, '');
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }

  private clearErrors(): void {
    const errorElements = this.container.querySelectorAll('.cwm-error-message');
    errorElements.forEach(el => el.textContent = '');
    
    const inputs = this.container.querySelectorAll('.cwm-form-input');
    inputs.forEach(el => el.classList.remove('error'));
  }

  private showFieldError(fieldId: string, message: string): void {
    const errorElement = document.getElementById(`cwm-error-${fieldId}`);
    const inputElement = document.getElementById(`cwm-${fieldId}`) as HTMLInputElement;
    
    if (errorElement) errorElement.textContent = message;
    if (inputElement) inputElement.classList.add('error');
  }

  private async handleSubmit(): Promise<void> {
    if (this.isProcessing) return;

    this.clearErrors();

    const cardholderName = (document.getElementById('cwm-cardholder-name') as HTMLInputElement).value.trim();
    const cardNumber = (document.getElementById('cwm-card-number') as HTMLInputElement).value.replace(/\s/g, '');
    const expiryDate = (document.getElementById('cwm-expiry-date') as HTMLInputElement).value;
    const cvv = (document.getElementById('cwm-cvv') as HTMLInputElement).value;

    let hasErrors = false;

    // Validate fields
    if (!cardholderName) {
      this.showFieldError('cardholder', 'Cardholder name is required');
      hasErrors = true;
    }

    if (!this.validateCardNumber(cardNumber)) {
      this.showFieldError('card', 'Please enter a valid card number');
      hasErrors = true;
    }

    if (!this.validateExpiryDate(expiryDate)) {
      this.showFieldError('expiry', 'Invalid or expired date (MM/YY)');
      hasErrors = true;
    }

    if (!this.validateCVV(cvv)) {
      this.showFieldError('cvv', 'Invalid CVV');
      hasErrors = true;
    }

    if (hasErrors) return;

    // Start processing
    this.isProcessing = true;
    const submitBtn = document.getElementById('cwm-submit-btn') as HTMLButtonElement;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="cwm-spinner"></span>Processing...';
    }

    // Prepare payment data (note: we only send last 4 digits, not the full card number or CVV)
    const paymentData: PaymentData = {
      amount: this.options.amount,
      currency: this.options.currency || 'USD',
      cardHolderName: cardholderName,
      cardLast4Digits: cardNumber.replace(/\s/g, '').slice(-4),
      expiryDate: expiryDate,
      paymentMethod: 'credit_card',
      customerEmail: this.options.customerEmail,
      description: this.options.description,
    };

    // Emit payment data for processing
    const event = new CustomEvent('cwm-payment-submit', { detail: paymentData });
    this.container.dispatchEvent(event);
  }

  showSuccess(transactionId: string): void {
    this.container.innerHTML = `
      <div class="cwm-payment-widget ${this.options.theme || 'light'}">
        <div class="cwm-success-message">
          <div class="cwm-success-icon">✓</div>
          <h2 class="cwm-success-title">Payment Successful!</h2>
          <div class="cwm-success-details">
            <p>Transaction ID: <strong>${transactionId}</strong></p>
            <p>Amount: <strong>${this.formatAmount(this.options.amount, this.options.currency || 'USD')}</strong></p>
          </div>
        </div>
        <div class="cwm-powered-by">
          Secured by CWM Payment Gateway
        </div>
      </div>
    `;
  }

  public showError(error: SDKError): void {
    this.isProcessing = false;
    const submitBtn = document.getElementById('cwm-submit-btn') as HTMLButtonElement;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `Pay ${this.formatAmount(this.options.amount, this.options.currency || 'USD')}`;
    }

    alert(`Payment failed: ${error.message}`);
  }

  destroy(): void {
    this.container.innerHTML = '';
  }
}
