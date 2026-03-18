# Katkı Kuralları — Çakışmasız Çalışma

Herkese “main” verilecek; backend’de main, frontend’de main, mobilde main olacak. Aynı dosyayı birden fazla kişi düzenlerse **Git çakışması** olur. Bunu önlemek için klasör yapısı ve dosya atamaları aşağıdaki gibidir.

## Kural: Sadece kendi dosyanı doldur

- **Backend:** Sadece `backend/src/*.stub.ts` dosyalarından **atanan** olanı düzenle. `backend/src/index.ts` ve `package.json` **ortak** — dokunma.
- **Frontend (web panel):** Sadece `frontend-admin/src/*.stub.tsx` dosyalarından **atanan** olanı düzenle. `App.tsx`, `main.tsx`, `package.json` **ortak** — dokunma.
- **Mobil:** Sadece `mobile/*.stub.md` (ve ileride aynı isimle açılacak `.tsx`) dosyalarından **atanan** olanı düzenle.

## Klasör altında dosya isimleri

- **backend:** `auth-login.stub.ts`, `menu.stub.ts`, `occupancy.stub.ts`, `qr-payment.stub.ts`, `usage-analytics.stub.ts` — backendi yapacak kişi sadece ilgili stub dosyayı doldurur.
- **frontend-admin:** `auth-login.stub.tsx`, `menu-management.stub.tsx`, `occupancy-dashboard.stub.tsx`, `qr-payment.stub.tsx`, `usage-analytics.stub.tsx` — aynı mantık.
- **mobile:** `auth-login.stub.md`, `menu.stub.md`, `occupancy.stub.md`, `qr-payment.stub.md` — mobil ekibi bu dosyalara göre ekranları planlar/doldurur.

## Özet

- Ortak dosyalara dokunma; sadece atanan `*.stub.*` dosyasını doldur.
- Kimin hangi dosyayı doldurduğu için kök dizindeki `ASSIGNMENTS.md` dosyasına bak.
- Her klasördeki `README.md` içinde de “Doldurulacak dosyalar” tablosu var.

