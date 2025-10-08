import { z } from 'zod';

export const verificationSchema = z.object({
  credentialId: z.string().min(1, 'Credential ID is required'),
});

export type VerificationRequest = z.infer<typeof verificationSchema>;

export interface VerificationResponse {
  success: boolean;
  message: string;
  data?: {
    verified: boolean;
    workerId?: string;
    timestamp?: Date;
  };
}
