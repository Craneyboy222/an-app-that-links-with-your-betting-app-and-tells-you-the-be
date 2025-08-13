import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache();

export const setCache = (key: string, value: any, ttl: number) => {
  try {
    cache.set(key, value, ttl);
    Logger.info(`Cache set for key: ${key}`);
  } catch (error) {
    Logger.error(`Error setting cache for key: ${key}`, error);
  }
};

export const getCache = (key: string) => {
  try {
    const value = cache.get(key);
    Logger.info(`Cache retrieved for key: ${key}`);
    return value;
  } catch (error) {
    Logger.error(`Error retrieving cache for key: ${key}`, error);
    return null;
  }
};

export const delCache = (key: string) => {
  try {
    cache.del(key);
    Logger.info(`Cache deleted for key: ${key}`);
  } catch (error) {
    Logger.error(`Error deleting cache for key: ${key}`, error);
  }
};