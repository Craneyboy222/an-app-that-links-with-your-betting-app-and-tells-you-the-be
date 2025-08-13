import Redis from 'ioredis';

const redisClient = new Redis();

export const cacheData = async (key: string, value: any, duration: number) => {
  await redisClient.set(key, JSON.stringify(value), 'EX', duration);
};

export const getCachedData = async (key: string) => {
  const data = await redisClient.get(key);
  return data ? JSON.parse(data) : null;
};

export default redisClient;