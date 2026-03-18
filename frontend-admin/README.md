# Akıllı Yemekhane — Web Yönetim Paneli

Yöneticilerin menü eklemesi, doluluk takibi ve sistem kontrolü için web arayüzü.

## Doldurulacak dosyalar (herkes sadece kendi dosyasını doldursun — çakışma olmasın)

| Dosya | Konu | Ortak dosya (dokunma) |
|-------|------|------------------------|
| `src/auth-login.stub.tsx` | Admin giriş | `src/App.tsx`, `src/main.tsx` |
| `src/menu-management.stub.tsx` | Menü yönetimi | `src/App.tsx`, `src/main.tsx` |
| `src/occupancy-dashboard.stub.tsx` | Doluluk paneli | `src/App.tsx`, `src/main.tsx` |
| `src/qr-payment.stub.tsx` | QR ödeme ekranı | `src/App.tsx`, `src/main.tsx` |
| `src/usage-analytics.stub.tsx` | Kullanım analitiği | `src/App.tsx`, `src/main.tsx` |

## Kurulum

```bash
npm install
```

## Geliştirme

```bash
npm run dev
```

Panel: http://localhost:5174

Backend'in (port 3001) çalışıyor olması gerekir.
