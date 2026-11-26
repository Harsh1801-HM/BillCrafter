import { apiClient } from './api';
import { ApiResponse } from '../types/auth';
import { DashboardMetrics } from '../types/dashboard';

export const dashboardService = {
  getDashboardMetrics: async (businessId: string): Promise<DashboardMetrics> => {
    const res = await apiClient.get<ApiResponse<DashboardMetrics>>(
      `/businesses/${businessId}/dashboard`
    );
    return res.data.data;
  },
};
