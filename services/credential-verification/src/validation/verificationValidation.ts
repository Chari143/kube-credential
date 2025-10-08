import { z } from 'zod';

export const verificationValidationSchema = z.object({
  body: z.object({
    credentialId: z.string().min(1, 'Credential ID is required'),
  }),
});
