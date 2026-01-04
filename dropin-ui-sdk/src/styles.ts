export const styles = `
.cwm-payment-widget {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  max-width: 450px;
  margin: 0 auto;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.cwm-payment-widget.light {
  background: #ffffff;
  color: #1a1a1a;
}

.cwm-payment-widget.dark {
  background: #1a1a1a;
  color: #ffffff;
}

.cwm-payment-header {
  text-align: center;
  margin-bottom: 24px;
}

.cwm-payment-title {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px 0;
}

.cwm-payment-amount {
  font-size: 32px;
  font-weight: 700;
  color: #4f46e5;
  margin: 0;
}

.cwm-form-group {
  margin-bottom: 16px;
}

.cwm-form-label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 500;
}

.cwm-form-input {
  width: 100%;
  padding: 10px 12px;
  font-size: 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.cwm-payment-widget.light .cwm-form-input {
  background: #ffffff;
  color: #1a1a1a;
}

.cwm-payment-widget.dark .cwm-form-input {
  background: #2d2d2d;
  color: #ffffff;
  border-color: #404040;
}

.cwm-form-input:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.cwm-form-input.error {
  border-color: #ef4444;
}

.cwm-error-message {
  color: #ef4444;
  font-size: 13px;
  margin-top: 4px;
}

.cwm-form-row {
  display: flex;
  gap: 12px;
}

.cwm-form-row .cwm-form-group {
  flex: 1;
}

.cwm-card-icons {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.cwm-card-icon {
  width: 40px;
  height: 26px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
  background: #f9fafb;
}

.cwm-submit-button {
  width: 100%;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  background: #4f46e5;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 24px;
}

.cwm-submit-button:hover:not(:disabled) {
  background: #4338ca;
}

.cwm-submit-button:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.cwm-spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #ffffff;
  animation: cwm-spin 0.6s linear infinite;
  margin-right: 8px;
}

@keyframes cwm-spin {
  to { transform: rotate(360deg); }
}

.cwm-success-message {
  text-align: center;
  padding: 32px;
}

.cwm-success-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: #ffffff;
}

.cwm-success-title {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px 0;
}

.cwm-success-details {
  font-size: 14px;
  color: #6b7280;
  margin-top: 16px;
}

.cwm-powered-by {
  text-align: center;
  margin-top: 24px;
  font-size: 12px;
  color: #9ca3af;
}
`;
