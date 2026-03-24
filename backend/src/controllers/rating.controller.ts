import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/prisma';

const ratingSchema = z.object({
  menuId: z.string().uuid(),
  score: z.number().min(1).max(5),
  comment: z.string().optional()
});

export const submitRating = async (req: Request, res: Response) => {
  const data = ratingSchema.parse(req.body);
  const userId = req.user.userId;

  try {
    const menu = await prisma.menu.findUnique({ where: { id: data.menuId } });
    if (!menu) return res.status(404).json({ success: false, message: 'Menü bulunamadı' });

    // Güvenlik 1: Sadece o gün yemek yiyen puan verebilir
    const startOfDay = new Date(menu.date);
    startOfDay.setUTCHours(0,0,0,0);
    const endOfDay = new Date(menu.date);
    endOfDay.setUTCHours(23,59,59,999);

    const transaction = await prisma.transaction.findFirst({
      where: {
        userId,
        createdAt: { gte: startOfDay, lte: endOfDay }
      }
    });

    if (!transaction) {
      return res.status(403).json({ success: false, message: 'Bu yemeği puanlayabilmeniz için QR kodunuzla giriş yapmış (yemiş) olmanız gereklidir.' });
    }

    // Güvenlik 2: Bir kere gönderildikten sonra bidaha yapılamasın
    const existing = await prisma.rating.findUnique({
      where: { userId_menuId: { userId, menuId: data.menuId } }
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'Bu menüyü daha önce oyladınız. Teşekkür ederiz!' });
    }

    const rating = await prisma.rating.create({
      data: {
        userId,
        menuId: data.menuId,
        score: data.score,
        comment: data.comment
      }
    });

    res.json({ success: true, data: rating, message: 'Oylarınız için teşekkür ederiz, sisteme kaydedildi!' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getMenuRating = async (req: Request, res: Response) => {
  const menuId = req.params.menuId;
  const userId = req.user?.userId;

  const [aggr, userRating] = await Promise.all([
    prisma.rating.aggregate({
      where: { menuId },
      _avg: { score: true },
      _count: { score: true }
    }),
    userId ? prisma.rating.findUnique({
      where: { userId_menuId: { userId, menuId } }
    }) : Promise.resolve(null)
  ]);

  res.json({ 
    success: true, 
    data: {
      averageScore: aggr._avg.score || 0,
      totalVotes: aggr._count.score || 0,
      userRating: userRating ? userRating.score : null
    } 
  });
};
