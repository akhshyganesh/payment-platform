const retailerService = require('../services/retailer.service');
const AppError = require('../utils/AppError');
const {
  createRetailerSchema,
  updateRetailerSchema,
} = require('../validations/retailer.validation');
const {
  retailerRegistrationSchema,
  approveRetailerSchema,
} = require('../validations/registration.validation');

const getAllRetailers = async (req, res, next) => {
  try {
    const { status, approvalStatus, page, limit } = req.query;
    const result = await retailerService.getAllRetailers({ status, approvalStatus, page, limit });

    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getRetailerById = async (req, res, next) => {
  try {
    const retailer = await retailerService.getRetailerById(req.params.id);

    res.status(200).json({
      status: 'success',
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

const getMyRetailer = async (req, res, next) => {
  try {
    const retailer = await retailerService.getRetailerByUserId(req.user._id);

    res.status(200).json({
      status: 'success',
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

const createRetailer = async (req, res, next) => {
  try {
    const { error, value } = createRetailerSchema.validate(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const retailer = await retailerService.createRetailer(value, req.user._id);

    res.status(201).json({
      status: 'success',
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

const updateRetailer = async (req, res, next) => {
  try {
    const { error, value } = updateRetailerSchema.validate(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const retailer = await retailerService.updateRetailer(req.params.id, value);

    res.status(200).json({
      status: 'success',
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

const deleteRetailer = async (req, res, next) => {
  try {
    const result = await retailerService.deleteRetailer(req.params.id);

    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const toggleStatus = async (req, res, next) => {
  try {
    const retailer = await retailerService.toggleRetailerStatus(req.params.id);

    res.status(200).json({
      status: 'success',
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

// Public registration endpoint (no auth required)
const registerRetailer = async (req, res, next) => {
  try {
    const { error, value } = retailerRegistrationSchema.validate(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const retailer = await retailerService.registerRetailer(value);

    res.status(201).json({
      status: 'success',
      message: 'Registration successful. Your account is pending approval.',
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

// Approve or reject retailer (admin/maintainer only)
const approveRetailer = async (req, res, next) => {
  try {
    const { error, value } = approveRetailerSchema.validate(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const retailer = await retailerService.approveRetailer(
      req.params.id,
      value,
      req.user._id
    );

    res.status(200).json({
      status: 'success',
      message: `Retailer ${value.approvalStatus} successfully`,
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

// Regenerate API key for retailer
const regenerateApiKey = async (req, res, next) => {
  try {
    const retailer = await retailerService.regenerateApiKey(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'API key regenerated successfully',
      data: { retailer },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRetailers,
  getRetailerById,
  getMyRetailer,
  createRetailer,
  updateRetailer,
  deleteRetailer,
  toggleStatus,
  registerRetailer,
  approveRetailer,
  regenerateApiKey,
};
