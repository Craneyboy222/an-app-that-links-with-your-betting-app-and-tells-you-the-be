import { Pool } from 'pg';
import { User } from '../models/User';

class UserRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    public async findById(userId: number): Promise<User | null> {
        try {
            const result = await this.pool.query('SELECT * FROM Users WHERE user_id = $1', [userId]);
            return result.rows[0] || null;
        } catch (error) {
            console.error('Error fetching user by ID:', error);
            throw new Error('Database query error');
        }
    }

    public async createUser(user: User): Promise<User> {
        try {
            const result = await this.pool.query(
                'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING *',
                [user.username, user.password_hash, user.email]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating user:', error);
            throw new Error('Database insert error');
        }
    }
}

export default UserRepository;