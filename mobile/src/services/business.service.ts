import { apiClient } from './api';
import { ApiResponse } from '../types/auth';
import { BusinessProfile, CreateBusinessInput, BusinessSettings } from '../types/business';

export const businessService = {
  createBusiness: async (data: CreateBusinessInput): Promise<BusinessProfile> => {
    const res = await apiClient.post<ApiResponse<BusinessProfile>>('/businesses', data);
    return res.data.data;
  },

  getUserBusinesses: async (): Promise<BusinessProfile[]> => {
    const res = await apiClient.get<ApiResponse<BusinessProfile[]>>('/businesses');
    return res.data.data;
  },

  getBusinessById: async (id: string): Promise<BusinessProfile> => {
    const res = await apiClient.get<ApiResponse<BusinessProfile>>(`/businesses/${id}`);
    return res.data.data;
  },

  updateBusiness: async (id: string, data: Partial<CreateBusinessInput>): Promise<BusinessProfile> => {
    const res = await apiClient.put<ApiResponse<BusinessProfile>>(`/businesses/${id}`, data);
    return res.data.data;
  },

  archiveBusiness: async (id: string): Promise<void> => {
    await apiClient.delete(`/businesses/${id}`);
  },

  updateSettings: async (id: string, settings: Partial<BusinessSettings>): Promise<BusinessSettings> => {
    const res = await apiClient.put<ApiResponse<BusinessSettings>>(`/businesses/${id}/settings`, settings);
    return res.data.data;
  },
};
