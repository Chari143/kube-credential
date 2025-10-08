import { z } from 'zod';

export const credentialSchema = z.object({
  holderName: z.string().min(1, 'Holder name is required'),
  holderEmail: z.string().email('Invalid email address'),
  issuerName: z.string().min(1, 'Issuer name is required'),
  expiresAt: z.date().optional(),
});

export type CredentialRequest = z.infer<typeof credentialSchema>;

export interface CredentialResponse {
  success: boolean;
  message: string;
  data?: {
    credentialId: string;
    holderName: string;
    issuedAt: Date;
    status: string;
    expiresAt?: Date | null;
    workerId: string;
  };
}
