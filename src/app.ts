import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import { errorHandler } from './middlewares/errorHandler';
import audioRoutes from './routes/audioRoutes';
import healthRoutes from './routes/healthRoutes';

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Main Documentation Route (Public)
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'Free Audio API Docs',
  })
);

// Health check routes (Publicly accessible)
app.use('/', healthRoutes);

app.use('/api/v1', audioRoutes);

// Centralized error handling
app.use(errorHandler);

export default app;
