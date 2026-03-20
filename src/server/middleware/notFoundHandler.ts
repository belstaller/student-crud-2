import { Request, Response } from 'express';
import { ApiError } from '../../shared/types';

export const notFoundHandler = (req: Request, res: Response<ApiError>) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    errors: ['The requested endpoint does not exist'],
  });
};