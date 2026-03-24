import { Request, Response } from 'express';
import * as analyticsService from '../services/analytics.service';

export const getStats = async (req: Request, res: Response) => {
  const stats = await analyticsService.getUsageStats();
  res.json({ success: true, data: stats });
};
