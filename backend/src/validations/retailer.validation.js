const Joi = require('joi');

const createRetailerSchema = Joi.object({
  name: Joi.string().max(100).required(),
  userId: Joi.string().required(),
  status: Joi.string().valid('active', 'inactive').default('active'),
  businessDetails: Joi.object({
    businessName: Joi.string(),
    businessType: Joi.string(),
    registrationNumber: Joi.string(),
    address: Joi.object({
      street: Joi.string(),
      city: Joi.string(),
      state: Joi.string(),
      postalCode: Joi.string(),
      country: Joi.string(),
    }),
    contactPerson: Joi.object({
      name: Joi.string(),
      email: Joi.string().email(),
      phone: Joi.string(),
    }),
    taxId: Joi.string(),
  }),
  commissionRate: Joi.number().min(0).max(100),
});

const updateRetailerSchema = Joi.object({
  name: Joi.string().max(100),
  status: Joi.string().valid('active', 'inactive'),
  businessDetails: Joi.object({
    businessName: Joi.string(),
    businessType: Joi.string(),
    registrationNumber: Joi.string(),
    address: Joi.object({
      street: Joi.string(),
      city: Joi.string(),
      state: Joi.string(),
      postalCode: Joi.string(),
      country: Joi.string(),
    }),
    contactPerson: Joi.object({
      name: Joi.string(),
      email: Joi.string().email(),
      phone: Joi.string(),
    }),
    taxId: Joi.string(),
  }),
  commissionRate: Joi.number().min(0).max(100),
}).min(1);

module.exports = {
  createRetailerSchema,
  updateRetailerSchema,
};
