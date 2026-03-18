# Git Klasör Yapısı — Çakışmayı Önlemek İçin

Herkese main branch verilecek; herkes sadece **kendi atandığı dosyayı** doldursun. Aynı dosyaya iki kişi yazarsa merge çakışması olur.

## Backend (`backend/`)

| Doldurulacak dosya        | Konu              | Dokunulmayacak ortak dosya |
|---------------------------|-------------------|----------------------------|
| `src/auth-login.stub.ts`  | Login             | `src/index.ts`             |
| `src/menu.stub.ts`        | Menü              | `src/index.ts`             |
| `src/occupancy.stub.ts`   | Doluluk           | `src/index.ts`             |
| `src/qr-payment.stub.ts`  | QR ödeme          | `src/index.ts`             |
| `src/usage-analytics.stub.ts` | Analitik      | `src/index.ts`             |

## Frontend Admin (`frontend-admin/`)

| Doldurulacak dosya                 | Konu        | Dokunulmayacak ortak dosya   |
|------------------------------------|-------------|------------------------------|
| `src/auth-login.stub.tsx`          | Admin giriş | `App.tsx`, `main.tsx`        |
| `src/menu-management.stub.tsx`     | Menü        | `App.tsx`, `main.tsx`        |
| `src/occupancy-dashboard.stub.tsx` | Doluluk     | `App.tsx`, `main.tsx`        |
| `src/qr-payment.stub.tsx`          | QR ödeme    | `App.tsx`, `main.tsx`        |
| `src/usage-analytics.stub.tsx`     | Analitik    | `App.tsx`, `main.tsx`        |

## Mobil (`mobile/`)

| Dosya                    | Konu        |
|--------------------------|-------------|
| `auth-login.stub.md`     | Giriş       |
| `menu.stub.md`           | Menü        |
| `occupancy.stub.md`      | Doluluk     |
| `qr-payment.stub.md`     | QR ödeme    |

---

Detaylı atama listesi: **ASSIGNMENTS.md**  
Katkı kuralları: **CONTRIBUTING.md**
