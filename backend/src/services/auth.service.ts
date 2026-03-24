import bcrypt from 'bcryptjs';
import prisma from '../utils/prisma';
import { generateToken } from '../utils/jwt';
import { Role } from '@prisma/client';

export const register = async (email: string, passwordString: string, name: string, role: Role = 'STUDENT') => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('Bu e-posta adresiyle kayıtlı bir kullanıcı zaten var');
  }

  const hashedPassword = await bcrypt.hash(passwordString, 10);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      role
    }
  });

  const token = generateToken(user);
  return { user: { id: user.id, name: user.name, email: user.email, role: user.role, balance: user.balance }, token };
};

export const login = async (email: string, passwordString: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('E-posta veya şifre hatalı');
  }

  const isPasswordValid = await bcrypt.compare(passwordString, user.password);
  if (!isPasswordValid) {
    throw new Error('E-posta veya şifre hatalı');
  }

  const token = generateToken(user);
  return { user: { id: user.id, name: user.name, email: user.email, role: user.role, balance: user.balance }, token };
};
