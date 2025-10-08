export interface CredentialRequest {
  holderName: string;
  holderEmail: string;
  issuerName: string;
  credentialType: string;
  expiresAt?: Date;
  metadata?: Record<string, any>;
}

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
    metadata?: Record<string, any>;
  };
}

export interface VerificationRequest {
  credentialId: string;
  holderEmail?: string;
  credentialType?: string;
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