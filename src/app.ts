import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';

import { authRouter } from './modules/user/routes/auth.routes';
import { swaggerSpec } from './config/swagger';
import jobRouter from './modules/jobs/routes/job.routes';
import applicantRouter from './modules/applicants/routes/applicant.routes';
import applicationRouter from './modules/applications/routes/application.routes';
import messageRouter from './modules/messaging/routes/message.routes';
import interviewRouter from './modules/messaging/routes/interview.routes';
import socketRouter from './modules/messaging/routes/socket.routes';
import analyticsRouter from './modules/analytics/routes/analytics.routes';
import talentPoolRouter from './modules/talent-pool/routes/talent-pool.routes';
import tagRouter from './modules/talent-pool/routes/tag.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_req, res) => {
  res.json({ status: 'health check passed ✅' });
});

// Swagger Documentation (📌📌move to its folder)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Recruitment System API Documentation',
}));

// API Routes (📌📌move to its folder alongside the global error handler below)
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/jobs', jobRouter);
app.use('/api/v1/applicants', applicantRouter);
app.use('/api/v1/applications', applicationRouter);
app.use('/api/v1/messages', messageRouter);
app.use('/api/v1/interviews', interviewRouter);
app.use('/api/v1/socket', socketRouter);
app.use('/api/v1/analytics', analyticsRouter);
app.use('/api/v1/talent-pool', talentPoolRouter);
app.use('/api/v1/tags', tagRouter);

// Global error handler (last)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({ message });
});

export default app;



