import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../../shared/types';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response<ApiError>,
  next: NextFunction
) => {
  console.error('Error:', error);

  // Prisma errors
  if (error.code === 'P2002') {
    return res.status(409).json({
      success: false,
      message: 'A record with this data already exists',
      errors: ['Duplicate entry'],
    });
  }

  if (error.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Record not found',
      errors: ['The requested record does not exist'],
    });
  }

  // Validation errors
  if (error.isJoi) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.details.map((detail: any) => detail.message),
    });
  }

  // Default error
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    errors: [message],
    statusCode,
  });
};