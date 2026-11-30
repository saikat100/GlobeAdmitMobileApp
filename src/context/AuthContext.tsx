import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User, UserRole } from '../types';
import * as authApi from '../api/auth.api';
import { tokenStorage } from '../lib/storage';
import { onSessionExpired } from '../api/client';

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<UserRole>;
  logout: () => void;
  register: (
    name: string,
    email: string,
    password: string,
    role?: UserRole,
    agencyName?: string,
    phone?: string,
  ) => Promise<UserRole>;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // isLoading is ONLY true during the initial token check on mount.
  const [isLoading, setIsLoading] = useState(true);

  // ── On mount: verify existing token ─────────────────────────────────────────
  useEffect(() => {
    const verify = async () => {
      const token = await tokenStorage.getAccessToken();
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const me = await authApi.getMe();
        if (me) setUser(me);
      } catch {
        await tokenStorage.clearTokens();
      } finally {
        setIsLoading(false);
      }
    };
    verify();
  }, []);

  // ── React to a session expiring mid-app (refresh failure) ──────────────────
  useEffect(() => onSessionExpired(() => setUser(null)), []);

  // ── Login ────────────────────────────────────────────────────────────────────
  const login = useCallback(async (email: string, password: string): Promise<UserRole> => {
    const { accessToken, refreshToken, user: me } = await authApi.login({ email, password });
    await tokenStorage.setTokens(accessToken, refreshToken);
    setUser(me);
    return me.role as UserRole;
  }, []);

  // ── Register ─────────────────────────────────────────────────────────────────
  const register = useCallback(
    async (
      name: string,
      email: string,
      password: string,
      role: UserRole = 'USER',
      agencyName?: string,
      phone?: string,
    ): Promise<UserRole> => {
      const { accessToken, refreshToken, user: me } = await authApi.register({
        name,
        email,
        password,
        role,
        agencyName,
        phone,
      });
      await tokenStorage.setTokens(accessToken, refreshToken);
      setUser(me);
      return me.role as UserRole;
    },
    [],
  );

  // ── Logout ───────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    authApi.logout();
    tokenStorage.clearTokens();
    setUser(null);
  }, []);

  // ── Update user in state ─────────────────────────────────────────────────────
  const updateUser = useCallback((data: Partial<User>) => {
    setUser(prev => (prev ? { ...prev, ...data } : null));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isLoading, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
