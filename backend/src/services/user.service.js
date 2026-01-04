const User = require('../models/User');
const AppError = require('../utils/AppError');

const getAllUsers = async (filters = {}) => {
  const { role, isActive, page = 1, limit = 10 } = filters;
  
  const query = {};
  if (role) query.role = role;
  if (isActive !== undefined) query.isActive = isActive;

  const skip = (page - 1) * limit;
  
  const users = await User.find(query)
    .select('-password -refreshToken')
    .limit(parseInt(limit))
    .skip(skip)
    .sort('-createdAt');

  const total = await User.countDocuments(query);

  return {
    users,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const getUserById = async (userId) => {
  const user = await User.findById(userId).select('-password -refreshToken');
  
  if (!user) {
    throw new AppError('User not found', 404);
  }

  return user;
};

const createUser = async (userData, createdBy) => {
  const { username, email, password, role } = userData;

  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    throw new AppError('User with this email or username already exists', 400);
  }

  const user = await User.create({
    username,
    email,
    password,
    role,
    createdBy,
  });

  user.password = undefined;
  return user;
};

const updateUser = async (userId, updateData) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  // Prevent updating password through this method
  if (updateData.password) {
    delete updateData.password;
  }

  Object.assign(user, updateData);
  await user.save();

  user.password = undefined;
  user.refreshToken = undefined;

  return user;
};

const deleteUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  // Soft delete
  user.isDeleted = true;
  user.isActive = false;
  await user.save();

  return { message: 'User deleted successfully' };
};

const resetPassword = async (userId, newPassword) => {
  const user = await User.findById(userId).select('+password');

  if (!user) {
    throw new AppError('User not found', 404);
  }

  user.password = newPassword;
  user.refreshToken = null; // Invalidate refresh token
  await user.save();

  return { message: 'Password reset successfully' };
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  resetPassword,
};
