import Redis from 'ioredis';

class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  async get(key: string): Promise<string | null> {
    return this.redisClient.get(key);
  }

  async set(key: string, value: string, ttl?: number): Promise<void> {
    if (ttl) {
      await this.redisClient.set(key, value, 'EX', ttl);
    } else {
      await this.redisClient.set(key, value);
    }
  }

  async del(key: string): Promise<void> {
    await this.redisClient.del(key);
  }
}

export const cacheService = new CacheService();