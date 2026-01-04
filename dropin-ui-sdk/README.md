# CWM Payment Gateway - Drop-in UI SDK

> **🎥 Built LIVE in 30 minutes!**  
> Watch the complete build: [YouTube Live Stream](https://youtube.com/live/uq0BpkuJmzY)

A lightweight, easy-to-integrate payment SDK for retailers using the CWM Payment Gateway.

## Project Structure

```
dropin-ui-sdk/
├── src/
│   ├── index.ts       # Main entry point
│   ├── sdk.ts         # Core SDK class
│   ├── api.ts         # API communication
│   ├── ui.ts          # Payment form UI
│   ├── styles.ts      # Inline CSS styles
│   └── types.ts       # TypeScript interfaces
│
├── examples/          # Integration examples
│   ├── simple.html    # Basic integration
│   ├── dark-mode.html # Dark theme example
│   └── react.html     # React integration
│
├── rollup.config.js   # Bundler configuration
├── tsconfig.json      # TypeScript configuration
├── package.json
├── INTEGRATION_GUIDE.md  # Detailed integration docs
└── README.md
```

### 📂 Key Files

| File | Purpose |
|------|---------|
| **sdk.ts** | Main SDK class with mount/unmount methods |
| **api.ts** | Backend API communication |
| **ui.ts** | Payment form generation and event handling |
| **styles.ts** | CSS-in-JS for form styling |
| **types.ts** | TypeScript type definitions |

```bash
npm install @cwm-payment-gateway/dropin-sdk
```

Or via CDN:

```html
<script src="https://unpkg.com/@cwm-payment-gateway/dropin-sdk@latest/dist/index.js"></script>
```


## Installation


## Quick Start

Login to your retailer dashboard and navigate to the API Keys section to get your unique API key.


### 1. Get Your API Key

```javascript
import { CWMPaymentSDK } from '@cwm-payment-gateway/dropin-sdk';

const payment = new CWMPaymentSDK({
  apiKey: 'your-api-key-here',
  apiUrl: 'https://your-payment-gateway.com/api/v1',
});
```


### 2. Initialize the SDK

```javascript
// Mount the payment widget to a container
payment.mount('#payment-container', {
  amount: 100.00,
  currency: 'USD',
  onSuccess: (paymentResult) => {
    console.log('Payment successful:', paymentResult);
  },
  onError: (error) => {
    console.error('Payment failed:', error);
  },
  theme: 'light', // or 'dark'
});
```


### 3. Create a Payment Form

```html
<!DOCTYPE html>
<html>
<head>
  <title>Payment Example</title>
</head>
<body>
  <div id="payment-container"></div>

  <script src="https://unpkg.com/@cwm-payment-gateway/dropin-sdk@latest/dist/index.js"></script>
  <script>
    const payment = new CWMPaymentSDK({
      apiKey: 'pk_your_api_key_here',
      apiUrl: 'http://localhost:3000/api/v1',
    });

    payment.mount('#payment-container', {
      amount: 99.99,
      currency: 'USD',
      onSuccess: (result) => {
        alert('Payment successful! Transaction ID: ' + result.payment.transactionId);
      },
      onError: (error) => {
        alert('Payment failed: ' + error.message);
      },
    });
  </script>
</body>
</html>
```

## API Reference

### Constructor Options

```typescript
interface SDKConfig {
  apiKey: string;        // Your retailer API key (required)
  apiUrl: string;        // Payment gateway API URL (required)
  debug?: boolean;       // Enable debug mode (optional)
}
```

### Mount Options

```typescript
interface MountOptions {
  amount: number;                           // Payment amount (required)
  currency?: string;                        // Currency code (default: 'USD')
  description?: string;                     // Payment description (optional)
  customerEmail?: string;                   // Customer email (optional)
  theme?: 'light' | 'dark';                // UI theme (default: 'light')
  onSuccess: (result: PaymentResult) => void;  // Success callback (required)
  onError: (error: Error) => void;           // Error callback (required)
}
```

### Payment Result

```typescript
interface PaymentResult {
  status: 'success';
  payment: {
    _id: string;
    transactionId: string;
    amount: number;
    currency: string;
    status: 'success' | 'failed' | 'pending';
    cardLast4Digits: string;
    createdAt: string;
  };
}
```

## Security

- Never expose your API key in public repositories
- Use environment variables for API keys in production
- Regenerate your API key if compromised
- Always validate payment results on your backend

## Support

For issues and support:
- 📖 Check the [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) for detailed examples
- 📺 Watch the [YouTube Live Stream](https://youtube.com/live/uq0BpkuJmzY) to see it built
- 💬 Contact your payment gateway administrator

## License

MIT - See the [LICENSE](../LICENSE) file in the root directory.

---

**🎬 Built live on stream in ~30 minutes!**  
Watch how it was made: [YouTube Live Session](https://youtube.com/live/uq0BpkuJmzY)
