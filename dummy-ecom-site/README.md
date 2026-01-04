# Demo E-Commerce Site

> **🎥 Built LIVE as an SDK Demo!**  
> Watch the full session: [YouTube Live Stream](https://youtube.com/live/uq0BpkuJmzY)

A simple React-based e-commerce demo site showcasing how retailers can integrate the CWM Payment Gateway Drop-in UI SDK into their existing applications.

## Purpose

This demo site demonstrates:
- ✅ Real-world SDK integration in a React application
- ✅ Shopping cart functionality with payment processing
- ✅ Customer information collection
- ✅ Payment flow from cart to completion
- ✅ Error handling and success states

## Features

- 🛍️ Product catalog with add to cart functionality
- 🛒 Shopping cart with quantity management
- 📝 Checkout form with customer information
- 💳 Payment processing using the CWM Payment Gateway Drop-in SDK
- ✅ Success/error handling for payments

## Project Structure

```
dummy-ecom-site/
├── src/
│   ├── components/
│   │   ├── ProductGrid.jsx  # Product catalog display
│   │   ├── Cart.jsx         # Shopping cart component
│   │   └── Checkout.jsx     # Checkout & payment form
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Styling
│
├── index.html
├── package.json
├── vite.config.js           # Vite configuration
└── README.md
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3001`

## Configuration

Before using the payment gateway, you need to:

1. **Get an API key** from your CWM Payment Gateway retailer dashboard
2. **Update the API key** in [src/components/Checkout.jsx](src/components/Checkout.jsx)
3. **Ensure backend is running** on `http://localhost:5000`

```javascript
// In src/components/Checkout.jsx
const payment = new CWMPaymentSDK({
  apiKey: 'YOUR_API_KEY_HERE',  // Replace with your actual API key
  apiUrl: 'http://localhost:5000/api/v1',
});
```

## Technologies

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CWM Payment Gateway Drop-in UI SDK** - Payment processing

## How It Works

1. **Browse Products** - User views products and adds items to cart
2. **View Cart** - User reviews cart items and quantities
3. **Checkout** - User enters shipping/billing information
4. **Payment** - SDK renders payment form
5. **Process** - Payment is submitted to the gateway
6. **Confirmation** - User sees success or error message

## Integration Reference

This demo shows the minimal code needed to integrate the SDK:

```javascript
import { CWMPaymentSDK } from '@cwm-payment-gateway/dropin-sdk';

// Initialize SDK
const payment = new CWMPaymentSDK({
  apiKey: 'your-api-key',
  apiUrl: 'http://localhost:5000/api/v1',
});

// Mount payment form
payment.mount('#payment-container', {
  amount: totalAmount,
  currency: 'USD',
  onSuccess: (result) => {
    // Handle successful payment
  },
  onError: (error) => {
    // Handle payment error
  },
});
```

## License

MIT - See the [LICENSE](../LICENSE) file in the root directory.

---

**🎬 Watch this demo being built live!**  
YouTube: [Live Coding Session](https://youtube.com/live/uq0BpkuJmzY)
