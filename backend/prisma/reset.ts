import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool as any);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Öğrencinin bakiyesini 1000 TL yapıyoruz
  await prisma.user.updateMany({
    where: { email: 'ogrenci@cankaya.edu.tr' },
    data: { balance: 1000 }
  });
  console.log('✅ Öğrenci bakiyesi 1000 TL olarak güncellendi.');

  // Tüm işlem geçmişini (ciroyu) sıfırlıyoruz
  await prisma.transaction.deleteMany({});
  console.log('✅ Tüm geçiş işlemleri ve ciro geçmişi sıfırlandı.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
