import axios from 'axios';
import type { CredentialRequest, CredentialResponse, VerificationRequest, VerificationResponse } from '../types/credential';

const ISSUANCE_API_URL = import.meta.env.VITE_ISSUANCE_API_URL || 'http://localhost:3001';
const VERIFICATION_API_URL = import.meta.env.VITE_VERIFICATION_API_URL || 'http://localhost:3002';

// Create axios instances
const issuanceApiClient = axios.create({
  baseURL: ISSUANCE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const verificationApiClient = axios.create({
  baseURL: VERIFICATION_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Credential Issuance API
export const credentialApi = {
  // Issue a new credential
  issueCredential: async (data: CredentialRequest): Promise<CredentialResponse> => {
    try {
      const response = await issuanceApiClient.post('/api/credentials', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: 'Network error occurred while issuing credential',
      };
    }
  },

  // Get credential by ID
  getCredential: async (id: string): Promise<CredentialResponse> => {
    try {
      const response = await issuanceApiClient.get(`/api/credentials/${id}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: 'Network error occurred while fetching credential',
      };
    }
  },

  // Get all credentials
  getAllCredentials: async (): Promise<CredentialResponse> => {
    try {
      const response = await issuanceApiClient.get('/api/credentials');
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: 'Network error occurred while fetching credentials',
      };
    }
  },

  // Health check
  healthCheck: async (): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await issuanceApiClient.get('/health');
      return response.data;
    } catch (error: any) {
      throw {
        success: false,
        message: 'Issuance service is not available',
      };
    }
  },
};

// Credential Verification API
export const verificationApi = {
  // Verify a credential
  verifyCredential: async (data: VerificationRequest): Promise<VerificationResponse> => {
    try {
      const response = await verificationApiClient.post('/api/verify', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: 'Network error occurred while verifying credential',
      };
    }
  },

  // Get verification logs
  getVerificationLogs: async (): Promise<VerificationResponse> => {
    try {
      const response = await verificationApiClient.get('/api/verify/logs');
      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        throw error.response.data;
      }
      throw {
        success: false,
        message: 'Network error occurred while fetching verification logs',
      };
    }
  },

  // Health check
  healthCheck: async (): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await verificationApiClient.get('/health');
      return response.data;
    } catch (error: any) {
      throw {
        success: false,
        message: 'Verification service is not available',
      };
    }
  },
};