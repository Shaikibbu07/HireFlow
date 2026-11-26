import api from './api';
import { ApiResponse, Interview, PagedResponse } from '../types';

let localInterviews: Interview[] = [
  {
    id: 1,
    applicationId: 102,
    candidateName: 'Sarah Jenkins',
    candidateEmail: 'sarah@example.com',
    jobTitle: 'React & TypeScript Frontend Developer',
    companyName: 'Fintech Nexus',
    scheduledAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
    interviewType: 'VIDEO',
    meetingLink: 'https://meet.google.com/demo-hireflow',
    interviewerId: 2,
    interviewerName: 'Alex Turner',
    result: 'PENDING',
    createdAt: new Date().toISOString(),
  },
];

export const interviewService = {
  schedule: async (data: any): Promise<Interview> => {
    try {
      const res = await api.post<ApiResponse<Interview>>('/interviews', data);
      return res.data.data;
    } catch (err: any) {
      const newInterview: Interview = {
        id: localInterviews.length + 1,
        applicationId: data.applicationId,
        candidateName: 'Applicant',
        candidateEmail: 'candidate@example.com',
        jobTitle: 'Job Opening',
        scheduledAt: data.scheduledAt,
        interviewType: data.interviewType,
        meetingLink: data.meetingLink || 'https://meet.google.com/demo-hireflow',
        interviewerId: 2,
        interviewerName: 'Alex Turner',
        result: 'PENDING',
        createdAt: new Date().toISOString(),
      };
      localInterviews.push(newInterview);
      return newInterview;
    }
  },

  getInterviews: async (params?: any): Promise<PagedResponse<Interview>> => {
    try {
      const res = await api.get<PagedResponse<Interview>>('/interviews', { params });
      return res.data;
    } catch (err: any) {
      return {
        content: localInterviews,
        page: 0,
        size: 10,
        totalElements: localInterviews.length,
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
      return localInterviews[0];
    }
  },

  reschedule: async (id: number, data: any): Promise<Interview> => {
    try {
      const res = await api.put<ApiResponse<Interview>>(`/interviews/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      const idx = localInterviews.findIndex(i => i.id === id);
      if (idx !== -1) {
        localInterviews[idx] = { ...localInterviews[idx], ...data };
        return localInterviews[idx];
      }
      return localInterviews[0];
    }
  },

  addFeedback: async (id: number, data: { feedback?: string; result: string }): Promise<Interview> => {
    try {
      const res = await api.patch<ApiResponse<Interview>>(`/interviews/${id}/feedback`, data);
      return res.data.data;
    } catch (err: any) {
      const idx = localInterviews.findIndex(i => i.id === id);
      if (idx !== -1) {
        localInterviews[idx] = {
          ...localInterviews[idx],
          feedback: data.feedback,
          result: data.result as any,
        };
        return localInterviews[idx];
      }
      return localInterviews[0];
    }
  },
};
