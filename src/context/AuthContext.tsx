import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { api } from '../api/api';

interface User {
  id: string;
  phone: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  sendOTP: (phone: string) => Promise<any>;
  login: (phone: string, code: string) => Promise<any>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

 const checkAuth = async () => {
  try {
    const token = await api.getToken();
    if (token) {
      const userData = await api.getCurrentUser();
      if (userData) {
        setUser(userData);
        setIsAuthenticated(true);
      }
    }
  } catch (error) {
    console.log('Auth check failed:', error);
    // We avoid calling removeToken here
  } finally {
    setLoading(false);
  }
};


  const sendOTP = async (phone: string) => {
    try {
      return await api.sendOTP(phone);
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const login = async (phone: string, code: string) => {
    try {
      const response = await api.verifyOTP(phone, code);
      if (response.success && response.user) {
        setUser(response.user);
        setIsAuthenticated(true);
        return { success: true };
      }
      return { success: false, message: response.message || 'Login failed' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const logout = async () => {
    await api.removeToken();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, sendOTP, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthProvider;