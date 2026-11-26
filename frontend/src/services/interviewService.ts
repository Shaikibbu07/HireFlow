import api from './api';
import { ApiResponse, Interview, PagedResponse } from '../types';
import { demoStore } from './demoStore';

export const interviewService = {
  schedule: async (data: any): Promise<Interview> => {
    try {
      const res = await api.post<ApiResponse<Interview>>('/interviews', data);
      return res.data.data;
    } catch (err: any) {
      const apps = demoStore.getApplications();
      const app = apps.find(a => a.id === data.applicationId);
      const newInterview: Interview = {
        id: Date.now(),
        applicationId: data.applicationId,
        candidateName: app?.candidateName || 'Sarah Jenkins',
        candidateEmail: app?.candidateEmail || 'sarah.candidate@hireflow.com',
        jobTitle: app?.jobTitle || 'Senior Software Engineer',
        companyName: app?.companyName || 'CloudScale Technologies',
        scheduledAt: data.scheduledAt,
        interviewType: data.interviewType,
        meetingLink: data.meetingLink || 'https://meet.google.com/hfw-demo-live',
        interviewerId: 2,
        interviewerName: 'Alex Turner',
        result: 'PENDING',
        createdAt: new Date().toISOString(),
      };
      return demoStore.addInterview(newInterview);
    }
  },

  getInterviews: async (params?: any): Promise<PagedResponse<Interview>> => {
    try {
      const res = await api.get<PagedResponse<Interview>>('/interviews', { params });
      return res.data;
    } catch (err: any) {
      const interviews = demoStore.getInterviews();
      return {
        content: interviews,
        page: 0,
        size: 10,
        totalElements: interviews.length,
        totalPages: 1,
        last: true,
      };
    }
  },

  getInterviewById: async (id: number): Promise<Interview> => {
    try {
      const res = await api.get<ApiResponse<Interview>>(`/interviews/${id}`);
      return res.data.data;
    } catch (err: any) {
      const interviews = demoStore.getInterviews();
      return interviews.find(i => i.id === id) || interviews[0];
    }
  },

  reschedule: async (id: number, data: any): Promise<Interview> => {
    try {
      const res = await api.put<ApiResponse<Interview>>(`/interviews/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      const interviews = demoStore.getInterviews();
      const idx = interviews.findIndex(i => i.id === id);
      if (idx !== -1) {
        interviews[idx] = { ...interviews[idx], ...data };
        demoStore.saveInterviews(interviews);
        return interviews[idx];
      }
      throw new Error('Interview not found');
    }
  },

  addFeedback: async (id: number, data: { feedback?: string; result: string }): Promise<Interview> => {
    try {
      const res = await api.patch<ApiResponse<Interview>>(`/interviews/${id}/feedback`, data);
      return res.data.data;
    } catch (err: any) {
      const interviews = demoStore.getInterviews();
      const idx = interviews.findIndex(i => i.id === id);
      if (idx !== -1) {
        interviews[idx] = {
          ...interviews[idx],
          feedback: data.feedback,
          result: data.result as any,
        };
        demoStore.saveInterviews(interviews);
        return interviews[idx];
      }
      throw new Error('Interview not found');
    }
  },
};
