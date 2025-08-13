import { Pool } from 'pg';

class AuditLogRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    public async logAction(userId: number, action: string, details: string): Promise<void> {
        try {
            await this.pool.query(
                'INSERT INTO AuditLogs (user_id, action, details) VALUES ($1, $2, $3)',
                [userId, action, details]
            );
        } catch (error) {
            console.error('Error logging action:', error);
            throw new Error('Database insert error');
        }
    }
}

export default AuditLogRepository;