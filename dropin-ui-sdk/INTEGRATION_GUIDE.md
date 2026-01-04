# CWM Payment Gateway - Drop-in SDK Integration Guide

## Table of Contents
1. [Getting Your API Key](#getting-your-api-key)
2. [Installation](#installation)
3. [Quick Start](#quick-start)
4. [Framework Integrations](#framework-integrations)
5. [API Reference](#api-reference)
6. [Security Best Practices](#security-best-practices)
7. [Testing](#testing)
8. [Troubleshooting](#troubleshooting)

---

## Getting Your API Key

### Step 1: Register as a Retailer
1. Go to the CWM Payment Gateway registration page
2. Fill in your business details
3. Submit your application for approval

### Step 2: Wait for Approval
- Your application will be reviewed by an administrator
- You'll receive an email notification once approved

### Step 3: Access Your API Key
1. Log in to the retailer dashboard
2. Navigate to "Retailers Management"
3. Click the key icon (🔑) next to your retailer account
4. Copy your API key
5. **Keep it secure!** Never commit it to public repositories

### Step 4: Regenerate if Compromised
If your API key is ever exposed:
1. Go to the retailer dashboard
2. Click the key icon for your account
3. Click "Regenerate Key"
4. Update your integration with the new key

---

## Installation

### Via NPM (Recommended for React, Vue, Angular, etc.)

```bash
npm install @cwm-payment-gateway/dropin-sdk
```

### Via CDN (For plain HTML/JavaScript)

```html
<script src="https://unpkg.com/@cwm-payment-gateway/dropin-sdk@latest/dist/index.js"></script>
```

---

## Quick Start

### HTML/JavaScript

```html
<!DOCTYPE html>
<html>
<head>
  <title>Payment Page</title>
</head>
<body>
  <div id="payment-widget"></div>

  <script src="https://unpkg.com/@cwm-payment-gateway/dropin-sdk@latest/dist/index.js"></script>
  <script>
    const payment = new CWMPaymentSDK({
      apiKey: 'pk_YOUR_API_KEY_HERE',
      apiUrl: 'https://your-gateway-url.com/api/v1',
    });

    payment.mount('#payment-widget', {
      amount: 99.99,
      currency: 'USD',
      description: 'Product Purchase',
      customerEmail: 'customer@example.com',
      
      onSuccess: (result) => {
        console.log('Payment successful!', result);
        // Redirect to success page or show confirmation
        window.location.href = '/payment-success?txn=' + result.data.payment.transactionId;
      },
      
      onError: (error) => {
        console.error('Payment failed:', error);
        alert('Payment failed: ' + error.message);
      },
    });
  </script>
</body>
</html>
```

---

## Framework Integrations

### React

```jsx
import React, { useEffect, useRef } from 'react';
import { CWMPaymentSDK } from '@cwm-payment-gateway/dropin-sdk';

function PaymentComponent({ amount, onSuccess, onError }) {
  const containerRef = useRef(null);
  const sdkRef = useRef(null);

  useEffect(() => {
    // Initialize SDK
    sdkRef.current = new CWMPaymentSDK({
      apiKey: process.env.REACT_APP_CWM_API_KEY,
      apiUrl: process.env.REACT_APP_CWM_API_URL,
    });

    // Mount widget
    if (containerRef.current) {
      sdkRef.current.mount(containerRef.current, {
        amount,
        currency: 'USD',
        onSuccess,
        onError,
      });
    }

    // Cleanup
    return () => {
      if (sdkRef.current) {
        sdkRef.current.unmount();
      }
    };
  }, [amount, onSuccess, onError]);

  return <div ref={containerRef} />;
}

export default PaymentComponent;
```

### Vue.js

```vue
<template>
  <div ref="paymentContainer"></div>
</template>

<script>
import { CWMPaymentSDK } from '@cwm-payment-gateway/dropin-sdk';

export default {
  name: 'PaymentWidget',
  props: {
    amount: {
      type: Number,
      required: true,
    },
  },
  mounted() {
    this.sdk = new CWMPaymentSDK({
      apiKey: process.env.VUE_APP_CWM_API_KEY,
      apiUrl: process.env.VUE_APP_CWM_API_URL,
    });

    this.sdk.mount(this.$refs.paymentContainer, {
      amount: this.amount,
      currency: 'USD',
      onSuccess: this.handleSuccess,
      onError: this.handleError,
    });
  },
  beforeUnmount() {
    if (this.sdk) {
      this.sdk.unmount();
    }
  },
  methods: {
    handleSuccess(result) {
      this.$emit('success', result);
    },
    handleError(error) {
      this.$emit('error', error);
    },
  },
};
</script>
```

### Angular

```typescript
import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CWMPaymentSDK } from '@cwm-payment-gateway/dropin-sdk';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-payment',
  template: '<div #paymentContainer></div>',
})
export class PaymentComponent implements OnInit, OnDestroy {
  @ViewChild('paymentContainer') container!: ElementRef;
  
  private sdk: any;

  ngOnInit() {
    this.sdk = new CWMPaymentSDK({
      apiKey: environment.cwmApiKey,
      apiUrl: environment.cwmApiUrl,
    });

    this.sdk.mount(this.container.nativeElement, {
      amount: 99.99,
      currency: 'USD',
      onSuccess: (result: any) => {
        console.log('Payment successful', result);
      },
      onError: (error: any) => {
        console.error('Payment failed', error);
      },
    });
  }

  ngOnDestroy() {
    if (this.sdk) {
      this.sdk.unmount();
    }
  }
}
```

---

## API Reference

### Constructor: `new CWMPaymentSDK(config)`

**Parameters:**
- `config.apiKey` (string, required) - Your retailer API key
- `config.apiUrl` (string, required) - The payment gateway API URL
- `config.debug` (boolean, optional) - Enable debug logging

**Example:**
```javascript
const sdk = new CWMPaymentSDK({
  apiKey: 'pk_abc123...',
  apiUrl: 'https://api.example.com/api/v1',
  debug: true,
});
```

### Method: `mount(selector, options)`

Mount the payment widget to a DOM element.

**Parameters:**
- `selector` (string | HTMLElement, required) - CSS selector or DOM element
- `options` (object, required):
  - `amount` (number, required) - Payment amount
  - `currency` (string, optional) - Currency code (default: 'USD')
  - `description` (string, optional) - Payment description
  - `customerEmail` (string, optional) - Customer email
  - `theme` ('light' | 'dark', optional) - UI theme
  - `onSuccess` (function, required) - Success callback
  - `onError` (function, required) - Error callback

**Example:**
```javascript
sdk.mount('#payment-widget', {
  amount: 149.99,
  currency: 'USD',
  description: 'Premium Subscription',
  customerEmail: 'user@example.com',
  theme: 'light',
  onSuccess: (result) => console.log(result),
  onError: (error) => console.error(error),
});
```

### Method: `unmount()`

Remove the payment widget and cleanup resources.

**Example:**
```javascript
sdk.unmount();
```

---

## Security Best Practices

### 1. Protect Your API Key
```javascript
// ❌ NEVER do this
const sdk = new CWMPaymentSDK({
  apiKey: 'pk_abc123...', // Hardcoded key
});

// ✅ Use environment variables
const sdk = new CWMPaymentSDK({
  apiKey: process.env.REACT_APP_CWM_API_KEY,
});
```

### 2. Use HTTPS in Production
Always use HTTPS URLs for your payment gateway in production.

### 3. Validate on Backend
After a successful payment:
1. Verify the transaction on your backend
2. Check the payment status via API
3. Only then fulfill the order

### 4. Regenerate Compromised Keys
If your API key is ever exposed:
- Immediately regenerate it in the dashboard
- Update all integrations with the new key

---

## Testing

### Test Card Numbers

Use these test card numbers for development:

**Successful Payment:**
- Card: `4111 1111 1111 1111`
- Expiry: Any future date (e.g., `12/25`)
- CVV: Any 3 digits (e.g., `123`)

**Failed Payment:**
- Card: `4000 0000 0000 0002`
- Expiry: Any future date
- CVV: Any 3 digits

### Test Mode
Enable debug mode to see detailed logs:

```javascript
const sdk = new CWMPaymentSDK({
  apiKey: 'pk_test_...',
  apiUrl: 'http://localhost:3000/api/v1',
  debug: true, // Enable logging
});
```

---

## Troubleshooting

### Error: "API key is required"
**Solution:** Make sure you're passing the `apiKey` parameter when initializing the SDK.

### Error: "Invalid API key"
**Solutions:**
1. Verify your API key is correct
2. Check that your retailer account is approved
3. Ensure your retailer account is active

### Error: "Container not found"
**Solution:** Make sure the DOM element exists before calling `mount()`.

```javascript
// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  sdk.mount('#payment-widget', options);
});
```

### Payment widget not displaying
**Solutions:**
1. Check browser console for errors
2. Verify the container element has enough space
3. Ensure no CSS is hiding the widget

### CORS errors
**Solution:** Make sure your domain is whitelisted in the payment gateway CORS settings.

---

## Support

For technical support:
- Email: support@cwm-payment-gateway.com
- Documentation: https://docs.cwm-payment-gateway.com
- GitHub: https://github.com/cwm-payment-gateway/dropin-sdk

---

## Changelog

### v1.0.0 (2026-01-04)
- Initial release
- Basic payment widget
- Light and dark themes
- Card payment support
- React, Vue, and Angular examples
