import { Request, Response, NextFunction } from 'express';
import credentialService from '../services/credentialService';
import { credentialValidationSchema } from '../validation/credentialValidation';

const issueCredential = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = await credentialValidationSchema.parseAsync(req);
    const workerId = `worker-${process.pid}`;

    const newCredential = await credentialService.issueCredential(validatedData.body, workerId);

    res.status(201).json({
      success: true,
      message: 'Credential issued successfully',
      data: {
        credentialId: newCredential.id,
        holderName: newCredential.holderName,
        issuedAt: newCredential.issuedAt,
        status: newCredential.status,
        expiresAt: newCredential.expiresAt,
        workerId: newCredential.workerId,
      },
    });
  } catch (error) {
    next(error);
  }
};

export default { issueCredential };
