const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    retailerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Retailer',
      required: [true, 'Retailer ID is required'],
      index: true,
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    currency: {
      type: String,
      default: 'USD',
      uppercase: true,
      trim: true,
      maxlength: 3,
    },
    status: {
      type: String,
      enum: ['success', 'failed', 'pending', 'refunded'],
      default: 'pending',
      required: true,
      index: true,
    },
    cardHolderName: {
      type: String,
      required: [true, 'Card holder name is required'],
      trim: true,
    },
    cardLast4Digits: {
      type: String,
      required: [true, 'Card last 4 digits is required'],
      length: 4,
      match: [/^\d{4}$/, 'Card last 4 digits must be 4 numeric digits'],
    },
    expiryDate: {
      type: String,
      required: [true, 'Expiry date is required'],
      match: [/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiry date must be in MM/YY format'],
    },
    paymentGatewayRef: {
      type: String,
      unique: true,
      sparse: true,
    },
    transactionId: {
      type: String,
      unique: true,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['credit_card', 'debit_card', 'wallet'],
      default: 'credit_card',
    },
    customerEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    metadata: {
      type: Map,
      of: String,
    },
    failureReason: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
paymentSchema.index({ retailerId: 1, createdAt: -1 });
paymentSchema.index({ status: 1, createdAt: -1 });
paymentSchema.index({ transactionId: 1 });
paymentSchema.index({ createdAt: -1 });

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;
