import { Request, Response, NextFunction } from 'express';
import { performance } from 'perf_hooks';

export const performanceMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const start = performance.now();

  res.on('finish', () => {
    const end = performance.now();
    const duration = end - start;
    console.log(`Request to ${req.path} took ${duration}ms`);
  });

  next();
};