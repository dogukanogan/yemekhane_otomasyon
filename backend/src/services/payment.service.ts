import prisma from '../utils/prisma';

export const processPayment = async (userId: string, amount: number) => {
  // Veritabanı "transaction" yapısı kullanarak bakiye düşme ve fiş oluşturma işlemlerini güvenli hale getiriyoruz
  return await prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({ where: { id: userId } });
    if (!user) throw new Error('Kullanıcı bulunamadı');
    
    if (user.balance < amount) {
      throw new Error('Yetersiz bakiye. Lütfen yükleme yapın.');
    }
    
    const updatedUser = await tx.user.update({
      where: { id: userId },
      data: { balance: { decrement: amount } }
    });
    
    const transaction = await tx.transaction.create({
      data: {
        userId,
        amount
      }
    });
    
    return { balance: updatedUser.balance, transaction };
  });
};

export const processMachineScan = async (scannedUserId: string, timestamp?: number) => {
  // GÜVENLİK KORUMASI: QR kodun süresi 30 saniyeyi geçmişse (Ekran Görüntüsü ile başkasının parasını harcamayı engeller)
  if (!timestamp) {
     throw new Error('Eski sürüm veya geçersiz QR Kod! Lütfen uygulamayı güncelleyin.');
  }
  
  const now = Date.now();
  // 30 saniyeden eskiyse veya telefonda saat hafif toleransla ilerdeyse engelleyelim
  if (now - timestamp > 30000 || timestamp > now + 30000) {
     throw new Error('Süresi Geçmiş QR Kod! Lütfen telefonunuzdaki kodun yenilenmesini bekleyin (veya gir-çık yapın).');
  }

  const mealPrice = 50; // Sabit öğün ücreti
  
  return await prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({ where: { id: scannedUserId } });
    if (!user) throw new Error('Okutulan QR geçersiz (Kullanıcı bulunamadı)');

    // AYNI QR'IN TEKRAR OKUTULMASINI VEYA EKRAN GÖRÜNTÜSÜYLE ARKADAŞ SOKMAYI ENGELLE (1 DAKİKA BEKLEME SÜRESİ)
    const lastTransaction = await tx.transaction.findFirst({
      where: { userId: scannedUserId },
      orderBy: { createdAt: 'desc' }
    });

    if (lastTransaction) {
      const timeSinceLastScan = Date.now() - lastTransaction.createdAt.getTime();
      if (timeSinceLastScan < 60000) { // 60 saniye
        throw new Error('Geçiş Reddedildi! Bu öğrenci hesabı ile son 1 dakika içinde zaten geçiş yapıldı.');
      }
    }

    if (user.balance < mealPrice) {
      throw new Error('Öğrencinin bakiyesi yetersiz!');
    }

    const updatedUser = await tx.user.update({
      where: { id: scannedUserId },
      data: { balance: { decrement: mealPrice } }
    });

    const transaction = await tx.transaction.create({
      data: {
        userId: scannedUserId,
        amount: mealPrice
      }
    });

    return { 
      studentName: user.name, 
      remainingBalance: updatedUser.balance, 
      transaction 
    };
  });
};
