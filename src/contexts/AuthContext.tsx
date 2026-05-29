import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'admin' | 'content_manager' | 'inventory_manager' | 'order_manager';
  avatar?: string;
}

interface AuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  getCurrentAdmin: () => AdminUser | null;
}

const AuthContext = createContext<AuthContextType | null>(null);

const AUTH_STORAGE_KEY = 'mayar_cms_auth';

// Mock admin for development — replace with real API calls
const MOCK_ADMIN: AdminUser = {
  id: 'admin-1',
  email: 'admin@mayarshop.com',
  name: 'Mayar Admin',
  role: 'super_admin',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, _password: string) => {
    setIsLoading(true);
    // Future: POST /api/admin/auth/login
    await new Promise(r => setTimeout(r, 800));
    if (!email) throw new Error('Email is required');
    const admin: AdminUser = { ...MOCK_ADMIN, email };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(admin));
    setUser(admin);
    setIsLoading(false);
  }, []);

  const logout = useCallback(async () => {
    // Future: POST /api/admin/auth/logout
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  }, []);

  const getCurrentAdmin = useCallback(() => user, [user]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout, getCurrentAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
