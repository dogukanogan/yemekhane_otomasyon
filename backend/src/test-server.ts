import express from 'express';
import cors from 'cors';

// Stub'lardan rotaları içe aktarıyoruz
import { authRouter } from './auth-login.stub';
import { menuRouter } from './menu.stub';
import { occupancyRouter } from './occupancy.stub';
import { qrPaymentRouter } from './qr-payment.stub';
import { analyticsRouter } from './usage-analytics.stub';

const app = express();
const PORT = 3002; // Asıl server 3001'de olduğu için çakışmaması adına 3002 yapıyoruz

app.use(cors());
app.use(express.json());

// Rotaları test sunucusuna bağlıyoruz
app.use('/api/auth', authRouter);
app.use('/api/menu', menuRouter);
app.use('/api/occupancy', occupancyRouter);
app.use('/api/payment/qr', qrPaymentRouter);
app.use('/api/analytics', analyticsRouter);

// Basit bir health endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Test server çalışıyor' });
});

app.listen(PORT, () => {
  console.log(`🧪 Test Backend running at http://localhost:${PORT}`);
  console.log('Şu an index.ts dosyasına dokunmadan, tüm yazdığımız modülleri bu port üzerinden test edebilirsiniz.');
});
