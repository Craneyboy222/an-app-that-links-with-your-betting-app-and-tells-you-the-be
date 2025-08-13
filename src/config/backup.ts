/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  backupTime: '02:00', // 24-hour format
  backupRetentionPeriod: 30, // Number of days to retain backups
  storageLocation: '/var/backups/app', // Local or cloud storage location
  encryption: true, // Enable encryption for backups
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY, // Encryption key from environment variable
  notificationEmail: 'admin@enterpriseapp.com' // Email for backup success/failure notifications
};
