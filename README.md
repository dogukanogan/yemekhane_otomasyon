# Çankaya Üniversitesi Akıllı Yemekhane Sistemi

Üniversite yemekhanesinin daha verimli kullanılmasını sağlayacak dijital bir sistem. Öğrenciler mobil uygulama üzerinden yemekhanenin anlık doluluk durumunu görebilecek, aylık menüyü inceleyebilecek ve yemek ödemelerini QR kod ile hızlı ve temassız gerçekleştirebilecekler.

## Proje Bileşenleri

| Bileşen | Açıklama |
|---------|----------|
| **Mobil Uygulama** | Öğrencilerin kullandığı ana platform — doluluk, menü, QR ödeme |
| **Web Yönetim Paneli** | Yöneticilerin menü ekleme, doluluk takibi, sistem kontrolü |
| **Backend** | Tüm verilerin yönetildiği, mobil ve web’i birbirine bağlayan merkezi sistem |

## Proje Yapısı

```
cankaya-uni-yemekhane/
├── backend/          # API sunucusu (Node.js + Express)
├── frontend-admin/   # Web yönetim paneli (React)
├── mobile/           # Mobil uygulama (React Native / Expo)
└── docs/             # SRS, WBS, diyagramlar
```

## Özellikler

### Öğrenci (Mobil)
- Anlık doluluk durumu
- Aylık menü görüntüleme
- QR kod ile temassız ödeme

### Yönetici (Web)
- Menü ekleme / düzenleme
- Doluluk durumu takibi
- Kullanım yoğunluğu analizi

## Hızlı Başlangıç

### Backend
```bash
cd backend
npm install
npm run dev
```

### Web Yönetim Paneli (Frontend)
```bash
cd frontend-admin
npm install
npm run dev
```
Panel: http://localhost:5174

### Mobil Uygulama
```bash
cd mobile
npm install
npx expo start
```

## Teknolojiler

- **Backend:** Node.js, Express, TypeScript, Prisma (ORM)
- **Frontend Admin:** React, Vite, TypeScript
- **Mobile:** React Native (Expo)
- **Veritabanı:** PostgreSQL (önerilir) / SQLite (geliştirme)

## Lisans

Bu proje Çankaya Üniversitesi topluluk projesidir.
