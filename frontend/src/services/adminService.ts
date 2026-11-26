import api from './api';
import { Job, PagedResponse, User } from '../types';

export const adminService = {
  getUsers: async (params?: any): Promise<PagedResponse<User>> => {
    const res = await api.get<PagedResponse<User>>('/admin/users', { params });
    return res.data;
  },
  deactivateUser: async (id: number): Promise<void> => {
    await api.patch(`/admin/users/${id}/deactivate`);
  },
  activateUser: async (id: number): Promise<void> => {
    await api.patch(`/admin/users/${id}/activate`);
  },
  getAllJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    const res = await api.get<PagedResponse<Job>>('/admin/jobs', { params });
    return res.data;
  },
  forceDeleteJob: async (id: number): Promise<void> => {
    await api.delete(`/admin/jobs/${id}`);
  },
};
