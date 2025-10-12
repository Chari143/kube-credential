import axios from 'axios';
import type { CredentialRequest, CredentialResponse, VerificationRequest, VerificationResponse } from '../types/credential';

const ISSUANCE_API_URL = process.env.ISSUANCE_URL || 'http://localhost:3001';
const VERIFICATION_API_URL = process.env.VERIFICATION_URL || 'http://localhost:3004';

export const issueCredential = async (data: CredentialRequest): Promise<CredentialResponse> => {
    try {
      const response = await axios.post(`${ISSUANCE_API_URL}/api/credential/issue`, data);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: 'Network error occurred while issuing credential',
      };
    }
  }

// Credential Verification API
export const verifyCredential = async (data: VerificationRequest): Promise<VerificationResponse> => {
    try {
      const response = await axios.post(`${VERIFICATION_API_URL}/api/credential/verify`, data);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        return error.response.data;
      }
      return {
        success: false,
        message: 'Network error occurred while verifying credential',
      };
    }
  }