export interface CredentialRequest {
  holderName: string;
  holderEmail: string;
  expiresAt?: Date;
}

export interface CredentialResponse {
  success: boolean;
  message: string;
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
  workerId?: string;
}

export interface CredentialData {
  credentialId: string;
  holderName: string;
  holderEmail: string;
  issuedAt: Date;
  expiresAt?: Date;
  status: string;
  workerId: string;
}