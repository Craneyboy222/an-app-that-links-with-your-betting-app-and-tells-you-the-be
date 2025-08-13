import { Pool } from 'pg';

class BaseRepository {
    protected pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    protected async query(query: string, params: any[]): Promise<any> {
        try {
            return await this.pool.query(query, params);
        } catch (error) {
            console.error('Database query error:', error);
            throw new Error('Database query error');
        }
    }
}

export default BaseRepository;