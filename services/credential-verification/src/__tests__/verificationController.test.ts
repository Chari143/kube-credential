import { verificationValidationSchema } from '../validation/verificationValidation';

describe('Verification Validation', () => {
  it('should validate correct verification data', () => {
    const validData = {
      body: {
        holderEmail: 'john@example.com',
        credentialType: 'BachelorDegree'
      }
    };

    const result = verificationValidationSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid email format', () => {
    const invalidData = {
      body: {
        holderEmail: 'invalid-email',
        credentialType: 'BachelorDegree'
      }
    };

    const result = verificationValidationSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});