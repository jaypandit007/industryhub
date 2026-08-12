import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { getAuthToken } from '../api/client';

interface User { id: string; name: string; email: string; company_name?: string; }
interface AuthContextType {
  user: User | null;
  setUser: (u: User | null) => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

function parseToken(): User | null {
  const token = getAuthToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return { id: payload.id, name: payload.name, email: payload.email };
  } catch { return null; }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(parseToken);
  const isLoggedIn = !!user;
  return (
    <AuthContext.Provider value={{ user, setUser, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
