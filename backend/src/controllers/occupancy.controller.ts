import { Request, Response } from 'express';
import { z } from 'zod';
import * as occupancyService from '../services/occupancy.service';

const updateSchema = z.object({
  percentage: z.number().min(0, 'Yüzde 0-100 arasında olmalıdır').max(100, 'Yüzde 0-100 arasında olmalıdır')
});

export const getCurrentOccupancy = async (req: Request, res: Response) => {
  const occupancy = await occupancyService.getCurrentOccupancy();
  res.json({ success: true, data: { percentage: occupancy } });
};

export const updateOccupancy = async (req: Request, res: Response) => {
  const data = updateSchema.parse(req.body);
  const log = await occupancyService.updateOccupancy(data.percentage);
  res.status(201).json({ success: true, data: log });
};
