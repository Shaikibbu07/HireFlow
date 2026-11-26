import api from './api';
import { ApiResponse, Application, PagedResponse } from '../types';

export const applicationService = {
  apply: async (jobId: number, data: { coverLetter?: string; resumeId?: number }): Promise<Application> => {
    const res = await api.post<ApiResponse<Application>>(`/jobs/${jobId}/applications`, data);
    return res.data.data;
  },
  getMyApplications: async (params?: any): Promise<PagedResponse<Application>> => {
    const res = await api.get<PagedResponse<Application>>('/candidate/applications', { params });
    return res.data;
  },
  getJobApplicants: async (jobId: number, params?: any): Promise<PagedResponse<Application>> => {
    const res = await api.get<PagedResponse<Application>>(`/jobs/${jobId}/applications`, { params });
    return res.data;
  },
  getApplicationById: async (id: number): Promise<Application> => {
    const res = await api.get<ApiResponse<Application>>(`/applications/${id}`);
    return res.data.data;
  },
  updateStatus: async (id: number, status: string): Promise<Application> => {
    const res = await api.patch<ApiResponse<Application>>(`/applications/${id}/status`, { status });
    return res.data.data;
  },
  withdraw: async (id: number): Promise<void> => {
    await api.delete(`/applications/${id}`);
  },
};
