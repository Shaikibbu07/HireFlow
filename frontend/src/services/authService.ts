import api from './api';
import { ApiResponse, AuthResponse, User } from '../types';

export const authService = {
  register: async (data: any): Promise<AuthResponse> => {
    try {
      const res = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
      return res.data.data;
    } catch (err: any) {
      if (!err.response) {
        // Fallback demo mode for GitHub Pages
        const mockUser: User = {
          id: Math.floor(Math.random() * 1000) + 10,
          fullName: data.fullName || 'Demo User',
          email: data.email,
          role: data.role || 'CANDIDATE',
          isActive: true,
          createdAt: new Date().toISOString(),
        };
        return {
          accessToken: 'demo-jwt-token',
          refreshToken: 'demo-refresh-token',
          tokenType: 'Bearer',
          user: mockUser,
        };
      }
      throw err;
    }
  },

  login: async (data: any): Promise<AuthResponse> => {
    try {
      const res = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
      return res.data.data;
    } catch (err: any) {
      if (!err.response) {
        // Fallback demo mode for GitHub Pages
        const isRecruiter = data.email.includes('recruiter');
        const isAdmin = data.email.includes('admin');
        const role = isAdmin ? 'ADMIN' : isRecruiter ? 'RECRUITER' : 'CANDIDATE';
        const name = isAdmin ? 'Shaik Ibraheem (Admin)' : isRecruiter ? 'Alex Turner' : 'Sarah Jenkins';

        const mockUser: User = {
          id: isAdmin ? 1 : isRecruiter ? 2 : 3,
          fullName: name,
          email: data.email,
          role,
          isActive: true,
          createdAt: new Date().toISOString(),
        };
        return {
          accessToken: 'demo-jwt-token',
          refreshToken: 'demo-refresh-token',
          tokenType: 'Bearer',
          user: mockUser,
        };
      }
      throw err;
    }
  },

  logout: async (): Promise<void> => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // ignore
    } finally {
      localStorage.removeItem('hireflow_token');
      localStorage.removeItem('hireflow_refresh_token');
      localStorage.removeItem('hireflow_user');
    }
  },
};
