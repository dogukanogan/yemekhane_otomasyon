import { Request, Response } from 'express';
import { z } from 'zod';
import * as paymentService from '../services/payment.service';

export const processQR = async (req: Request, res: Response) => {
  const data = req.body;
  const userId = req.user!.userId;
  
  const result = await paymentService.processPayment(userId, data.amount);
  res.json({ success: true, message: 'Ödeme başarılı', data: result });
};

export const machineScan = async (req: Request, res: Response) => {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({ success: false, message: 'Sadece yetkili cihazlar bu işlemi yapabilir' });
  }

  const { userId, timestamp } = req.body;
  
  try {
    const result = await paymentService.processMachineScan(userId, timestamp);
    res.json({ success: true, data: result, message: 'Geçiş onaylandı' });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};
