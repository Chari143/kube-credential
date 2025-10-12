import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

interface CustomError extends Error {
  statusCode?: number;
}

const errorHandler = (
  err: CustomError | ZodError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof ZodError) {
    statusCode = 400;
    message = 'Validation Error';
    return res.status(statusCode).json({
      success: false,
      message,
      errors: err.errors.map(error => ({
        field: error.path.join('.'),
        message: error.message,
      })),
    });
  }

  if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message;
  }

  console.error('Error:', err);

  return res.status(statusCode).json({
    success: false,
    message
  });
};

export default errorHandler;