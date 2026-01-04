const Joi = require('joi');

const createUserSchema = Joi.object({
  username: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('admin', 'retailer', 'maintainer').required(),
});

const updateUserSchema = Joi.object({
  username: Joi.string().min(3).max(50),
  email: Joi.string().email(),
  role: Joi.string().valid('admin', 'retailer', 'maintainer'),
  isActive: Joi.boolean(),
}).min(1);

const resetPasswordSchema = Joi.object({
  newPassword: Joi.string().min(8).required(),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  resetPasswordSchema,
};
