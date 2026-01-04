const Joi = require('joi');

const createPaymentSchema = Joi.object({
  retailerId: Joi.string().required(),
  amount: Joi.number().min(0.01).required(),
  currency: Joi.string().length(3).uppercase().default('USD'),
  cardHolderName: Joi.string().required(),
  cardLast4Digits: Joi.string().length(4).pattern(/^\d{4}$/).required(),
  expiryDate: Joi.string().pattern(/^(0[1-9]|1[0-2])\/\d{2}$/).required(),
  paymentMethod: Joi.string().valid('credit_card', 'debit_card', 'wallet').default('credit_card'),
  customerEmail: Joi.string().email(),
  description: Joi.string().max(500),
});

const updatePaymentSchema = Joi.object({
  status: Joi.string().valid('success', 'failed', 'pending', 'refunded'),
  failureReason: Joi.string(),
}).min(1);

module.exports = {
  createPaymentSchema,
  updatePaymentSchema,
};
