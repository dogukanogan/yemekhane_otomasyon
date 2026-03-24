import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/prisma';

const suggestionSchema = z.object({
  text: z.string().min(5, 'Şikayet / Öneri en az 5 karakter olmalıdır').max(1000)
});

export const submitSuggestion = async (req: Request, res: Response) => {
  const data = suggestionSchema.parse(req.body);
  const userId = req.user.userId;

  try {
    const suggestion = await prisma.suggestion.create({
      data: {
        userId,
        text: data.text
      }
    });
    res.json({ success: true, message: 'Bildiriminiz yönetime iletildi. Teşekkür ederiz!' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getSuggestions = async (req: Request, res: Response) => {
  try {
    const suggestions = await prisma.suggestion.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } }
      }
    });
    res.json({ success: true, data: suggestions });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteSuggestion = async (req: Request, res: Response) => {
  try {
    await prisma.suggestion.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
