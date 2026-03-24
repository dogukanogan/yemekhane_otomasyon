import { Request, Response } from 'express';
import { z } from 'zod';
import * as menuService from '../services/menu.service';

const getMenuQuerySchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

const createMenuSchema = z.object({
  date: z.string(),
  items: z.array(z.string()).min(1, 'En az 1 yemek girilmelidir'),
  calories: z.number().optional()
});

export const getMenus = async (req: Request, res: Response) => {
  const query = getMenuQuerySchema.parse(req.query);
  const startDate = query.startDate ? new Date(query.startDate) : undefined;
  const endDate = query.endDate ? new Date(query.endDate) : undefined;
  
  const menus = await menuService.getMenus(startDate, endDate);
  res.json({ success: true, data: menus });
};

export const createMenu = async (req: Request, res: Response) => {
  const data = createMenuSchema.parse(req.body);
  const menu = await menuService.createMenu(new Date(data.date), data.items, data.calories);
  res.status(201).json({ success: true, data: menu });
};

export const updateMenu = async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = createMenuSchema.partial().parse(req.body);
  
  const updateData: any = { ...data };
  if (data.date) updateData.date = new Date(data.date);
  
  const menu = await menuService.updateMenu(id, updateData);
  res.json({ success: true, data: menu });
};

export const deleteMenu = async (req: Request, res: Response) => {
  const id = req.params.id;
  await menuService.deleteMenu(id);
  res.json({ success: true, message: 'Menü başarıyla silindi' });
};
