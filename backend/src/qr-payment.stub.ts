/**
 * Backend: QR Payment / QR Ödeme
 * ---------------------------------
 * QR ile temassız ödeme doğrulama, ödeme sonucu kaydı, sipariş/ödeme modeli 
 * gibi alanlar burada geliştirilir.
 *
 * Ortak dosya: `backend/src/index.ts` dokunulmamalıdır.
 */

import { Router, Request, Response } from 'express';

const qrPaymentRouter = Router();

// Mock Transaction Database
const transactions: any[] = [];

// Mock user balance lookup (In a real app, this would use the DB)
const getUserBalance = (studentId: string) => {
  // Hardcoded for demo
  if (studentId === '123456789') return 150;
  if (studentId === '987654321') return 50;
  return 100;
};

// POST /api/payment/qr
qrPaymentRouter.post('/', (req: Request, res: Response) => {
  const { studentId, userToken, amount } = req.body;

  if (!studentId || !userToken || !amount) {
    return res.status(400).json({ success: false, message: 'Öğrenci numarası, token ve ödeme tutarı zorunludur.' });
  }

  // Very dummy token validation
  if (!userToken.startsWith(studentId)) {
    return res.status(401).json({ success: false, message: 'Geçersiz veya süresi dolmuş QR kodu/Token.' });
  }

  const currentBalance = getUserBalance(studentId);

  if (currentBalance < amount) {
    return res.status(400).json({ success: false, message: 'Yetersiz bakiye.' });
  }

  // Deduct balance (mock)
  const newBalance = currentBalance - amount;

  // Record transaction
  const transaction = {
    id: `TXN-${Date.now()}`,
    studentId,
    amount,
    date: new Date(),
    status: 'SUCCESS'
  };

  transactions.push(transaction);

  return res.json({
    success: true,
    data: {
      transactionId: transaction.id,
      remainingBalance: newBalance,
      receiptUrl: `/api/payment/receipt/${transaction.id}`
    },
    message: 'Ödeme başarıyla gerçekleştirildi.'
  });
});

// GET /api/payment/transactions
qrPaymentRouter.get('/transactions', (req: Request, res: Response) => {
  const { studentId } = req.query;

  if (!studentId) {
    return res.status(400).json({ success: false, message: 'Öğrenci numarası zorunludur.' });
  }

  const userTransactions = transactions.filter(t => t.studentId === studentId);

  return res.json({
    success: true,
    data: userTransactions,
    message: 'Geçmiş işlemler listelendi.'
  });
});

export { qrPaymentRouter, transactions };
