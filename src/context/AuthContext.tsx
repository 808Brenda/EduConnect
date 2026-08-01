import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthResponse } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string, role?: 'student' | 'instructor', name?: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: { name?: string; bio?: string; avatarUrl?: string; role?: 'student' | 'instructor' }) => Promise<void>;
  switchRole: (role: 'student' | 'instructor') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('educonnect_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const data = await api.getMe();
        setUser(data.user);
      } catch (err) {
        console.warn('Invalid token or session expired', err);
        localStorage.removeItem('educonnect_token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCurrentUser();
  }, [token]);

  const login = async (email: string, password: string) => {
    const data: AuthResponse = await api.login({ email, password });
    localStorage.setItem('educonnect_token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (email: string, username: string, password: string, role: 'student' | 'instructor' = 'student', name?: string) => {
    const data: AuthResponse = await api.register({ email, username, password, role, name });
    localStorage.setItem('educonnect_token', data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('educonnect_token');
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (updates: { name?: string; bio?: string; avatarUrl?: string; role?: 'student' | 'instructor' }) => {
    const data = await api.updateProfile(updates);
    setUser(data.user);
  };

  const switchRole = async (newRole: 'student' | 'instructor') => {
    if (user) {
      await updateProfile({ role: newRole });
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, updateProfile, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
