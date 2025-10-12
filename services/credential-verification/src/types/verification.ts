import { z } from 'zod';

export const verificationSchema = z.object({
  credentialId: z.string().optional(),
  holderName: z.string().optional(),
  holderEmail: z.string().email().optional(),
  issuerName: z.string().optional(),
  credentialType: z.string().optional(),
  expiresAt: z.string().optional(),
});

export type VerificationRequest = z.infer<typeof verificationSchema>;

export interface VerificationResponse {
  success: boolean;
  message: string;
  data?: {
    isValid: boolean;
    credentialId?: string;
    holderName?: string;
    issuerName?: string;
    credentialType?: string;
    issuedAt?: string;
    expiresAt?: string;
    status?: string;
    verifiedBy?: string;
    verifiedAt?: string;
    issuedBy?: string;
  };
}
