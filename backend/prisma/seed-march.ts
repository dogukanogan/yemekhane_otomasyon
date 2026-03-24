import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool as any);
const prisma = new PrismaClient({ adapter });

const marchMenu = [
  { date: '2026-03-02', items: ['Beyran Çorba (199 kcal)', 'Taze Fasulye Yemeği (249 kcal)', 'Pirinç Pilav (270 kcal)', 'Maydanoz Salata (80 kcal)', 'Yoğurt (150 kcal)'], calories: 948 },
  { date: '2026-03-03', items: ['Yayla Çorba (98 kcal)', 'Barbekü Soslu Tavuk (310 kcal)', 'Baharatlı Makarna (282 kcal)', 'Roka Tere Salata (130 kcal)', 'Meyve Suyu (120 kcal)'], calories: 940 },
  { date: '2026-03-04', items: ['Şehriye Çorba (135 kcal)', 'Rosto Köfte-Püre (367 kcal)', 'Erişte (243 kcal)', 'Karışık Salata (97 kcal)', 'Çikolatalı Supangle (232 kcal)'], calories: 1074 },
  { date: '2026-03-05', items: ['Arabaşı Çorba (148 kcal)', 'Ev Usulü Nohut (365 kcal)', 'Tereyağlı Pirinç Pilav (270 kcal)', 'Kış Cacığı (136 kcal)', 'Karışık Turşu (154 kcal)'], calories: 1073 },
  { date: '2026-03-06', items: ['Sakala Çarpan Çorba (120 kcal)', 'Et Döner-Patates Sote (335 kcal)', 'Bulgur Pilav (220 kcal)', 'Aysberk Salata (96 kcal)', 'Ayran (120 kcal)'], calories: 891 },
  { date: '2026-03-09', items: ['Ezogelin Çorba (136 kcal)', 'Sebzeli Köfte (375 kcal)', 'Erişte (243 kcal)', 'Kış Salata (101 kcal)', 'Mevsim Meyve (120 kcal)'], calories: 975 },
  { date: '2026-03-10', items: ['Tarhana Çorba (91 kcal)', 'Tavuk Döner-Karamelize Soğan (324 kcal)', 'Bulgur Pilav (220 kcal)', 'Mevsim Salata (107 kcal)', 'Ayran (120 kcal)'], calories: 862 },
  { date: '2026-03-11', items: ['Mercimek Çorba (136 kcal)', 'Tas Kebap (314 kcal)', 'Tereyağlı Sade Pirinç Pilav (270 kcal)', 'Lahana Salata (89 kcal)', 'Havuç Tarator (110 kcal)'], calories: 919 },
  { date: '2026-03-12', items: ['Sebze Çorba (114 kcal)', 'Demiglace Soslu Tavuk (310 kcal)', 'Makarna (282 kcal)', 'Yeşil Salata (76 kcal)', 'Meyve Suyu (120 kcal)'], calories: 902 },
  { date: '2026-03-13', items: ['Şehriye Çorba (135 kcal)', 'Sosyete Mantısı-Yoğurt (358 kcal)', 'Zeytinyağlı Barbunya (139 kcal)', 'Tere Roka Salata (130 kcal)', 'Trileçe (300 kcal)'], calories: 1062 },
  { date: '2026-03-16', items: ['Tarhana Çorba (91 kcal)', 'Çin Usulü Tavuk (325 kcal)', 'Makarna (282 kcal)', 'Aysberk Salata (96 kcal)', 'Ayran (120 kcal)'], calories: 914 },
  { date: '2026-03-17', items: ['Tavuk Suyu Çorba (148 kcal)', 'Kuru Fasulye (290 kcal)', 'Tereyağlı Sade Pirinç Pilav (270 kcal)', 'Akdeniz Salata (108 kcal)', 'Haydari (110 kcal)'], calories: 926 },
  { date: '2026-03-18', items: ['Domates Çorba (121 kcal)', 'Kadınbudu Köfte-Püre (394 kcal)', 'Baharatlı Makarna (282 kcal)', 'Güllaç (319 kcal)', 'Meyve Suyu (120 kcal)'], calories: 1236 },
  // 19-20 Mart Tatil olduğu için boş bırakıyoruz
  { date: '2026-03-23', items: ['Yeşil Mercimek Çorba (120 kcal)', 'Hamburger (394 kcal)', 'Patates Kızartma (302 kcal)', 'Havuçlu Salata (103 kcal)', 'Kola (200 kcal)'], calories: 1119 },
  { date: '2026-03-24', items: ['Havuç Çorba (107 kcal)', 'Çıtır Tavuk-Sos (321 kcal)', 'Makarna (282 kcal)', 'Mevsim Salata (107 kcal)', 'Meyve Suyu (120 kcal)'], calories: 937 },
  { date: '2026-03-25', items: ['Tarhana Çorba (91 kcal)', 'Orman Kebap (345 kcal)', 'Şehriye Pilav (270 kcal)', 'Yeşil Salata (76 kcal)', 'Kalburabastı (328 kcal)'], calories: 1110 },
  { date: '2026-03-26', items: ['Brokoli Çorba (140 kcal)', 'Fırın Tavuk But (310 kcal)', 'İç Pilav (270 kcal)', 'Lahana Salata (89 kcal)', 'Ayran (120 kcal)'], calories: 929 },
  { date: '2026-03-27', items: ['Zerdeçallı Mercimek Çorba (136 kcal)', 'Ispanak Yemeği (320 kcal)', 'Fırın Makarna (286 kcal)', 'Akdeniz Salata (108 kcal)', 'Mozaik Pasta (330 kcal)'], calories: 1180 },
  { date: '2026-03-30', items: ['Ezogelin Çorba (136 kcal)', 'Ekşili Köfte (306 kcal)', 'Bulgur Pilav (220 kcal)', 'Mısırlı Salata (89 kcal)', 'Mevsim Meyve (120 kcal)'], calories: 871 },
  { date: '2026-03-31', items: ['Sakala Çarpan Çorba (120 kcal)', 'Bezelye Yemeği (365 kcal)', 'Pirinç Pilav (270 kcal)', 'Bahçe Salata (104 kcal)', 'Yoğurt (150 kcal)'], calories: 1009 },
];

async function main() {
  console.log('Mart ayı menüleri kalori bilgileriyle güncelleniyor...');

  // Eski menüleri temizle
  await prisma.menu.deleteMany({});

  for (const day of marchMenu) {
    await prisma.menu.create({
      data: {
        date: new Date(day.date),
        items: day.items,
        calories: day.calories,
      }
    });
  }
  
  console.log(`✅ Mart ayına ait bütün menüler (Kalori Detaylı Olarak) başarıyla eklendi!`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
