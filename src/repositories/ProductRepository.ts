import { Pool } from 'pg';
import { Bet } from '../models/Bet';

class BetRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    public async findById(betId: number): Promise<Bet | null> {
        try {
            const result = await this.pool.query('SELECT * FROM Bets WHERE bet_id = $1', [betId]);
            return result.rows[0] || null;
        } catch (error) {
            console.error('Error fetching bet by ID:', error);
            throw new Error('Database query error');
        }
    }

    public async createBet(bet: Bet): Promise<Bet> {
        try {
            const result = await this.pool.query(
                'INSERT INTO Bets (user_id, bet_details, status) VALUES ($1, $2, $3) RETURNING *',
                [bet.user_id, bet.bet_details, bet.status]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating bet:', error);
            throw new Error('Database insert error');
        }
    }
}

export default BetRepository;