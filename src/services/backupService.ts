import { exec } from 'child_process';
import { logger } from '../lib/logger';

class BackupService {
  private dbName: string;

  constructor(dbName: string) {
    this.dbName = dbName;
  }

  backup() {
    exec(`pg_dump ${this.dbName} > backup.sql`, (error, stdout, stderr) => {
      if (error) {
        logger.error('Error backing up database:', error);
        throw new Error('Failed to backup database');
      }
      logger.info('Database backup created successfully');
    });
  }
}

export default BackupService;