import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Betting App API',
    version: '1.0.0',
    description: 'API documentation for the Betting App',
  },
  servers: [
    {
      url: 'http://localhost:5000/api/v1',
      description: 'Local server'
    }
  ],
};

const options = {
  swaggerDefinition,
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;