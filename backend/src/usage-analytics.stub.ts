/**
 * Backend: Usage Analytics / Kullanım Analitiği
 * ---------------------------------
 * Doluluk geçmişi, yoğunluk istatistikleri, raporlama gibi alanlar burada yer alır.
 *
 * Ortak dosya: `backend/src/index.ts` dokunulmamalıdır.
 */

import { Router, Request, Response } from 'express';

const analyticsRouter = Router();

// Mock Analytics Data
const dailyStats = [
  { date: '2023-10-01', totalMealsServed: 1450, peakHour: '12:30', mostVisitedHall: 'Merkez Yemekhane' },
  { date: '2023-10-02', totalMealsServed: 1600, peakHour: '12:45', mostVisitedHall: 'Merkez Yemekhane' },
];

const peakTimeDistribution = [
  { time: '11:30', percentage: 10 },
  { time: '12:00', percentage: 25 },
  { time: '12:30', percentage: 40 },
  { time: '13:00', percentage: 15 },
  { time: '13:30', percentage: 10 },
];

// GET /api/analytics/daily
analyticsRouter.get('/daily', (req: Request, res: Response) => {
  return res.json({
    success: true,
    data: dailyStats,
    message: 'Günlük istatistikler getirildi.'
  });
});

// GET /api/analytics/peak-times
analyticsRouter.get('/peak-times', (req: Request, res: Response) => {
  return res.json({
    success: true,
    data: peakTimeDistribution,
    message: 'Yoğunluk saatleri analizi getirildi.'
  });
});

export { analyticsRouter, dailyStats, peakTimeDistribution };
