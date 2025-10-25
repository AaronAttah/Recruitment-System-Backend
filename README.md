## Recruitment System – Feature-based Express + TypeScript + Sequelize (PostgreSQL)

A modern recruitment system where recruiters can post jobs, view and rank applicants (with parsed resume data and match scoring), manage talent pools, in-app messaging, interview scheduling, analytics dashboard, and more.

### Run locally
1. Copy env: `cp .env.example .env` (on Windows: duplicate file manually)
2. Update `.env` with your PostgreSQL credentials
3. Install deps: `npm install`
4. Start in dev: `npm run dev`

Build and run:
```bash
npm run build && npm start
```

For Deployment (e.g. on render):
```bash
npm run deploy
```

### Features
- Recruiters can:
  - Post/manage jobs
  - View applicants (with parsed resumes and match scores)
  - Tag/shortlist candidates to a talent pool
  - Message applicants & schedule interviews
  - Add custom screening questions
  - View analytics dashboard
- Applicants can:
  - Search/apply for jobs
  - Upload resume (auto parsed)
  - Get status updates and respond to interview invites
  - Message recruiters
- JWT authentication and secure file uploads

### API Documentation
- **Swagger UI**: http://localhost:3001/api-docs
- **Health Check**: http://localhost:3001/

### Endpoints (Core)
- Recruiter: POST `/api/v1/jobs` (create), GET `/api/v1/jobs`, GET `/api/v1/jobs/applicants/:jobId`, POST `/api/v1/jobs/:jobId/message`, etc.
- Applicant: POST `/api/v1/apply` { jobId, resume, answers… }, GET `/api/v1/jobs`, etc.
- Auth: POST `/api/v1/auth/signup` { email, password, firstName?, lastName? }, POST `/api/v1/auth/login` { email, password }

### Structure
```
src/
  config/
  middleware/
  modules/
    user/
    jobs/
    applicants/
    applications/
    messaging/
    analytics/
    talent-pool/
  utils/
  app.ts
  index.ts
```



