import 'dotenv/config';
import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import mainRouter from './routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'cankaya-yemekhane-api' });
});

// Main API Router
app.use('/api', mainRouter);

// Global Error Handler
app.use(errorHandler);

// Swagger Documentation
import { setupSwagger } from './utils/swagger';
setupSwagger(app);

app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
