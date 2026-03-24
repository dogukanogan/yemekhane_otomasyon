import { Router } from 'express';
import * as occupancyController from '../controllers/occupancy.controller';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', authenticate, occupancyController.getCurrentOccupancy);
router.post('/', authenticate, requireAdmin, occupancyController.updateOccupancy);

export default router;
