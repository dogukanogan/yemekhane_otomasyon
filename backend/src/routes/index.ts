import { Router } from 'express';
import authRoutes from './auth.routes';
import menuRoutes from './menu.routes';
import occupancyRoutes from './occupancy.routes';
import paymentRoutes from './payment.routes';
import analyticsRoutes from './analytics.routes';
import ratingRoutes from './rating.routes';
import suggestionRoutes from './suggestion.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/menu', menuRoutes);
router.use('/occupancy', occupancyRoutes);
router.use('/payment', paymentRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/rating', ratingRoutes);
router.use('/suggestion', suggestionRoutes);

export default router;
