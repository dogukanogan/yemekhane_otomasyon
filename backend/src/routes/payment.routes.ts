import { Router } from 'express';
import * as paymentController from '../controllers/payment.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { z } from 'zod'; // Added import for zod

const router = Router();

const machineScanSchema = z.object({
  body: z.object({
    userId: z.string().uuid(),
    timestamp: z.number().optional() // Yeni güvenlik önlemi
  })
});

router.post('/qr', authenticate, paymentController.processQR);

router.post('/machine-scan', authenticate, paymentController.machineScan);

export default router;
