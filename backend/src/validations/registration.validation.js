const Joi = require('joi');

const retailerRegistrationSchema = Joi.object({
  // User account details
  username: Joi.string().trim().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  
  // Retailer details
  name: Joi.string().trim().max(100).required(),
  businessDetails: Joi.object({
    businessName: Joi.string().trim().required(),
    businessType: Joi.string().trim().required(),
    registrationNumber: Joi.string().trim().allow(''),
    address: Joi.object({
      street: Joi.string().allow(''),
      city: Joi.string().required(),
      state: Joi.string().allow(''),
      postalCode: Joi.string().allow(''),
      country: Joi.string().required(),
    }),
    contactPerson: Joi.object({
      name: Joi.string().required(),
      email: Joi.string().email().required(),
      phone: Joi.string().required(),
    }),
    taxId: Joi.string().allow(''),
  }).required(),
});

const approveRetailerSchema = Joi.object({
  approvalStatus: Joi.string().valid('approved', 'rejected').required(),
  rejectionReason: Joi.string().when('approvalStatus', {
    is: 'rejected',
    then: Joi.required(),
    otherwise: Joi.allow(''),
  }),
});

module.exports = {
  retailerRegistrationSchema,
  approveRetailerSchema,
};
