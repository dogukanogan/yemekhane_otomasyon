/**
 * Backend: Auth / Login
 * ---------------------------------
 * Bu dosya, backende login ile ilgili endpoint/iş mantığını barındırır.
 *
 * Ortak dosyalar: `backend/src/index.ts` kimse tarafından düzenlenmemeli.
 */

import { Router, Request, Response } from 'express';

const authRouter = Router();

// Mock User Database
const users = [
  { id: 1, studentId: '123456789', password: 'password123', name: 'Ahmet Yılmaz', balance: 150 },
  { id: 2, studentId: '987654321', password: 'password456', name: 'Ayşe Kaya', balance: 50 },
];

// Login Endpoint
authRouter.post('/login', (req: Request, res: Response) => {
  const { studentId, password } = req.body;

  if (!studentId || !password) {
    return res.status(400).json({ success: false, message: 'Öğrenci numarası ve şifre zorunludur.' });
  }

  const user = users.find(u => u.studentId === studentId && u.password === password);

  if (user) {
    // Basic mock token generator
    const token = Buffer.from(`${user.studentId}-${Date.now()}`).toString('base64');
    return res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          studentId: user.studentId,
          balance: user.balance
        }
      }
    });
  }

  return res.status(401).json({ success: false, message: 'Geçersiz öğrenci numarası veya şifre.' });
});

// Profile Endpoint
authRouter.get('/profile', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Yetkisiz erişim.' });
  }

  // Very dummy validation for mock purposes
  return res.json({
    success: true,
    data: {
      profile: 'User Profile Details',
      balance: 150
    }
  });
});

export { authRouter };
