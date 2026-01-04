const Payment = require('../models/Payment');
const Retailer = require('../models/Retailer');
const AppError = require('../utils/AppError');
const crypto = require('crypto');

const getAllPayments = async (filters = {}, userRole, userId) => {
  const { retailerId, status, startDate, endDate, page = 1, limit = 10 } = filters;
  
  const query = {};
  
  // If user is a retailer, only show their payments
  if (userRole === 'retailer') {
    const retailer = await Retailer.findOne({ userId });
    if (!retailer) {
      throw new AppError('Retailer profile not found', 404);
    }
    query.retailerId = retailer._id;
  } else if (retailerId) {
    query.retailerId = retailerId;
  }

  if (status) query.status = status;
  
  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) query.createdAt.$gte = new Date(startDate);
    if (endDate) query.createdAt.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;
  
  const payments = await Payment.find(query)
    .populate('retailerId', 'name businessDetails.businessName')
    .limit(parseInt(limit))
    .skip(skip)
    .sort('-createdAt');

  const total = await Payment.countDocuments(query);

  return {
    payments,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const getPaymentById = async (paymentId, userRole, userId) => {
  const payment = await Payment.findById(paymentId).populate('retailerId', 'name businessDetails');
  
  if (!payment) {
    throw new AppError('Payment not found', 404);
  }

  // Check if retailer is authorized to view this payment
  if (userRole === 'retailer') {
    const retailer = await Retailer.findOne({ userId });
    if (!retailer || payment.retailerId._id.toString() !== retailer._id.toString()) {
      throw new AppError('You are not authorized to view this payment', 403);
    }
  }

  return payment;
};

const createPayment = async (paymentData) => {
  const {
    retailerId,
    amount,
    currency,
    cardHolderName,
    cardLast4Digits,
    expiryDate,
    paymentMethod,
    customerEmail,
    description,
  } = paymentData;

  // Verify retailer exists and is active
  const retailer = await Retailer.findById(retailerId);
  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  if (retailer.status !== 'active') {
    throw new AppError('Retailer is not active', 400);
  }

  // Generate unique transaction ID
  const transactionId = `TXN_${Date.now()}_${crypto.randomBytes(8).toString('hex')}`;
  const paymentGatewayRef = `PG_${crypto.randomBytes(16).toString('hex')}`;

  // Simulate payment processing (in production, integrate with actual gateway)
  const status = Math.random() > 0.1 ? 'success' : 'failed';
  const failureReason = status === 'failed' ? 'Insufficient funds' : undefined;

  const payment = await Payment.create({
    retailerId,
    amount,
    currency,
    status,
    cardHolderName,
    cardLast4Digits,
    expiryDate,
    transactionId,
    paymentGatewayRef,
    paymentMethod,
    customerEmail,
    description,
    failureReason,
  });

  await payment.populate('retailerId', 'name businessDetails.businessName');

  return payment;
};

const updatePayment = async (paymentId, updateData) => {
  const payment = await Payment.findById(paymentId);

  if (!payment) {
    throw new AppError('Payment not found', 404);
  }

  Object.assign(payment, updateData);
  await payment.save();

  await payment.populate('retailerId', 'name businessDetails.businessName');

  return payment;
};

const refundPayment = async (paymentId, userRole, userId, reason) => {
  const payment = await Payment.findById(paymentId).populate('retailerId', 'name businessDetails.businessName');

  if (!payment) {
    throw new AppError('Payment not found', 404);
  }

  // Check if retailer is authorized to refund this payment
  if (userRole === 'retailer') {
    const retailer = await Retailer.findOne({ userId });
    if (!retailer || payment.retailerId._id.toString() !== retailer._id.toString()) {
      throw new AppError('You are not authorized to refund this payment', 403);
    }
  }

  // Only successful payments can be refunded
  if (payment.status !== 'success') {
    throw new AppError(`Cannot refund payment with status: ${payment.status}`, 400);
  }

  // Update payment status to refunded
  payment.status = 'refunded';
  payment.metadata = payment.metadata || new Map();
  payment.metadata.set('refundReason', reason || 'No reason provided');
  payment.metadata.set('refundedAt', new Date().toISOString());
  payment.metadata.set('refundedBy', userRole);
  
  await payment.save();

  return payment;
};

module.exports = {
  getAllPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  refundPayment,
};
