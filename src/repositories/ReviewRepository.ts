import { Pool } from 'pg';

class StatsRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    public async getStatsForUser(userId: number): Promise<any> {
        try {
            const result = await this.pool.query('SELECT * FROM Stats WHERE user_id = $1', [userId]);
            return result.rows;
        } catch (error) {
            console.error('Error fetching stats:', error);
            throw new Error('Database query error');
        }
    }
}

export default StatsRepository;