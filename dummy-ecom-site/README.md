# Demo E-Commerce Site

A simple React-based e-commerce demo site that integrates with the CWM Payment Gateway Drop-in UI SDK.

## Features

- Product catalog with add to cart functionality
- Shopping cart with quantity management
- Checkout form with customer information
- Payment processing using the CWM Payment Gateway Drop-in SDK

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

1. Get an API key from your CWM Payment Gateway backend
2. Update the `apiKey` in `src/components/Checkout.jsx`

## Technologies

- React 18
- Vite
- CWM Payment Gateway Drop-in UI SDK (local)
