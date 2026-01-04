const express = require('express');
const retailerController = require('../controllers/retailer.controller');
const { protect, restrictTo } = require('../middlewares/auth');

const router = express.Router();

// Public route - no authentication required
router.post('/register', retailerController.registerRetailer);

// All routes below require authentication
router.use(protect);

// Retailer can access their own data
router.get('/me', restrictTo('retailer'), retailerController.getMyRetailer);

// Admin and maintainer routes
router.use(restrictTo('admin', 'maintainer'));
router.get('/', retailerController.getAllRetailers);
router.post('/', retailerController.createRetailer);
router.get('/:id', retailerController.getRetailerById);
router.patch('/:id', retailerController.updateRetailer);
router.delete('/:id', retailerController.deleteRetailer);
router.patch('/:id/toggle-status', retailerController.toggleStatus);
router.patch('/:id/approve', retailerController.approveRetailer);
router.post('/:id/regenerate-api-key', retailerController.regenerateApiKey);

module.exports = router;
