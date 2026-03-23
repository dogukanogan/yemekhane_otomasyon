/**
 * Backend: Menu / Aylık Menü
 * ---------------------------------
 * Bu dosya menü yönetimi (CRUD), aylık menü yayınlama gibi alanları temsil eder.
 *
 * Ortak dosyalar düzenlenmez: `backend/src/index.ts`
 */

import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

const menuRouter = Router();

// Menüleri hafızada tutacağımız liste
let menus: any[] = [];

// CSV Dosyasını Okuyup `menus` dizisine dolduran fonksiyon
const loadCsvMenus = () => {
  try {
    const csvPath = path.join(__dirname, '..', 'data', 'menu.csv');
    if (fs.existsSync(csvPath)) {
      const fileContent = fs.readFileSync(csvPath, 'utf-8');
      const lines = fileContent.split(/\r?\n/);
      
      const parsedMenus = [];
      let idCounter = 1;
      
      // İlk satır başlık olduğu için (line 0) atlıyoruz
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        // Veriyi ';' ile ayırıyoruz
        const [date, itemsStr, calories, isVeg] = line.split(';');
        
        parsedMenus.push({
          id: idCounter++,
          date: date.trim(),
          items: itemsStr.split(',').map(item => item.trim()),
          calories: parseInt(calories, 10) || 0,
          isVegetarian: isVeg === 'true'
        });
      }
      menus = parsedMenus;
    } else {
      console.warn('data/menu.csv dosyası bulunamadı!');
    }
  } catch (error) {
    console.error('Menü CSV okunurken hata oluştu:', error);
  }
};

// Sunucu başlarken CSV'yi bir kere okuyup hafızaya alıyoruz
loadCsvMenus();

// Mock Menu Data (Artık CSV'den okunuyor)


// GET /api/menu (Daily/Monthly menus)
menuRouter.get('/', (req: Request, res: Response) => {
  const { date } = req.query;
  
  if (date) {
    const dailyMenu = menus.find(m => m.date === date);
    return res.json({
      success: true,
      data: dailyMenu || null,
      message: dailyMenu ? 'Menü listelendi' : 'Bu tarihte menü bulunamadı'
    });
  }

  // Defaults to returning all known menus (monthly projection)
  return res.json({
    success: true,
    data: menus,
    message: 'Aylık menü listelendi'
  });
});

// POST /api/menu (Create Menu)
menuRouter.post('/', (req: Request, res: Response) => {
  const { date, items, calories, isVegetarian } = req.body;
  
  if (!date || !items) {
    return res.status(400).json({ success: false, message: 'Tarih ve menü içerikleri zorunludur.' });
  }

  const newMenu = {
    id: menus.length + 1,
    date,
    items,
    calories: calories || 0,
    isVegetarian: isVegetarian || false
  };

  menus.push(newMenu);

  return res.status(201).json({
    success: true,
    data: newMenu,
    message: 'Menü başarıyla eklendi.'
  });
});

export { menuRouter, menus };
