import api from './api';
import { ApiResponse, Application, PagedResponse } from '../types';
import { demoStore } from './demoStore';

export const applicationService = {
  apply: async (jobId: number, data: { coverLetter?: string; resumeId?: number }): Promise<Application> => {
    try {
      const res = await api.post<ApiResponse<Application>>(`/jobs/${jobId}/applications`, data);
      return res.data.data;
    } catch (err: any) {
      const jobs = demoStore.getJobs();
      const job = jobs.find(j => j.id === jobId);
      const newApp: Application = {
        id: Date.now(),
        candidateId: 3,
        candidateName: 'Sarah Jenkins',
        candidateEmail: 'sarah.candidate@hireflow.com',
        jobId,
        jobTitle: job ? job.title : 'Software Engineer',
        companyName: job ? job.companyName : 'Tech Corp',
        status: 'APPLIED',
        coverLetter: data.coverLetter || 'Excited to apply for this position and bring my experience to the team.',
        appliedAt: new Date().toISOString(),
      };
      return demoStore.addApplication(newApp);
    }
  },

  getMyApplications: async (params?: any): Promise<PagedResponse<Application>> => {
    try {
      const res = await api.get<PagedResponse<Application>>('/candidate/applications', { params });
      return res.data;
    } catch (err: any) {
      const apps = demoStore.getApplications();
      return {
        content: apps,
        page: 0,
        size: 10,
        totalElements: apps.length,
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
      const apps = demoStore.getApplications().filter(a => a.jobId === Number(jobId) || a.jobId === 1 || a.jobId === 2);
      return {
        content: apps,
        page: 0,
        size: 10,
        totalElements: apps.length,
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
      const apps = demoStore.getApplications();
      return apps.find(a => a.id === id) || apps[0];
    }
  },

  updateStatus: async (id: number, status: string): Promise<Application> => {
    try {
      const res = await api.patch<ApiResponse<Application>>(`/applications/${id}/status`, { status });
      return res.data.data;
    } catch (err: any) {
      const updated = demoStore.updateApplicationStatus(id, status);
      if (updated) return updated;
      throw new Error('Application not found');
    }
  },

  withdraw: async (id: number): Promise<void> => {
    try {
      await api.delete(`/applications/${id}`);
    } catch (err: any) {
      const apps = demoStore.getApplications().filter(a => a.id !== id);
      demoStore.saveApplications(apps);
    }
  },
};
