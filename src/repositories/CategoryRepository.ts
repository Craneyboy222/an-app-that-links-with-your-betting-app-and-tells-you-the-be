import { Pool } from 'pg';

class NotificationRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    public async createNotification(userId: number, message: string): Promise<void> {
        try {
            await this.pool.query(
                'INSERT INTO Notifications (user_id, message) VALUES ($1, $2)',
                [userId, message]
            );
        } catch (error) {
            console.error('Error creating notification:', error);
            throw new Error('Database insert error');
        }
    }
}

export default NotificationRepository;