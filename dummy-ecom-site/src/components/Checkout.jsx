import React, { useState, useEffect, useRef } from 'react';
import { CWMPaymentSDK } from 'cwm-payment-gateway-dropin';

function Checkout({ totalAmount, customerInfo, setCustomerInfo, cart }) {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const paymentSDKRef = useRef(null);
  const isInitializedRef = useRef(false);

  // Only initialize payment SDK once when form is ready to be shown
  useEffect(() => {
    // Cleanup function to unmount SDK
    return () => {
      if (paymentSDKRef.current) {
        paymentSDKRef.current.unmount();
        paymentSDKRef.current = null;
        isInitializedRef.current = false;
      }
    };
  }, []);

  // Initialize payment gateway when payment form should be shown
  useEffect(() => {
    if (showPaymentForm && !isInitializedRef.current) {
      initializePaymentGateway();
    }
  }, [showPaymentForm]);

  const initializePaymentGateway = async () => {
    try {
      // Cleanup any existing SDK instance
      if (paymentSDKRef.current) {
        paymentSDKRef.current.unmount();
        paymentSDKRef.current = null;
      }

      // Get API key from backend (in production, this should come from your server)
      const apiKey = 'pk_bada233a9fea0c1c65593e6fe7489bc39fba19279649bc7b1d33ebc0380607af';
      const apiUrl = 'http://localhost:5000/api/v1';

      // Create SDK instance
      const sdk = new CWMPaymentSDK({
        apiKey: apiKey,
        apiUrl: apiUrl,
        debug: true
      });

      // Mount the payment widget
      await sdk.mount('#payment-dropin-container', {
        amount: totalAmount,
        currency: 'USD',
        description: `Order for ${cart.length} item${cart.length > 1 ? 's' : ''}`,
        customerEmail: customerInfo.email,
        theme: 'light',
        onSuccess: (result) => {
          console.log('Payment successful:', result);
          setPaymentSuccess(true);
          setTransactionId(result.data.payment.transactionId);
        },
        onError: (error) => {
          console.error('Payment error:', error);
          alert('Payment failed: ' + error.message);
        }
      });

      paymentSDKRef.current = sdk;
      isInitializedRef.current = true;
    } catch (error) {
      console.error('Failed to initialize payment SDK:', error);
      alert('Failed to load payment form. Please try again.');
      isInitializedRef.current = false;
    }
  };

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  if (paymentSuccess) {
    return (
      <div className="checkout-section">
        <div className="payment-success">
          <h3>🎉 Payment Successful!</h3>
          <p>Transaction ID: {transactionId}</p>
          <p>Thank you for your purchase, {customerInfo.name}!</p>
          <p>A confirmation email has been sent to {customerInfo.email}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-section">
      <h2>Checkout</h2>
      
      <div className="checkout-form">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={customerInfo.name}
            onChange={handleInputChange}
            placeholder="John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={customerInfo.email}
            onChange={handleInputChange}
            placeholder="john@example.com"
            required
          />
        </div>

        {!showPaymentForm && customerInfo.name && customerInfo.email && (
          <button
            type="button"
            className="add-to-cart-btn"
            onClick={() => setShowPaymentForm(true)}
            style={{ marginTop: '20px' }}
          >
            Proceed to Payment
          </button>
        )}

        {showPaymentForm && (
          <div className="payment-container">
            <h3 style={{ marginBottom: '15px', color: '#2c3e50' }}>Payment Details</h3>
            <p style={{ marginBottom: '15px', color: '#7f8c8d' }}>
              Total Amount: <strong>${totalAmount.toFixed(2)}</strong>
            </p>
            <div id="payment-dropin-container"></div>
          </div>
        )}

        {(!customerInfo.name || !customerInfo.email) && (
          <p style={{ color: '#7f8c8d', fontStyle: 'italic', marginTop: '10px' }}>
            Please fill in your details to proceed with payment
          </p>
        )}
      </div>
    </div>
  );
}

export default Checkout;
