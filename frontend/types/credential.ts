import * as z from 'zod'
export interface CredentialRequest {
  holderName: string;
  holderEmail: string;
  issuerName: string;
  credentialType: CredentialType;
  expiresAt?: string;
}
export type CredentialType = ''| "BachelorDegree" | "MasterDegree" | "PhD" | "SecondaryDegree"  | "Diploma"
export const credentialSchema = z.object({
  holderName: z.string().min(1, { message: 'Holder name is required'}),
  holderEmail: z.string().email({message:"Invalid email address"}),
  issuerName: z.string().min(1, { message: "Issuer name is required"}),
  credentialType: z.enum([
    "BachelorDegree",
    "MasterDegree",
    "PhD",
    "SecondaryDegree",
    "Diploma"
  ]),
  expiresAt: z.date().optional()
})

export interface CredentialResponse {
  success: boolean;
  message: string;
  isAlreadyExist?:boolean;
  data?: {
    holderEmail: string;
    credentialType: CredentialType;
  };
}

export interface VerificationRequest {
  holderEmail: string;
  credentialType: CredentialType;
}

export interface VerificationResponse {
  success: boolean;
  message: string;
  data?: {
    credentialId:string;
    holderEmail: string;
    credentialType: CredentialType;
    issuedAt: string;
    expiresAt?: string;
    workerId: string;
    verifiedAt: string;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: string[];
}
