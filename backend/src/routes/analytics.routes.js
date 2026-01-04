const express = require('express');
const analyticsController = require('../controllers/analytics.controller');
const { protect, restrictTo } = require('../middlewares/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get('/dashboard', analyticsController.getDashboardStats);
router.get('/daily-trends', analyticsController.getDailyTrends);
router.get('/monthly-trends', analyticsController.getMonthlyTrends);

// Admin only routes
router.get('/retailers', restrictTo('admin', 'maintainer'), analyticsController.getPaymentsByRetailer);
router.get('/system', restrictTo('admin'), analyticsController.getSystemStats);

module.exports = router;
