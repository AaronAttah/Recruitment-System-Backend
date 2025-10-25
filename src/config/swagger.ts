import swaggerJsdoc from 'swagger-jsdoc';
import { appConfig } from './index';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Recruitment System API',
      version: '1.0.1',
      description: 'Recruitment system with jobs, applications, resume parsing, skills match, analytics, talent pool, chat, interview scheduling, and more.',
      contact: {
        name: 'API Support',
        email: 'aoahorizon@gmail.com',
      },
    },
    servers: [
      {
        url: `http://localhost:${appConfig.port}`,
        description: 'Development server',
      },
      {
        url: 'https://add-production-api-here.com',
        description: 'Production server',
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
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'User unique identifier',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
            },
            firstName: {
              type: 'string',
              description: 'User first name',
            },
            lastName: {
              type: 'string',
              description: 'User last name',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'User creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'User last update timestamp',
            },
          },
        },
        SignupRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
              example: 'user@example.com',
            },
            password: {
              type: 'string',
              minLength: 6,
              description: 'User password (minimum 6 characters)',
              example: 'password123',
            },
            firstName: {
              type: 'string',
              description: 'User first name (optional)',
              example: 'John',
            },
            lastName: {
              type: 'string',
              description: 'User last name (optional)',
              example: 'Doe',
            },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
              example: 'user@example.com',
            },
            password: {
              type: 'string',
              description: 'User password',
              example: 'password123',
            },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            user: {
              $ref: '#/components/schemas/User',
            },
            token: {
              type: 'string',
              description: 'JWT access token',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message',
              example: 'Validation error',
            },
            errors: {
              type: 'object',
              description: 'Detailed validation errors',
            },
          },
        },
      },
    },
  },
  apis: ['./src/modules/*/routes/*.ts', './src/modules/*/controller/*.ts'], // Path to the API docs
};

export const swaggerSpec = swaggerJsdoc(options);
