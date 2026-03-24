import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool as any);
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash('123456', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@cankaya.edu.tr' },
    update: {},
    create: {
      email: 'admin@cankaya.edu.tr',
      password: hashedPassword,
      name: 'Sistem Yöneticisi',
      role: 'ADMIN',
    },
  });

  const student = await prisma.user.upsert({
    where: { email: 'ogrenci@cankaya.edu.tr' },
    update: {},
    create: {
      email: 'ogrenci@cankaya.edu.tr',
      password: hashedPassword,
      name: 'Örnek Öğrenci',
      role: 'STUDENT',
      balance: 150.0,
    },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const menu = await prisma.menu.upsert({
    where: { date: today },
    update: {},
    create: {
      date: today,
      items: ['Mercimek Çorbası', 'Orman Kebabı', 'Pirinç Pilavı', 'Mevsim Salata'],
      calories: 850
    }
  });

  console.log('✅ Tohum verisi (Seed) başarıyla eklendi:', { admin: admin.email, student: student.email, menuDate: menu.date });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
