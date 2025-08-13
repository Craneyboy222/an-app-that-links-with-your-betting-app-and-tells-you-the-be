import { Server } from 'socket.io';
import { logger } from '../utils/logger';

const io = new Server();

export const sendNotification = (userId: number, message: string) => {
  try {
    io.to(`user_${userId}`).emit('notification', message);
    logger.info(`Notification sent to user ${userId}`);
  } catch (error) {
    logger.error(`Failed to send notification: ${error.message}`);
    throw new Error('Notification sending failed');
  }
};