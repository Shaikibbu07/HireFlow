import api from './api';
import { ApiResponse, Job, JobRequest, PagedResponse } from '../types';
import { demoStore } from './demoStore';

export const jobService = {
  searchJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    try {
      const res = await api.get<PagedResponse<Job>>('/jobs', { params });
      return res.data;
    } catch (err: any) {
      let filtered = demoStore.getJobs();
      if (params?.keyword) {
        const kw = params.keyword.toLowerCase();
        filtered = filtered.filter(j =>
          j.title.toLowerCase().includes(kw) ||
          j.description.toLowerCase().includes(kw) ||
          j.requiredSkills.some(s => s.toLowerCase().includes(kw))
        );
      }
      if (params?.location) {
        const loc = params.location.toLowerCase();
        filtered = filtered.filter(j => j.location.toLowerCase().includes(loc));
      }
      if (params?.employmentType) {
        filtered = filtered.filter(j => j.employmentType === params.employmentType);
      }

      return {
        content: filtered,
        page: params?.page || 0,
        size: params?.size || 10,
        totalElements: filtered.length,
        totalPages: Math.ceil(filtered.length / (params?.size || 10)) || 1,
        last: true,
      };
    }
  },

  getJobById: async (id: number): Promise<Job> => {
    try {
      const res = await api.get<ApiResponse<Job>>(`/jobs/${id}`);
      return res.data.data;
    } catch (err: any) {
      const jobs = demoStore.getJobs();
      const job = jobs.find(j => j.id === id);
      if (job) return job;
      return jobs[0];
    }
  },

  createJob: async (data: JobRequest): Promise<Job> => {
    try {
      const res = await api.post<ApiResponse<Job>>('/jobs', data);
      return res.data.data;
    } catch (err: any) {
      const newJob: Job = {
        id: Date.now(),
        ...data,
        status: 'OPEN',
        recruiterId: 2,
        recruiterName: 'Alex Turner',
        companyId: 1,
        companyName: 'CloudScale Technologies',
        createdAt: new Date().toISOString(),
      };
      return demoStore.addJob(newJob);
    }
  },

  updateJob: async (id: number, data: Partial<JobRequest>): Promise<Job> => {
    try {
      const res = await api.put<ApiResponse<Job>>(`/jobs/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      const updated = demoStore.updateJob(id, data);
      if (updated) return updated;
      throw new Error('Job not found');
    }
  },

  publishJob: async (id: number): Promise<Job> => {
    try {
      const res = await api.patch<ApiResponse<Job>>(`/jobs/${id}/publish`);
      return res.data.data;
    } catch (err: any) {
      const updated = demoStore.updateJob(id, { status: 'OPEN' });
      return updated!;
    }
  },

  closeJob: async (id: number): Promise<Job> => {
    try {
      const res = await api.patch<ApiResponse<Job>>(`/jobs/${id}/close`);
      return res.data.data;
    } catch (err: any) {
      const updated = demoStore.updateJob(id, { status: 'CLOSED' });
      return updated!;
    }
  },

  updateJobStatus: async (id: number, status: 'DRAFT' | 'OPEN' | 'CLOSED'): Promise<Job> => {
    return jobService.updateJob(id, { status });
  },

  deleteJob: async (id: number): Promise<void> => {
    try {
      await api.delete(`/jobs/${id}`);
    } catch (err: any) {
      const jobs = demoStore.getJobs().filter(j => j.id !== id);
      demoStore.saveJobs(jobs);
    }
  },

  getMyJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    try {
      const res = await api.get<PagedResponse<Job>>('/recruiter/jobs', { params });
      return res.data;
    } catch (err: any) {
      const jobs = demoStore.getJobs().filter(j => j.recruiterId === 2 || j.recruiterId === 1);
      return {
        content: jobs,
        page: 0,
        size: 10,
        totalElements: jobs.length,
        totalPages: 1,
        last: true,
      };
    }
  },
};
