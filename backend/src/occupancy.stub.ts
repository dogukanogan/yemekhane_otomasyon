/**
 * Backend: Occupancy / Doluluk
 * ---------------------------------
 * Anlık doluluk verisi, kapasite, doluluk akışı gibi alanlar burada işlenir.
 *
 * Ortak dosyalar düzenlenmez: `backend/src/index.ts`
 */

import { Router, Request, Response } from 'express';

const occupancyRouter = Router();

// Mock Capacity and Occupancy Data
const diningHalls = [
  { id: 1, name: 'Merkez Yemekhane', totalCapacity: 1200, currentOccupancy: 850, lastUpdated: new Date() },
  { id: 2, name: 'Sağlık Bilimleri Yemekhanesi', totalCapacity: 400, currentOccupancy: 120, lastUpdated: new Date() }
];

// Calculate percentage and status
const calculateStatus = (occupancy: number, capacity: number) => {
  const percentage = (occupancy / capacity) * 100;
  if (percentage >= 90) return 'Kritik';
  if (percentage >= 70) return 'Yoğun';
  if (percentage >= 40) return 'Normal';
  return 'Boş';
};

// GET /api/occupancy
occupancyRouter.get('/', (_req: Request, res: Response) => {
  const formattedData = diningHalls.map(hall => ({
    ...hall,
    occupancyPercentage: Math.round((hall.currentOccupancy / hall.totalCapacity) * 100),
    status: calculateStatus(hall.currentOccupancy, hall.totalCapacity)
  }));

  return res.json({
    success: true,
    data: formattedData,
    message: 'Anlık doluluk durumu getirildi'
  });
});

// POST /api/occupancy/update (Meant for turnstile/IoT integrations)
occupancyRouter.post('/update', (req: Request, res: Response) => {
  const { hallId, delta } = req.body; // delta could be +1 or -1

  if (!hallId || typeof delta !== 'number') {
    return res.status(400).json({ success: false, message: 'Geçersiz parametreler.' });
  }

  const hall = diningHalls.find(h => h.id === hallId);
  if (!hall) {
    return res.status(404).json({ success: false, message: 'Yemekhane bulunamadı.' });
  }

  hall.currentOccupancy = Math.max(0, Math.min(hall.totalCapacity, hall.currentOccupancy + delta));
  hall.lastUpdated = new Date();

  return res.json({
    success: true,
    data: hall,
    message: 'Doluluk güncellendi'
  });
});

export { occupancyRouter, diningHalls };
