import { Router } from 'express';
import * as ratingController from '../controllers/rating.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', authenticate, ratingController.submitRating);
router.get('/menu/:menuId', authenticate, ratingController.getMenuRating);

export default router;
