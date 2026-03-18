# Akıllı Yemekhane — Backend API

## Doldurulacak dosyalar (çakışmayı önlemek için herkes sadece kendi dosyasını doldursun)

| Dosya | Konu | Ortak dosya (dokunma) |
|-------|------|------------------------|
| `src/auth-login.stub.ts` | Login / auth | `src/index.ts` |
| `src/menu.stub.ts` | Menü CRUD | `src/index.ts` |
| `src/occupancy.stub.ts` | Doluluk | `src/index.ts` |
| `src/qr-payment.stub.ts` | QR ödeme | `src/index.ts` |
| `src/usage-analytics.stub.ts` | Kullanım analitiği | `src/index.ts` |

## Kurulum

```bash
npm install
```

## Geliştirme

```bash
npm run dev
```

API: http://localhost:3001

## Endpoint'ler (planlanan)

- `GET /api/health` — Sağlık kontrolü
- `GET /api/menu` — Günlük / aylık menü
- `GET /api/occupancy` — Anlık doluluk durumu
- `POST /api/payment/qr` — QR ödeme işlemi
