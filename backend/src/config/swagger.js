const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AssetPro EAM API',
      version: '1.0.0',
      description: `Enterprise Asset Management REST API.

**Test Credentials (password: Password123!)**
- admin@assetpro.com → Admin (full access)
- manager@assetpro.com → Manager (create WOs, manage assets)
- priya@assetpro.com → Technician (own WOs only)`,
    },
    servers: [
      {
        url: 'http://localhost:5000/api',
        description: 'Development',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },

  apis: [
    path.resolve(__dirname, '../routes/*.js').replace(/\\/g, '/'),
    path.resolve(__dirname, '../controllers/*.js').replace(/\\/g, '/'),
  ],

  failOnErrors: true,
};

const swaggerSpec = swaggerJsdoc(options);

// Debugging
console.log('Swagger API files:', options.apis);
console.log('Swagger paths:', Object.keys(swaggerSpec.paths || {}));

module.exports = swaggerSpec;

