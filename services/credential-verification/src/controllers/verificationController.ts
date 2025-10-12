import { Request, Response, NextFunction } from 'express';
import verificationService from '../services/verificationService';
import { verificationValidationSchema } from '../validation/verificationValidation';

const verifyCredential = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = await verificationValidationSchema.parseAsync(req);
    const workerId = process.env.WORKER_ID || `worker-${process.pid}`;

    const result = await verificationService.verifyCredential(validatedData.body, workerId);

    res.status(200).json({
      success: result.isValid,
      message: result.isValid 
        ? `Credential verified successfully. Issued by ${result.credential?.workerId} on ${result.credential?.issuedAt?.toISOString()}`
        : result.reason,
      data: result.isValid ? {
        credentialId: result.credential?.credentialId,
        holderEmail: result.credential?.holderEmail,
        credentialType: result.credential?.credentialType,
        issuedAt: result.credential?.issuedAt,
        expiresAt: result.credential?.expiresAt,
        workerId: result.credential?.workerId,
        verifiedAt: result.verifiedAt
      } : undefined
    });
  } catch (error) {
    next(error);
  }
};

export default verifyCredential;