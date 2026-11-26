import api from './api';
import { ApiResponse, Company, PagedResponse } from '../types';

let localCompanies: Company[] = [
  { id: 1, name: 'CloudScale Technologies', industry: 'Cloud & DevOps', location: 'San Francisco, CA' },
  { id: 2, name: 'Fintech Nexus', industry: 'Finance & Payments', location: 'New York, NY' },
  { id: 3, name: 'InnoHire Labs', industry: 'HR Tech', location: 'Austin, TX' },
];

export const companyService = {
  createCompany: async (data: any): Promise<Company> => {
    try {
      const res = await api.post<ApiResponse<Company>>('/companies', data);
      return res.data.data;
    } catch (err: any) {
      const newComp: Company = { id: localCompanies.length + 1, ...data };
      localCompanies.push(newComp);
      return newComp;
    }
  },

  getCompanyById: async (id: number): Promise<Company> => {
    try {
      const res = await api.get<ApiResponse<Company>>(`/companies/${id}`);
      return res.data.data;
    } catch (err: any) {
      return localCompanies.find(c => c.id === id) || localCompanies[0];
    }
  },

  getAllCompanies: async (params?: any): Promise<PagedResponse<Company>> => {
    try {
      const res = await api.get<PagedResponse<Company>>('/companies', { params });
      return res.data;
    } catch (err: any) {
      return {
        content: localCompanies,
        page: 0,
        size: 10,
        totalElements: localCompanies.length,
        totalPages: 1,
        last: true,
      };
    }
  },
};
