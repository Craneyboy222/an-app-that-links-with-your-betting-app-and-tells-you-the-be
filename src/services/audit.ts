import { AuditLog } from '../models/AuditLog';

export const logSecurityEvent = async (userId: number, event: string, details: string) => {
  await AuditLog.create({ userId, event, details });
};