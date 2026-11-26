import api from './api';
import { AdminAnalytics, ApiResponse, RecruiterAnalytics } from '../types';

export const analyticsService = {
  getRecruiterAnalytics: async (): Promise<RecruiterAnalytics> => {
    const res = await api.get<ApiResponse<RecruiterAnalytics>>('/analytics/recruiter');
    return res.data.data;
  },
  getAdminAnalytics: async (): Promise<AdminAnalytics> => {
    const res = await api.get<ApiResponse<AdminAnalytics>>('/analytics/admin');
    return res.data.data;
  },
};
