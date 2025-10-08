import * as z from 'zod'
export interface CredentialRequest {
  holderName: string;
  holderEmail: string;
  issuerName: string;
  credentialType: string;
  expiresAt?: Date;
}

export const credentialSchema = z.object({
  holderName: z.string().min(1, { message: 'Holder name is required'}),
  holderEmail: z.string().email({message:"Invalid email address"}),
  issuerName: z.string().min(1, { message: "Issuer name is required"}),
  credentialType: z.string().min(1, { message: "Credential type is required"}),
  expiresAt: z.string().date({message:"Invalid date format"}).optional()
})

export interface CredentialResponse {
  success: boolean;
  message: string;
  data?: {
    id: string;
    credentialId: string;
    holderName: string;
    holderEmail: string;
    issuerName: string;
    credentialType: string;
    issuedAt: Date;
    expiresAt?: Date;
    status: string;
    workerId: string;
  };
}

export interface VerificationRequest {
  credentialId: string;
  holderName: string;
  holderEmail: string;
  issuerName: string;
  credentialType: string;
  expiresAt?: Date;
}

export interface VerificationResponse {
  success: boolean;
  message: string;
  data?: {
    isValid: boolean;
    credential?: {
      id: string;
      credentialId: string;
      holderName: string;
      holderEmail: string;
      issuerName: string;
      credentialType: string;
      issuedAt: Date;
      expiresAt?: Date;
      status: string;
    };
    verificationLog?: {
      id: string;
      credentialId: string;
      verifiedAt: Date;
      verifiedBy: string;
      isValid: boolean;
      reason?: string;
    };
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: string[];
}