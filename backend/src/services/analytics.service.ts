import prisma from '../utils/prisma';

export const getUsageStats = async () => {
  const totalUsers = await prisma.user.count();
  const totalStudents = await prisma.user.count({ where: { role: 'STUDENT' } });
  const totalTransactions = await prisma.transaction.count();
  
  const totalRevenueData = await prisma.transaction.aggregate({
    _sum: { amount: true }
  });
  
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const recentTransactions = await prisma.transaction.count({
    where: { createdAt: { gte: thirtyDaysAgo } }
  });

  // Son 7 günün grafiği için verileri hazırla
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setHours(0,0,0,0);
    d.setDate(d.getDate() - (6 - i)); // Kronolojik
    return d;
  });

  const chartData = await Promise.all(last7Days.map(async (date) => {
    const nextDay = new Date(date);
    nextDay.setDate(date.getDate() + 1);

    const aggr = await prisma.transaction.aggregate({
      where: {
        createdAt: { gte: date, lt: nextDay }
      },
      _count: true,
      _sum: { amount: true }
    });

    const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    return {
      day: dayNames[date.getDay()],
      fullDate: date.toLocaleDateString('tr-TR'),
      gecis: aggr._count || 0,
      ciro: aggr._sum.amount || 0
    };
  }));

  return {
    totalUsers,
    totalStudents,
    totalTransactions,
    recentTransactions,
    totalRevenue: totalRevenueData._sum.amount || 0,
    chartData
  };
};
