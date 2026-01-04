const Joi = require('joi');

const createTermsSchema = Joi.object({
  title: Joi.string().max(200).required(),
  description: Joi.string().required(),
  version: Joi.string().required(),
  isActive: Joi.boolean().default(false),
  effectiveDate: Joi.date(),
});

const updateTermsSchema = Joi.object({
  title: Joi.string().max(200),
  description: Joi.string(),
  isActive: Joi.boolean(),
  effectiveDate: Joi.date(),
}).min(1);

module.exports = {
  createTermsSchema,
  updateTermsSchema,
};
