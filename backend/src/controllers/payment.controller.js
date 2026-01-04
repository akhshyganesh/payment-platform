const paymentService = require('../services/payment.service');
const AppError = require('../utils/AppError');
const {
  createPaymentSchema,
  updatePaymentSchema,
} = require('../validations/payment.validation');

const getAllPayments = async (req, res, next) => {
  try {
    const { retailerId, status, startDate, endDate, page, limit } = req.query;
    const result = await paymentService.getAllPayments(
      { retailerId, status, startDate, endDate, page, limit },
      req.user.role,
      req.user._id
    );

    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getPaymentById = async (req, res, next) => {
  try {
    const payment = await paymentService.getPaymentById(
      req.params.id,
      req.user.role,
      req.user._id
    );

    res.status(200).json({
      status: 'success',
      data: { payment },
    });
  } catch (error) {
    next(error);
  }
};

const createPayment = async (req, res, next) => {
  try {
    const { error, value } = createPaymentSchema.validate(req.body);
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
};

const updatePayment = async (req, res, next) => {
  try {
    const { error, value } = updatePaymentSchema.validate(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const payment = await paymentService.updatePayment(req.params.id, value);

    res.status(200).json({
      status: 'success',
      data: { payment },
    });
  } catch (error) {
    next(error);
  }
};

const refundPayment = async (req, res, next) => {
  try {
    const { reason } = req.body;
    const payment = await paymentService.refundPayment(
      req.params.id,
      req.user.role,
      req.user._id,
      reason
    );

    res.status(200).json({
      status: 'success',
      data: { payment },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  refundPayment,
};
