const analyticsService = require('../services/analytics.service');

const getDashboardStats = async (req, res, next) => {
  try {
    const stats = await analyticsService.getDashboardStats(req.user.role, req.user._id);

    res.status(200).json({
      status: 'success',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getPaymentsByRetailer = async (req, res, next) => {
  try {
    const data = await analyticsService.getPaymentsByRetailer();

    res.status(200).json({
      status: 'success',
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getDailyTrends = async (req, res, next) => {
  try {
    const { days = 30 } = req.query;
    const data = await analyticsService.getDailyTrends(parseInt(days));

    res.status(200).json({
      status: 'success',
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getMonthlyTrends = async (req, res, next) => {
  try {
    const { months = 12 } = req.query;
    const data = await analyticsService.getMonthlyTrends(parseInt(months));

    res.status(200).json({
      status: 'success',
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getSystemStats = async (req, res, next) => {
  try {
    const stats = await analyticsService.getSystemStats();

    res.status(200).json({
      status: 'success',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getPaymentsByRetailer,
  getDailyTrends,
  getMonthlyTrends,
  getSystemStats,
};
