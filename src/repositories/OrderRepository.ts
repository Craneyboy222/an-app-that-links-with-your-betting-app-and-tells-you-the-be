import { Pool } from 'pg';
import { Recommendation } from '../models/Recommendation';

class RecommendationRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    public async findByBetId(betId: number): Promise<Recommendation | null> {
        try {
            const result = await this.pool.query('SELECT * FROM Recommendations WHERE bet_id = $1', [betId]);
            return result.rows[0] || null;
        } catch (error) {
            console.error('Error fetching recommendation by bet ID:', error);
            throw new Error('Database query error');
        }
    }

    public async createRecommendation(recommendation: Recommendation): Promise<Recommendation> {
        try {
            const result = await this.pool.query(
                'INSERT INTO Recommendations (bet_id, recommended_action, confidence_score) VALUES ($1, $2, $3) RETURNING *',
                [recommendation.bet_id, recommendation.recommended_action, recommendation.confidence_score]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating recommendation:', error);
            throw new Error('Database insert error');
        }
    }
}

export default RecommendationRepository;