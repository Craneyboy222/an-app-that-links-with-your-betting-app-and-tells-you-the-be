import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';
import { xssProtection } from 'xss-clean';

export const securityMiddleware = [
  helmet(),
  xssProtection(),
  (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    next();
  }
];