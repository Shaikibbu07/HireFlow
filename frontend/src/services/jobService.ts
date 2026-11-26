import api from './api';
import { ApiResponse, Job, PagedResponse } from '../types';
import { mockJobs } from './mockData';

let localJobs = [...mockJobs];

export const jobService = {
  searchJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    try {
      const res = await api.get<PagedResponse<Job>>('/jobs', { params });
      return res.data;
    } catch (err: any) {
      // Fallback demo for GitHub Pages
      let filtered = [...localJobs];
      if (params?.keyword) {
        const kw = params.keyword.toLowerCase();
        filtered = filtered.filter(
          j => j.title.toLowerCase().includes(kw) || j.description.toLowerCase().includes(kw)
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
      const found = localJobs.find(j => j.id === id);
      if (found) return found;
      return localJobs[0];
    }
  },

  createJob: async (data: any): Promise<Job> => {
    try {
      const res = await api.post<ApiResponse<Job>>('/jobs', data);
      return res.data.data;
    } catch (err: any) {
      const newJob: Job = {
        id: localJobs.length + 1,
        title: data.title,
        description: data.description,
        location: data.location,
        employmentType: data.employmentType,
        experienceMin: data.experienceMin,
        experienceMax: data.experienceMax,
        salaryMin: data.salaryMin,
        salaryMax: data.salaryMax,
        status: 'DRAFT',
        deadline: data.deadline,
        requiredSkills: data.requiredSkills || [],
        recruiterId: 2,
        recruiterName: 'Alex Turner',
        companyName: 'HireFlow Partner',
        createdAt: new Date().toISOString(),
      };
      localJobs.unshift(newJob);
      return newJob;
    }
  },

  updateJob: async (id: number, data: any): Promise<Job> => {
    try {
      const res = await api.put<ApiResponse<Job>>(`/jobs/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      const idx = localJobs.findIndex(j => j.id === id);
      if (idx !== -1) {
        localJobs[idx] = { ...localJobs[idx], ...data };
        return localJobs[idx];
      }
      return localJobs[0];
    }
  },

  updateJobStatus: async (id: number, status: string): Promise<Job> => {
    try {
      const res = await api.patch<ApiResponse<Job>>(`/jobs/${id}/status`, { status });
      return res.data.data;
    } catch (err: any) {
      const idx = localJobs.findIndex(j => j.id === id);
      if (idx !== -1) {
        localJobs[idx] = { ...localJobs[idx], status: status as any };
        return localJobs[idx];
      }
      return localJobs[0];
    }
  },

  deleteJob: async (id: number): Promise<void> => {
    try {
      await api.delete(`/jobs/${id}`);
    } catch (err: any) {
      localJobs = localJobs.filter(j => j.id !== id);
    }
  },

  getMyJobs: async (params?: any): Promise<PagedResponse<Job>> => {
    try {
      const res = await api.get<PagedResponse<Job>>('/jobs/my-jobs', { params });
      return res.data;
    } catch (err: any) {
      return {
        content: localJobs,
        page: 0,
        size: 10,
        totalElements: localJobs.length,
        totalPages: 1,
        last: true,
      };
    }
  },
};
