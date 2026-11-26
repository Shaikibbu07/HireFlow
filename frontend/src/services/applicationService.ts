import api from './api';
import { ApiResponse, Application, PagedResponse } from '../types';
import { mockApplications } from './mockData';

let localApps = [...mockApplications];

export const applicationService = {
  apply: async (jobId: number, data: { coverLetter?: string; resumeId?: number }): Promise<Application> => {
    try {
      const res = await api.post<ApiResponse<Application>>(`/jobs/${jobId}/applications`, data);
      return res.data.data;
    } catch (err: any) {
      const newApp: Application = {
        id: localApps.length + 101,
        candidateId: 3,
        candidateName: 'Sarah Jenkins',
        candidateEmail: 'sarah@example.com',
        jobId,
        jobTitle: 'Senior Java Backend Engineer',
        companyName: 'CloudScale Technologies',
        status: 'APPLIED',
        coverLetter: data.coverLetter,
        appliedAt: new Date().toISOString(),
      };
      localApps.unshift(newApp);
      return newApp;
    }
  },

  getMyApplications: async (params?: any): Promise<PagedResponse<Application>> => {
    try {
      const res = await api.get<PagedResponse<Application>>('/candidate/applications', { params });
      return res.data;
    } catch (err: any) {
      return {
        content: localApps,
        page: 0,
        size: 10,
        totalElements: localApps.length,
        totalPages: 1,
        last: true,
      };
    }
  },

  getJobApplicants: async (jobId: number, params?: any): Promise<PagedResponse<Application>> => {
    try {
      const res = await api.get<PagedResponse<Application>>(`/jobs/${jobId}/applications`, { params });
      return res.data;
    } catch (err: any) {
      return {
        content: localApps,
        page: 0,
        size: 10,
        totalElements: localApps.length,
        totalPages: 1,
        last: true,
      };
    }
  },

  getApplicationById: async (id: number): Promise<Application> => {
    try {
      const res = await api.get<ApiResponse<Application>>(`/applications/${id}`);
      return res.data.data;
    } catch (err: any) {
      return localApps[0];
    }
  },

  updateStatus: async (id: number, status: string): Promise<Application> => {
    try {
      const res = await api.patch<ApiResponse<Application>>(`/applications/${id}/status`, { status });
      return res.data.data;
    } catch (err: any) {
      const idx = localApps.findIndex(a => a.id === id);
      if (idx !== -1) {
        localApps[idx] = { ...localApps[idx], status: status as any };
        return localApps[idx];
      }
      return localApps[0];
    }
  },

  withdraw: async (id: number): Promise<void> => {
    try {
      await api.delete(`/applications/${id}`);
    } catch (err: any) {
      localApps = localApps.filter(a => a.id !== id);
    }
  },
};
