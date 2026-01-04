const Terms = require('../models/Terms');
const AppError = require('../utils/AppError');

const getAllTerms = async (filters = {}) => {
  const { isActive, page = 1, limit = 10 } = filters;
  
  const query = {};
  if (isActive !== undefined) query.isActive = isActive === 'true';

  const skip = (page - 1) * limit;
  
  const terms = await Terms.find(query)
    .populate('createdBy', 'username email')
    .limit(parseInt(limit))
    .skip(skip)
    .sort('-createdAt');

  const total = await Terms.countDocuments(query);

  return {
    terms,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const getTermsById = async (termsId) => {
  const terms = await Terms.findById(termsId).populate('createdBy', 'username email');
  
  if (!terms) {
    throw new AppError('Terms and Conditions not found', 404);
  }

  return terms;
};

const getActiveTerms = async () => {
  const terms = await Terms.findOne({ isActive: true }).populate('createdBy', 'username email');
  
  if (!terms) {
    throw new AppError('No active Terms and Conditions found', 404);
  }

  return terms;
};

const createTerms = async (termsData, createdBy) => {
  const { title, description, version, isActive, effectiveDate } = termsData;

  // Check if version already exists
  const existingTerms = await Terms.findOne({ version });
  if (existingTerms) {
    throw new AppError('Terms with this version already exists', 400);
  }

  const terms = await Terms.create({
    title,
    description,
    version,
    isActive,
    effectiveDate,
    createdBy,
  });

  await terms.populate('createdBy', 'username email');

  return terms;
};

const updateTerms = async (termsId, updateData) => {
  const terms = await Terms.findById(termsId);

  if (!terms) {
    throw new AppError('Terms and Conditions not found', 404);
  }

  // If updating version, check uniqueness
  if (updateData.version && updateData.version !== terms.version) {
    const existingTerms = await Terms.findOne({ version: updateData.version });
    if (existingTerms) {
      throw new AppError('Terms with this version already exists', 400);
    }
  }

  Object.assign(terms, updateData);
  await terms.save();

  await terms.populate('createdBy', 'username email');

  return terms;
};

const deleteTerms = async (termsId) => {
  const terms = await Terms.findById(termsId);

  if (!terms) {
    throw new AppError('Terms and Conditions not found', 404);
  }

  await terms.deleteOne();

  return { message: 'Terms and Conditions deleted successfully' };
};

module.exports = {
  getAllTerms,
  getTermsById,
  getActiveTerms,
  createTerms,
  updateTerms,
  deleteTerms,
};
