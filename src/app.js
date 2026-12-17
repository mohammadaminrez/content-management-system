import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import healthCheckRouter from './routes/healthcheck.routes.js';
import postRouter from './routes/post.routes.js';
import { logger } from './utils/logger.js';
import { openApiSpec } from './docs/openapi.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';

const app = express();

// Request logging
app.use(logger);

// Basic configuration
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));

// CORS configuration
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

// Routes
app.use('/api/v1/healthcheck', healthCheckRouter);
app.use('/api/v1/posts', postRouter);

// API docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

// Error handling (must come after all routes)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
