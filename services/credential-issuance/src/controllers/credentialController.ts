import { Request, Response, NextFunction } from "express";
import credentialService from "../services/credentialService";
import { credentialValidationSchema } from "../validation/credentialValidation";

const issueCredential = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validatedData = await credentialValidationSchema.parseAsync(req);
    const workerId = process.env.WORKER_ID || `worker-${process.pid}`;

    const result = await credentialService.issueCredential(
      validatedData.body,
      workerId
    );

    if (result.isAlreadyExist) {
      return res.status(200).json({
        ...result
      });
    }

    return res.status(201).json({ ...result });
  } catch (error) {
    return next(error);
  }
};

export default issueCredential;
