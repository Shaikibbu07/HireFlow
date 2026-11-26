import api from './api';
import { ApiResponse, CandidateProfile, Education, Experience } from '../types';
import { mockCandidateProfile } from './mockData';

let localProfile = { ...mockCandidateProfile };

export const candidateService = {
  getProfile: async (): Promise<CandidateProfile> => {
    try {
      const res = await api.get<ApiResponse<CandidateProfile>>('/candidate/profile');
      return res.data.data;
    } catch (err: any) {
      return localProfile;
    }
  },

  updateProfile: async (data: any): Promise<CandidateProfile> => {
    try {
      const res = await api.put<ApiResponse<CandidateProfile>>('/candidate/profile', data);
      return res.data.data;
    } catch (err: any) {
      localProfile = { ...localProfile, ...data };
      return localProfile;
    }
  },

  addEducation: async (data: any): Promise<Education> => {
    try {
      const res = await api.post<ApiResponse<Education>>('/candidate/profile/education', data);
      return res.data.data;
    } catch (err: any) {
      const newEdu: Education = { id: Date.now(), ...data };
      localProfile.educations = [...localProfile.educations, newEdu];
      return newEdu;
    }
  },

  updateEducation: async (id: number, data: any): Promise<Education> => {
    try {
      const res = await api.put<ApiResponse<Education>>(`/candidate/profile/education/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      return { id, ...data };
    }
  },

  deleteEducation: async (id: number): Promise<void> => {
    try {
      await api.delete(`/candidate/profile/education/${id}`);
    } catch (err: any) {
      localProfile.educations = localProfile.educations.filter(e => e.id !== id);
    }
  },

  addExperience: async (data: any): Promise<Experience> => {
    try {
      const res = await api.post<ApiResponse<Experience>>('/candidate/profile/experience', data);
      return res.data.data;
    } catch (err: any) {
      const newExp: Experience = { id: Date.now(), ...data };
      localProfile.experiences = [...localProfile.experiences, newExp];
      return newExp;
    }
  },

  updateExperience: async (id: number, data: any): Promise<Experience> => {
    try {
      const res = await api.put<ApiResponse<Experience>>(`/candidate/profile/experience/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      return { id, ...data };
    }
  },

  deleteExperience: async (id: number): Promise<void> => {
    try {
      await api.delete(`/candidate/profile/experience/${id}`);
    } catch (err: any) {
      localProfile.experiences = localProfile.experiences.filter(e => e.id !== id);
    }
  },

  updateSkills: async (skills: string[]): Promise<CandidateProfile> => {
    try {
      const res = await api.put<ApiResponse<CandidateProfile>>('/candidate/profile/skills', skills);
      return res.data.data;
    } catch (err: any) {
      localProfile.skills = skills;
      return localProfile;
    }
  },
};
