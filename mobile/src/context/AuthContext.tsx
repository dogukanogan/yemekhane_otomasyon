import React, { createContext, useContext, useState, useEffect } from 'react';
// Expo asenkron storage normalde '@react-native-async-storage/async-storage' dan gelir ancak mocklamak için basic state kullanırız.
// Gerçek projede eklenebilir. Basitlik adına hafızada tutacağız.

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  balance: number;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const loading = false; // Async storage eklendiğinde true yapılır.

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
