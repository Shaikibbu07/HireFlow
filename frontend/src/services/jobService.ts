import api from './api';
import { ApiResponse, Job, PagedResponse } from '../types';

export const jobService = {
  searchJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    const res = await api.get<PagedResponse<Job>>('/jobs', { params });
    return res.data;
  },
  getJobById: async (id: number): Promise<Job> => {
    const res = await api.get<ApiResponse<Job>>(`/jobs/${id}`);
    return res.data.data;
  },
  createJob: async (data: any): Promise<Job> => {
    const res = await api.post<ApiResponse<Job>>('/jobs', data);
    return res.data.data;
  },
  updateJob: async (id: number, data: any): Promise<Job> => {
    const res = await api.put<ApiResponse<Job>>(`/jobs/${id}`, data);
    return res.data.data;
  },
  updateJobStatus: async (id: number, status: string): Promise<Job> => {
    const res = await api.patch<ApiResponse<Job>>(`/jobs/${id}/status`, { status });
    return res.data.data;
  },
  deleteJob: async (id: number): Promise<void> => {
    await api.delete(`/jobs/${id}`);
  },
  getMyJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    const res = await api.get<PagedResponse<Job>>('/jobs/my-jobs', { params });
    return res.data;
  },
};
