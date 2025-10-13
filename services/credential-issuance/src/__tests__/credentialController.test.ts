import { credentialValidationSchema } from '../validation/credentialValidation';

describe('Credential Validation', () => {
  it('should validate correct credential data', () => {
    const validData = {
      body: {
        holderName: 'John Doe',
        holderEmail: 'john@example.com',
        issuerName: 'University of Test',
        credentialType: 'BachelorDegree'
      }
    };

    const result = credentialValidationSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid email format', () => {
    const invalidData = {
      body: {
        holderName: 'John Doe',
        holderEmail: 'invalid-email',
        issuerName: 'University of Test',
        credentialType: 'BachelorDegree'
      }
    };

    const result = credentialValidationSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});