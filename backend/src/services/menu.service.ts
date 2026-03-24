import prisma from '../utils/prisma';

export const getMenus = async (startDate?: Date, endDate?: Date) => {
  const where: any = {};
  if (startDate && endDate) {
    where.date = { gte: startDate, lte: endDate };
  }
  const menus = await (prisma.menu as any).findMany({
    where,
    orderBy: { date: 'asc' },
    include: {
      ratings: { select: { score: true } }
    }
  });

  return menus.map((menu: any) => {
    const totalVotes = menu.ratings?.length || 0;
    const averageScore = totalVotes > 0 
      ? menu.ratings.reduce((acc: number, r: any) => acc + r.score, 0) / totalVotes
      : 0;

    // rating array is removed from bandwidth payload to save size
    const { ratings, ...rest } = menu;
    
    return {
      ...rest,
      _avg: { ratings: { score: averageScore } },
      _count: { ratings: totalVotes }
    };
  });
};

export const createMenu = async (date: Date, items: string[], calories?: number) => {
  return await prisma.menu.create({
    data: { date, items, calories }
  });
};

export const updateMenu = async (id: string, data: { date?: Date, items?: string[], calories?: number }) => {
  return await prisma.menu.update({
    where: { id },
    data
  });
};

export const deleteMenu = async (id: string) => {
  return await prisma.menu.delete({ where: { id } });
};
