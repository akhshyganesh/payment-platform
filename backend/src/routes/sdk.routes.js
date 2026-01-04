const express = require('express');
const paymentService = require('../services/payment.service');
const retailerService = require('../services/retailer.service');
const AppError = require('../utils/AppError');
const { createPaymentSchema } = require('../validations/payment.validation');

const router = express.Router();

// Middleware to verify API key
const verifyApiKey = async (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'];
    
    if (!apiKey) {
      return next(new AppError('API key is required', 401));
    }

    const retailer = await retailerService.verifyApiKey(apiKey);
    req.retailer = retailer;
    next();
  } catch (error) {
    next(error);
  }
};

// SDK endpoint to create payment
router.post('/payment', verifyApiKey, async (req, res, next) => {
  try {
    const paymentData = {
      ...req.body,
      retailerId: req.retailer._id.toString(),
    };

    const { error, value } = createPaymentSchema.validate(paymentData);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const payment = await paymentService.createPayment(value);

    res.status(201).json({
      status: 'success',
      data: { payment },
    });
  } catch (error) {
    next(error);
  }
});

// SDK endpoint to verify retailer API key (health check)
router.get('/verify', verifyApiKey, async (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'API key is valid',
    data: {
      retailer: {
        id: req.retailer._id,
        name: req.retailer.name,
        status: req.retailer.status,
      },
    },
  });
});

module.exports = router;
