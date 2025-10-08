import { Request, Response } from 'express';
import { VerificationService } from '../services/verificationService';
import { validateVerificationRequest } from '../validation/verificationValidation';

export class VerificationController {
  private verificationService: VerificationService;

  constructor() {
    this.verificationService = new VerificationService();
  }

  verifyCredential = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate request body
      const { error, value } = validateVerificationRequest(req.body);
      
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.details.map((detail: any) => detail.message)
        });
        return;
      }

      // Verify credential
      const result = await this.verificationService.verifyCredential(value);
      
      res.status(200).json(result);

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  getVerificationLogs = async (req: Request, res: Response): Promise<void> => {
    try {
      const { credentialId } = req.query;
      
      const logs = await this.verificationService.getVerificationLogs(
        credentialId as string
      );
      
      res.status(200).json({
        success: true,
        logs,
        count: logs.length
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
      message: 'Credential Verification Service is running',
      timestamp: new Date().toISOString(),
      workerId: process.env.WORKER_ID || 'unknown'
    });
  };
}