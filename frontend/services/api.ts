import axios from 'axios';
import type { CredentialRequest, CredentialResponse, VerificationRequest, VerificationResponse } from '../types/credential';
const ISSUANCE_API_URL = process.env.ISSUANCE_API_URL || 'http://localhost:3001/api/credential/issue';
const VERIFICATION_API_URL = process.env.VERIFICATION_API_URL || 'http://localhost:3012/api/credential/verify';

export const issueCredential = async (data: CredentialRequest): Promise<CredentialResponse> => {
    try {
      const response = await axios.post(ISSUANCE_API_URL, data);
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

//Verify API
export const verifyCredential = async (data: VerificationRequest): Promise<VerificationResponse> => {
    try {
      const response = await axios.post(VERIFICATION_API_URL, data);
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