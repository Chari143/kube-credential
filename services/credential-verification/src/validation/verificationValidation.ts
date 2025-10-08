import Joi from 'joi';

export const verificationRequestSchema = Joi.object({
  credentialId: Joi.string().required().messages({
    'string.empty': 'Credential ID is required',
    'any.required': 'Credential ID is required'
  }),
  holderEmail: Joi.string().email().optional().messages({
    'string.email': 'Please provide a valid email address'
  }),
  credentialType: Joi.string().optional()
});

export const validateVerificationRequest = (data: any) => {
  return verificationRequestSchema.validate(data, { abortEarly: false });
};