/* Security configuration */
import helmet from 'helmet';
import cors from 'cors';

export const helmetConfig = helmet();

export const corsOptions = {
  origin: ['https://yourdomain.com', 'https://anotherdomain.com'],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  preflightContinue: false,
  optionsSuccessStatus: 204
};