import { exec } from 'child_process';
import { logger } from './logger';

export const backupDatabase = (backupPath: string) => {
  return new Promise((resolve, reject) => {
    const command = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f ${backupPath}`;
    exec(command, (err, stdout, stderr) => {
      if (err) {
        logger.error('Backup error', { err });
        return reject(err);
      }
      logger.info('Backup completed', { stdout });
      resolve(stdout);
    });
  });
};