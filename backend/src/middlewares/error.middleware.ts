import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validasyon hatası',
      errors: err.issues.map(e => ({ field: e.path.join('.'), message: e.message }))
    });
  }

  console.error('[Hata yakalandı]:', err);

  return res.status(500).json({
    success: false,
    message: 'Sunucu tarafında beklenmeyen bir hata oluştu',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};
