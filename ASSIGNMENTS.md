# Çankaya Akıllı Yemekhane — Dosya Atamaları

Bu dosya, herkesin tek bir `main` branch üzerinde çalışsa bile çakışmayı azaltmak için hangi placeholder dosyayı kimin dolduracağını belirtir.

## Backend (API) — `backend/src/*.stub.ts`
- `backend/src/auth-login.stub.ts`
- `backend/src/menu.stub.ts`
- `backend/src/occupancy.stub.ts`
- `backend/src/qr-payment.stub.ts`
- `backend/src/usage-analytics.stub.ts`

## Web Yönetim Paneli — `frontend-admin/src/*.stub.tsx`
- `frontend-admin/src/auth-login.stub.tsx`
- `frontend-admin/src/menu-management.stub.tsx`
- `frontend-admin/src/occupancy-dashboard.stub.tsx`
- `frontend-admin/src/qr-payment.stub.tsx`
- `frontend-admin/src/usage-analytics.stub.tsx`

## Mobil Uygulama
- Mobil taraf için (placeholder) dosyaları `mobile/` içinde markdown olarak tutuluyor.
- `mobile/README.md` altına ekipler kendi ekran notlarını ekleyebilir.

## Önemli
- Ortak dosyalar: `backend/src/index.ts`, `frontend-admin/src/App.tsx`, `package.json` dosyaları. Bunları kimse düzenlememeli.
- Sadece atanan `*.stub.*` dosyaları doldurulmalı.

