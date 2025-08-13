import { Queue, Worker } from 'bullmq';

const connection = { host: 'localhost', port: 6379 };

class QueueService {
  private jobQueue: Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue', { connection });
    // Worker to process jobs
    new Worker('jobQueue', async (job) => this.processJob(job), { connection });
  }

  async addJob(data: any) {
    await this.jobQueue.add('job', data);
  }

  async processJob(job: any) {
    console.log('Processing job:', job.data);
    // Add business logic here
  }
}

export const queueService = new QueueService();