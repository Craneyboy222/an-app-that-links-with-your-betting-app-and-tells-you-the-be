import AWS from 'aws-sdk';
import { Request, Response, NextFunction } from 'express';

AWS.config.update({ region: 'us-east-1' });
const s3 = new AWS.S3();

class FileService {
  async uploadFile(req: Request, res: Response, next: NextFunction) {
    try {
      const { file } = req;
      if (!file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const uploadParams = {
        Bucket: process.env.S3_BUCKET_NAME!,
        Key: file.originalname,
        Body: file.buffer,
      };

      s3.upload(uploadParams, (err: Error, data: AWS.S3.ManagedUpload.SendData) => {
        if (err) {
          console.error('Error uploading file:', err);
          return next(err);
        }
        res.json({ message: 'File uploaded successfully', data });
      });
    } catch (error) {
      console.error('Error in file upload:', error);
      next(error);
    }
  }
}

export const fileService = new FileService();