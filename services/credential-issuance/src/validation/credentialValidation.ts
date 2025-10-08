import { z } from 'zod';

export const credentialValidationSchema = z.object({
  body: z.object({
    holderName: z.string().min(1, 'Holder name is required'),
    holderEmail: z.string().email('Invalid email address'),
    issuerName: z.string().min(1, 'Issuer name is required'),
    expiresAt: z.string().optional(), // Accept date as string
  }),
});
