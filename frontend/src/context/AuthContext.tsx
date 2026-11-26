import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: any) => Promise<User>;
  register: (data: any) => Promise<User>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('hireflow_user');
    const token = localStorage.getItem('hireflow_token');
    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('hireflow_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (data: any): Promise<User> => {
    const authData = await authService.login(data);
    localStorage.setItem('hireflow_token', authData.accessToken);
    localStorage.setItem('hireflow_refresh_token', authData.refreshToken);
    localStorage.setItem('hireflow_user', JSON.stringify(authData.user));
    setUser(authData.user);
    return authData.user;
  };

  const register = async (data: any): Promise<User> => {
    const authData = await authService.register(data);
    localStorage.setItem('hireflow_token', authData.accessToken);
    localStorage.setItem('hireflow_refresh_token', authData.refreshToken);
    localStorage.setItem('hireflow_user', JSON.stringify(authData.user));
    setUser(authData.user);
    return authData.user;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
      }}
    >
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
