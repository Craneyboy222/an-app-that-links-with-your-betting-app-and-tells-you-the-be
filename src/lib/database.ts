import { Pool } from 'pg';
import ConnectionPoolService from '../services/ConnectionPoolService';

const connectionPoolService = new ConnectionPoolService();
const pool: Pool = connectionPoolService.getPool();

export { pool as dbPool };