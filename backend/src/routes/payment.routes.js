const express = require('express');
const paymentController = require('../controllers/payment.controller');
const { protect, restrictTo } = require('../middlewares/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get('/', paymentController.getAllPayments);
router.get('/:id', paymentController.getPaymentById);

// Only admin and maintainer can create/update payments
router.post('/', restrictTo('admin', 'maintainer'), paymentController.createPayment);
router.patch('/:id', restrictTo('admin', 'maintainer'), paymentController.updatePayment);

// Both maintainer and retailer can refund payments
router.post('/:id/refund', restrictTo('admin', 'maintainer', 'retailer'), paymentController.refundPayment);

module.exports = router;
