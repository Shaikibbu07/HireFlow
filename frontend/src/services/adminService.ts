import api from './api';
import { Job, PagedResponse, User } from '../types';
import { mockJobs } from './mockData';

let localUsers: User[] = [
  { id: 1, fullName: 'Admin User', email: 'admin@hireflow.com', role: 'ADMIN', isActive: true, createdAt: '2026-01-15' },
  { id: 2, fullName: 'Alex Turner', email: 'alex.recruiter@hireflow.com', role: 'RECRUITER', isActive: true, createdAt: '2026-02-01' },
  { id: 3, fullName: 'Sarah Jenkins', email: 'sarah.candidate@hireflow.com', role: 'CANDIDATE', isActive: true, createdAt: '2026-02-10' },
  { id: 4, fullName: 'David Chen', email: 'david.chen@example.com', role: 'CANDIDATE', isActive: true, createdAt: '2026-03-01' },
];

export const adminService = {
  getUsers: async (params?: any): Promise<PagedResponse<User>> => {
    try {
      const res = await api.get<PagedResponse<User>>('/admin/users', { params });
      return res.data;
    } catch (err: any) {
      let filtered = [...localUsers];
      if (params?.role) {
        filtered = filtered.filter(u => u.role === params.role);
      }
      return {
        content: filtered,
        page: 0,
        size: 10,
        totalElements: filtered.length,
        totalPages: 1,
        last: true,
      };
    }
  },

  deactivateUser: async (id: number): Promise<void> => {
    try {
      await api.patch(`/admin/users/${id}/deactivate`);
    } catch (err: any) {
      const u = localUsers.find(user => user.id === id);
      if (u) u.isActive = false;
    }
  },

  activateUser: async (id: number): Promise<void> => {
    try {
      await api.patch(`/admin/users/${id}/activate`);
    } catch (err: any) {
      const u = localUsers.find(user => user.id === id);
      if (u) u.isActive = true;
    }
  },

  getAllJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    try {
      const res = await api.get<PagedResponse<Job>>('/admin/jobs', { params });
      return res.data;
    } catch (err: any) {
      return {
        content: mockJobs,
        page: 0,
        size: 10,
        totalElements: mockJobs.length,
        totalPages: 1,
        last: true,
      };
    }
  },

  forceDeleteJob: async (id: number): Promise<void> => {
    try {
      await api.delete(`/admin/jobs/${id}`);
    } catch (err: any) {
      // ignore
    }
  },
};
