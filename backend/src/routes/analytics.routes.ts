import { Router } from 'express';
import * as analyticsController from '../controllers/analytics.controller';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware';

const router = Router();

router.get('/usage', authenticate, requireAdmin, analyticsController.getStats);

export default router;
