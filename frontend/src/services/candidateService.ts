import api from './api';
import { ApiResponse, CandidateProfile, Education, Experience } from '../types';
import { demoStore } from './demoStore';

export const candidateService = {
  getProfile: async (): Promise<CandidateProfile> => {
    try {
      const res = await api.get<ApiResponse<CandidateProfile>>('/candidate/profile');
      return res.data.data;
    } catch (err: any) {
      return demoStore.getCandidateProfile();
    }
  },

  updateProfile: async (data: any): Promise<CandidateProfile> => {
    try {
      const res = await api.put<ApiResponse<CandidateProfile>>('/candidate/profile', data);
      return res.data.data;
    } catch (err: any) {
      const current = demoStore.getCandidateProfile();
      const updated = { ...current, ...data };
      demoStore.saveCandidateProfile(updated);
      return updated;
    }
  },

  addEducation: async (data: any): Promise<Education> => {
    try {
      const res = await api.post<ApiResponse<Education>>('/candidate/profile/education', data);
      return res.data.data;
    } catch (err: any) {
      const profile = demoStore.getCandidateProfile();
      const newEdu: Education = { id: Date.now(), ...data };
      profile.educations = [...profile.educations, newEdu];
      demoStore.saveCandidateProfile(profile);
      return newEdu;
    }
  },

  updateEducation: async (id: number, data: any): Promise<Education> => {
    try {
      const res = await api.put<ApiResponse<Education>>(`/candidate/profile/education/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      const profile = demoStore.getCandidateProfile();
      profile.educations = profile.educations.map(e => (e.id === id ? { ...e, ...data } : e));
      demoStore.saveCandidateProfile(profile);
      return { id, ...data };
    }
  },

  deleteEducation: async (id: number): Promise<void> => {
    try {
      await api.delete(`/candidate/profile/education/${id}`);
    } catch (err: any) {
      const profile = demoStore.getCandidateProfile();
      profile.educations = profile.educations.filter(e => e.id !== id);
      demoStore.saveCandidateProfile(profile);
    }
  },

  addExperience: async (data: any): Promise<Experience> => {
    try {
      const res = await api.post<ApiResponse<Experience>>('/candidate/profile/experience', data);
      return res.data.data;
    } catch (err: any) {
      const profile = demoStore.getCandidateProfile();
      const newExp: Experience = { id: Date.now(), ...data };
      profile.experiences = [...profile.experiences, newExp];
      demoStore.saveCandidateProfile(profile);
      return newExp;
    }
  },

  updateExperience: async (id: number, data: any): Promise<Experience> => {
    try {
      const res = await api.put<ApiResponse<Experience>>(`/candidate/profile/experience/${id}`, data);
      return res.data.data;
    } catch (err: any) {
      const profile = demoStore.getCandidateProfile();
      profile.experiences = profile.experiences.map(e => (e.id === id ? { ...e, ...data } : e));
      demoStore.saveCandidateProfile(profile);
      return { id, ...data };
    }
  },

  deleteExperience: async (id: number): Promise<void> => {
    try {
      await api.delete(`/candidate/profile/experience/${id}`);
    } catch (err: any) {
      const profile = demoStore.getCandidateProfile();
      profile.experiences = profile.experiences.filter(e => e.id !== id);
      demoStore.saveCandidateProfile(profile);
    }
  },
};
