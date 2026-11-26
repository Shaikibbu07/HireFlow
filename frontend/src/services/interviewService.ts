import api from './api';
import { ApiResponse, Interview, PagedResponse } from '../types';

export const interviewService = {
  schedule: async (data: any): Promise<Interview> => {
    const res = await api.post<ApiResponse<Interview>>('/interviews', data);
    return res.data.data;
  },
  getInterviews: async (params?: any): Promise<PagedResponse<Interview>> => {
    const res = await api.get<PagedResponse<Interview>>('/interviews', { params });
    return res.data;
  },
  getInterviewById: async (id: number): Promise<Interview> => {
    const res = await api.get<ApiResponse<Interview>>(`/interviews/${id}`);
    return res.data.data;
  },
  reschedule: async (id: number, data: any): Promise<Interview> => {
    const res = await api.put<ApiResponse<Interview>>(`/interviews/${id}`, data);
    return res.data.data;
  },
  addFeedback: async (id: number, data: { feedback?: string; result: string }): Promise<Interview> => {
    const res = await api.patch<ApiResponse<Interview>>(`/interviews/${id}/feedback`, data);
    return res.data.data;
  },
};
