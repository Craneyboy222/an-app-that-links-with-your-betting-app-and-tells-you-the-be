import { S3 } from 'aws-sdk';
import { Logger } from './logger';

const s3 = new S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer) => {
  try {
    await s3.upload({ Bucket: bucketName, Key: key, Body: body }).promise();
    Logger.info(`File uploaded to bucket: ${bucketName}, key: ${key}`);
  } catch (error) {
    Logger.error('Error uploading file:', error);
  }
};

export const downloadFile = async (bucketName: string, key: string) => {
  try {
    const data = await s3.getObject({ Bucket: bucketName, Key: key }).promise();
    Logger.info(`File downloaded from bucket: ${bucketName}, key: ${key}`);
    return data.Body;
  } catch (error) {
    Logger.error('Error downloading file:', error);
    return null;
  }
};