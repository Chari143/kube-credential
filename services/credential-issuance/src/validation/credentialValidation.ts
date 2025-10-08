import Joi from 'joi';

export const credentialRequestSchema = Joi.object({
  holderName: Joi.string().min(2).max(100).required().messages({
    'string.empty': 'Holder name is required',
    'string.min': 'Holder name must be at least 2 characters long',
    'string.max': 'Holder name must not exceed 100 characters'
  }),
  holderEmail: Joi.string().email().required().messages({
    'string.empty': 'Holder email is required',
    'string.email': 'Please provide a valid email address'
  }),
  expiresAt: Joi.date().greater('now').optional().messages({
    'date.greater': 'Expiration date must be in the future'
  }),
});

export const validateCredentialRequest = (data: any) => {
  return credentialRequestSchema.validate(data, { abortEarly: false });
};