import api from './api';
import { ApiResponse, Resume } from '../types';

export const resumeService = {
  uploadResume: async (file: File): Promise<Resume> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post<ApiResponse<Resume>>('/resumes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data;
  },
  getMyResumes: async (): Promise<Resume[]> => {
    const res = await api.get<ApiResponse<Resume[]>>('/resumes');
    return res.data.data;
  },
  deleteResume: async (id: number): Promise<void> => {
    await api.delete(`/resumes/${id}`);
  },
};
