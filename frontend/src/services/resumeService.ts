import api from './api';
import { ApiResponse, Resume } from '../types';

let localResumes: Resume[] = [
  {
    id: 1,
    fileName: 'Sarah_Jenkins_Resume_2026.pdf',
    fileType: 'application/pdf',
    fileSize: 245000,
    uploadedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
];

export const resumeService = {
  uploadResume: async (file: File): Promise<Resume> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await api.post<ApiResponse<Resume>>('/resumes', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data.data;
    } catch (err: any) {
      const newResume: Resume = {
        id: localResumes.length + 1,
        fileName: file.name,
        fileType: file.type || 'application/pdf',
        fileSize: file.size,
        uploadedAt: new Date().toISOString(),
      };
      localResumes.push(newResume);
      return newResume;
    }
  },

  getMyResumes: async (): Promise<Resume[]> => {
    try {
      const res = await api.get<ApiResponse<Resume[]>>('/resumes');
      return res.data.data;
    } catch (err: any) {
      return localResumes;
    }
  },

  deleteResume: async (id: number): Promise<void> => {
    try {
      await api.delete(`/resumes/${id}`);
    } catch (err: any) {
      localResumes = localResumes.filter(r => r.id !== id);
    }
  },
};
