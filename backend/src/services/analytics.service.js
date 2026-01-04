const Payment = require('../models/Payment');
const Retailer = require('../models/Retailer');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const getDashboardStats = async (userRole, userId) => {
  let retailerFilter = {};

  // If user is a retailer, only show their stats
  if (userRole === 'retailer') {
    const retailer = await Retailer.findOne({ userId });
    if (!retailer) {
      throw new AppError('Retailer profile not found', 404);
    }
    retailerFilter = { retailerId: retailer._id };
  }

  // Total payments count and sum
  const totalPaymentsResult = await Payment.aggregate([
    { $match: retailerFilter },
    {
      $group: {
        _id: null,
        totalCount: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
      },
    },
  ]);

  const totalPayments = totalPaymentsResult[0] || { totalCount: 0, totalAmount: 0 };

  // Payments by status
  const paymentsByStatus = await Payment.aggregate([
    { $match: retailerFilter },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        amount: { $sum: '$amount' },
      },
    },
  ]);

  // Success rate
  const successPayments = paymentsByStatus.find((p) => p._id === 'success');
  const successRate =
    totalPayments.totalCount > 0
      ? ((successPayments?.count || 0) / totalPayments.totalCount) * 100
      : 0;

  // Recent payments (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentPayments = await Payment.aggregate([
    {
      $match: {
        ...retailerFilter,
        createdAt: { $gte: sevenDaysAgo },
      },
    },
    {
      $group: {
        _id: null,
        count: { $sum: 1 },
        amount: { $sum: '$amount' },
      },
    },
  ]);

  const recent = recentPayments[0] || { count: 0, amount: 0 };

  return {
    totalPayments: {
      count: totalPayments.totalCount,
      amount: totalPayments.totalAmount,
    },
    paymentsByStatus,
    successRate: parseFloat(successRate.toFixed(2)),
    recentPayments: {
      count: recent.count,
      amount: recent.amount,
    },
  };
};

const getPaymentsByRetailer = async () => {
  const result = await Payment.aggregate([
    {
      $group: {
        _id: '$retailerId',
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        successCount: {
          $sum: { $cond: [{ $eq: ['$status', 'success'] }, 1, 0] },
        },
      },
    },
    {
      $lookup: {
        from: 'retailers',
        localField: '_id',
        foreignField: '_id',
        as: 'retailer',
      },
    },
    { $unwind: '$retailer' },
    {
      $project: {
        retailerId: '$_id',
        retailerName: '$retailer.name',
        count: 1,
        totalAmount: 1,
        successCount: 1,
        successRate: {
          $multiply: [{ $divide: ['$successCount', '$count'] }, 100],
        },
      },
    },
    { $sort: { totalAmount: -1 } },
  ]);

  return result;
};

const getDailyTrends = async (days = 30) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const result = await Payment.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
        },
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        successCount: {
          $sum: { $cond: [{ $eq: ['$status', 'success'] }, 1, 0] },
        },
        failedCount: {
          $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] },
        },
      },
    },
    { $sort: { _id: 1 } },
    {
      $project: {
        date: '$_id',
        count: 1,
        totalAmount: 1,
        successCount: 1,
        failedCount: 1,
        _id: 0,
      },
    },
  ]);

  return result;
};

const getMonthlyTrends = async (months = 12) => {
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);

  const result = await Payment.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m', date: '$createdAt' },
        },
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        successCount: {
          $sum: { $cond: [{ $eq: ['$status', 'success'] }, 1, 0] },
        },
        failedCount: {
          $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] },
        },
      },
    },
    { $sort: { _id: 1 } },
    {
      $project: {
        month: '$_id',
        count: 1,
        totalAmount: 1,
        successCount: 1,
        failedCount: 1,
        _id: 0,
      },
    },
  ]);

  return result;
};

const getSystemStats = async () => {
  const totalUsers = await User.countDocuments();
  const activeUsers = await User.countDocuments({ isActive: true });
  const totalRetailers = await Retailer.countDocuments();
  const activeRetailers = await Retailer.countDocuments({ status: 'active' });
  const totalPayments = await Payment.countDocuments();

  return {
    users: {
      total: totalUsers,
      active: activeUsers,
    },
    retailers: {
      total: totalRetailers,
      active: activeRetailers,
    },
    payments: {
      total: totalPayments,
    },
  };
};

module.exports = {
  getDashboardStats,
  getPaymentsByRetailer,
  getDailyTrends,
  getMonthlyTrends,
  getSystemStats,
};
