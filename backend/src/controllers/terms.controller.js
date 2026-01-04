const termsService = require('../services/terms.service');
const AppError = require('../utils/AppError');
const {
  createTermsSchema,
  updateTermsSchema,
} = require('../validations/terms.validation');

const getAllTerms = async (req, res, next) => {
  try {
    const { isActive, page, limit } = req.query;
    const result = await termsService.getAllTerms({ isActive, page, limit });

    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getTermsById = async (req, res, next) => {
  try {
    const terms = await termsService.getTermsById(req.params.id);

    res.status(200).json({
      status: 'success',
      data: { terms },
    });
  } catch (error) {
    next(error);
  }
};

const getActiveTerms = async (req, res, next) => {
  try {
    const terms = await termsService.getActiveTerms();

    res.status(200).json({
      status: 'success',
      data: { terms },
    });
  } catch (error) {
    next(error);
  }
};

const createTerms = async (req, res, next) => {
  try {
    const { error, value } = createTermsSchema.validate(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const terms = await termsService.createTerms(value, req.user._id);

    res.status(201).json({
      status: 'success',
      data: { terms },
    });
  } catch (error) {
    next(error);
  }
};

const updateTerms = async (req, res, next) => {
  try {
    const { error, value } = updateTermsSchema.validate(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }

    const terms = await termsService.updateTerms(req.params.id, value);

    res.status(200).json({
      status: 'success',
      data: { terms },
    });
  } catch (error) {
    next(error);
  }
};

const deleteTerms = async (req, res, next) => {
  try {
    const result = await termsService.deleteTerms(req.params.id);

    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTerms,
  getTermsById,
  getActiveTerms,
  createTerms,
  updateTerms,
  deleteTerms,
};
