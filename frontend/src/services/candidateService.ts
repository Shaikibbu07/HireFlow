import api from './api';
import { ApiResponse, CandidateProfile, Education, Experience } from '../types';

export const candidateService = {
  getProfile: async (): Promise<CandidateProfile> => {
    const res = await api.get<ApiResponse<CandidateProfile>>('/candidate/profile');
    return res.data.data;
  },
  updateProfile: async (data: any): Promise<CandidateProfile> => {
    const res = await api.put<ApiResponse<CandidateProfile>>('/candidate/profile', data);
    return res.data.data;
  },
  addEducation: async (data: any): Promise<Education> => {
    const res = await api.post<ApiResponse<Education>>('/candidate/profile/education', data);
    return res.data.data;
  },
  updateEducation: async (id: number, data: any): Promise<Education> => {
    const res = await api.put<ApiResponse<Education>>(`/candidate/profile/education/${id}`, data);
    return res.data.data;
  },
  deleteEducation: async (id: number): Promise<void> => {
    await api.delete(`/candidate/profile/education/${id}`);
  },
  addExperience: async (data: any): Promise<Experience> => {
    const res = await api.post<ApiResponse<Experience>>('/candidate/profile/experience', data);
    return res.data.data;
  },
  updateExperience: async (id: number, data: any): Promise<Experience> => {
    const res = await api.put<ApiResponse<Experience>>(`/candidate/profile/experience/${id}`, data);
    return res.data.data;
  },
  deleteExperience: async (id: number): Promise<void> => {
    await api.delete(`/candidate/profile/experience/${id}`);
  },
  updateSkills: async (skills: string[]): Promise<CandidateProfile> => {
    const res = await api.put<ApiResponse<CandidateProfile>>('/candidate/profile/skills', skills);
    return res.data.data;
  },
};
