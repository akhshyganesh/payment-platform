const Retailer = require('../models/Retailer');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const crypto = require('crypto');

const getAllRetailers = async (filters = {}) => {
  const { status, approvalStatus, page = 1, limit = 10 } = filters;
  
  const query = {};
  if (status) query.status = status;
  if (approvalStatus) query.approvalStatus = approvalStatus;

  const skip = (page - 1) * limit;
  
  const retailers = await Retailer.find(query)
    .populate('userId', 'username email')
    .populate('approvedBy', 'username email')
    .limit(parseInt(limit))
    .skip(skip)
    .sort('-createdAt');

  const total = await Retailer.countDocuments(query);

  return {
    retailers,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const getRetailerById = async (retailerId) => {
  const retailer = await Retailer.findById(retailerId).populate('userId', 'username email');
  
  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  return retailer;
};

const getRetailerByUserId = async (userId) => {
  const retailer = await Retailer.findOne({ userId }).populate('userId', 'username email');
  
  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  return retailer;
};

const createRetailer = async (retailerData, createdBy) => {
  const { userId, name, status, businessDetails, commissionRate } = retailerData;

  // Check if user exists and has retailer role
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  if (user.role !== 'retailer') {
    throw new AppError('User must have retailer role', 400);
  }

  // Check if retailer already exists for this user
  const existingRetailer = await Retailer.findOne({ userId });
  if (existingRetailer) {
    throw new AppError('Retailer already exists for this user', 400);
  }

  // Generate unique API key
  const apiKey = `pk_${crypto.randomBytes(32).toString('hex')}`;

  const retailer = await Retailer.create({
    name,
    userId,
    status,
    businessDetails,
    commissionRate,
    apiKey,
    createdBy,
  });

  await retailer.populate('userId', 'username email');

  return retailer;
};

const updateRetailer = async (retailerId, updateData) => {
  const retailer = await Retailer.findById(retailerId);

  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  Object.assign(retailer, updateData);
  await retailer.save();

  await retailer.populate('userId', 'username email');

  return retailer;
};

const deleteRetailer = async (retailerId) => {
  const retailer = await Retailer.findById(retailerId);

  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  // Soft delete
  retailer.isDeleted = true;
  retailer.status = 'inactive';
  await retailer.save();

  return { message: 'Retailer deleted successfully' };
};

const toggleRetailerStatus = async (retailerId) => {
  const retailer = await Retailer.findById(retailerId);

  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  retailer.status = retailer.status === 'active' ? 'inactive' : 'active';
  await retailer.save();

  await retailer.populate('userId', 'username email');

  return retailer;
};

const registerRetailer = async (registrationData) => {
  const { username, email, password, name, businessDetails } = registrationData;

  // Check if user already exists
  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    throw new AppError('User with this email or username already exists', 400);
  }

  // Create user account with retailer role
  const user = await User.create({
    username,
    email,
    password,
    role: 'retailer',
    isActive: false, // Set to inactive until approved
  });

  // Create retailer profile with pending approval
  const retailer = await Retailer.create({
    name,
    userId: user._id,
    status: 'inactive',
    approvalStatus: 'pending',
    businessDetails,
    commissionRate: 2.5, // Default commission rate
  });

  await retailer.populate('userId', 'username email');

  return retailer;
};

const approveRetailer = async (retailerId, approvalData, approvedBy) => {
  const { approvalStatus, rejectionReason } = approvalData;

  const retailer = await Retailer.findById(retailerId);

  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  if (retailer.approvalStatus !== 'pending') {
    throw new AppError('Retailer has already been processed', 400);
  }

  // Update retailer approval status
  retailer.approvalStatus = approvalStatus;
  retailer.approvedBy = approvedBy;
  retailer.approvedAt = new Date();

  if (approvalStatus === 'approved') {
    retailer.status = 'active';
    retailer.rejectionReason = undefined;
    
    // Generate API key for approved retailer
    const apiKey = `pk_${crypto.randomBytes(32).toString('hex')}`;
    retailer.apiKey = apiKey;

    // Activate user account
    const user = await User.findById(retailer.userId);
    if (user) {
      user.isActive = true;
      await user.save();
    }
  } else if (approvalStatus === 'rejected') {
    retailer.status = 'inactive';
    retailer.rejectionReason = rejectionReason;
  }

  await retailer.save();
  await retailer.populate('userId', 'username email');
  await retailer.populate('approvedBy', 'username email');

  return retailer;
};

const regenerateApiKey = async (retailerId) => {
  const retailer = await Retailer.findById(retailerId);

  if (!retailer) {
    throw new AppError('Retailer not found', 404);
  }

  if (retailer.approvalStatus !== 'approved' || retailer.status !== 'active') {
    throw new AppError('Only active approved retailers can regenerate API keys', 400);
  }

  // Generate new API key
  const apiKey = `pk_${crypto.randomBytes(32).toString('hex')}`;
  retailer.apiKey = apiKey;
  
  await retailer.save();
  await retailer.populate('userId', 'username email');

  return retailer;
};

const verifyApiKey = async (apiKey) => {
  const retailer = await Retailer.findOne({ apiKey });

  if (!retailer) {
    throw new AppError('Invalid API key', 401);
  }

  if (retailer.status !== 'active' || retailer.approvalStatus !== 'approved') {
    throw new AppError('Retailer account is not active', 403);
  }

  return retailer;
};

module.exports = {
  getAllRetailers,
  getRetailerById,
  getRetailerByUserId,
  createRetailer,
  updateRetailer,
  deleteRetailer,
  toggleRetailerStatus,
  registerRetailer,
  approveRetailer,
  regenerateApiKey,
  verifyApiKey,
};
