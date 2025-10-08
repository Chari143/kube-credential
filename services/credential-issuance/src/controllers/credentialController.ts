import { Request, Response } from 'express';
import { CredentialService } from '../services/credentialService';
import { validateCredentialRequest } from '../validation/credentialValidation';

export class CredentialController {
  private credentialService: CredentialService;

  constructor() {
    this.credentialService = new CredentialService();
  }

  issueCredential = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate request body
      const { error, value } = validateCredentialRequest(req.body);
      
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      // Issue credential
      const result = await this.credentialService.issueCredential(value);
      
      if (result.success) {
        res.status(201).json(result);
      } else {
        res.status(409).json(result); // Conflict - credential already exists
      }

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  getCredential = async (req: Request, res: Response): Promise<void> => {
    try {
      const { credentialId } = req.params;
      
      if (!credentialId) {
        res.status(400).json({
          success: false,
          message: 'Credential ID is required'
        });
        return;
      }

      const credential = await this.credentialService.getCredentialById(credentialId);
      
      if (!credential) {
        res.status(404).json({
          success: false,
          message: 'Credential not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        credential
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  getAllCredentials = async (req: Request, res: Response): Promise<void> => {
    try {
      const credentials = await this.credentialService.getAllCredentials();
      
      res.status(200).json({
        success: true,
        credentials,
        count: credentials.length
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  healthCheck = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json({
      success: true,
      message: 'Credential Issuance Service is running',
      timestamp: new Date().toISOString(),
      workerId: process.env.WORKER_ID || 'unknown'
    });
  };
}