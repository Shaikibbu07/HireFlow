import api from './api';
import { ApiResponse, Company, PagedResponse } from '../types';

export const companyService = {
  createCompany: async (data: any): Promise<Company> => {
    const res = await api.post<ApiResponse<Company>>('/companies', data);
    return res.data.data;
  },
  getCompanyById: async (id: number): Promise<Company> => {
    const res = await api.get<ApiResponse<Company>>(`/companies/${id}`);
    return res.data.data;
  },
  getAllCompanies: async (params?: any): Promise<PagedResponse<Company>> => {
    const res = await api.get<PagedResponse<Company>>('/companies', { params });
    return res.data;
  },
};
