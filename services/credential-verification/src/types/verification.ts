export interface VerificationRequest {
  credentialId: string;
  holderEmail?: string;
}

export interface VerificationResponse {
  success: boolean;
  message: string;
  isValid: boolean;
  credential?: {
    id: string;
    credentialId: string;
    holderName: string;
    holderEmail: string;
    issuedAt: Date;
    expiresAt?: Date;
    status: string;
    workerId: string;
  };
  verifiedBy?: string;
  verifiedAt?: Date;
  reason?: string;
}

export interface VerificationLog {
  credentialId: string;
  verifiedAt: Date;
  verifiedBy: string;
  isValid: boolean;
  reason?: string;
}