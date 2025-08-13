import { Queue, Worker } from 'bullmq';
import { Logger } from './logger';

const myQueue = new Queue('myQueue');

export const addToQueue = async (jobName: string, data: any) => {
  try {
    await myQueue.add(jobName, data);
    Logger.info(`Job added to queue: ${jobName}`);
  } catch (error) {
    Logger.error(`Error adding job to queue: ${jobName}`, error);
  }
};

export const processQueue = (jobName: string, processor: (job: any) => Promise<void>) => {
  const worker = new Worker(jobName, async job => {
    try {
      await processor(job);
      Logger.info(`Job processed: ${jobName}`);
    } catch (error) {
      Logger.error(`Error processing job: ${jobName}`, error);
    }
  });

  worker.on('failed', (job, error) => {
    Logger.error(`Job failed: ${job.name}`, error);
  });
};