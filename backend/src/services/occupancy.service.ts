import prisma from '../utils/prisma';

export const getCurrentOccupancy = async () => {
  const capacity = 250; // Yemekhane toplam kapasitesi
  
  // Son 45 dakikadaki "Öğün Ödemesi" işlemlerini sayıyoruz. (Kişi başı yeme süresi ort. 45dk varsayımı)
  const fortyFiveMinsAgo = new Date(Date.now() - 45 * 60 * 1000);
  
  const currentEaters = await prisma.transaction.count({
    where: {
      createdAt: { gte: fortyFiveMinsAgo }
    }
  });

  // Tahmini doluluk yüzdesini hesapla (Maksimum 100 ile sınırla)
  const percentage = Math.min(Math.round((currentEaters / capacity) * 100), 100);
  
  return percentage;
};

// Eski sistemi bozmamak adına Admin'in manuel girebildiği API'yi loglama için tutmaya devam edelim
export const updateOccupancy = async (percentage: number) => {
  return await prisma.occupancyLog.create({
    data: { percentage }
  });
};
