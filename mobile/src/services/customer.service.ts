import { apiClient } from './api';
import { ApiResponse, PagedResponse } from '../types/auth';
import { Customer, CustomerInput } from '../types/customer';

export const customerService = {
  createCustomer: async (businessId: string, data: CustomerInput): Promise<Customer> => {
    const res = await apiClient.post<ApiResponse<Customer>>(
      `/businesses/${businessId}/customers`,
      data
    );
    return res.data.data;
  },

  getCustomers: async (
    businessId: string,
    params?: { search?: string; page?: number; size?: number; sortBy?: string; sortDir?: string }
  ): Promise<PagedResponse<Customer>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<Customer>>>(
      `/businesses/${businessId}/customers`,
      { params }
    );
    return res.data.data;
  },

  getCustomerById: async (businessId: string, customerId: string): Promise<Customer> => {
    const res = await apiClient.get<ApiResponse<Customer>>(
      `/businesses/${businessId}/customers/${customerId}`
    );
    return res.data.data;
  },

  updateCustomer: async (
    businessId: string,
    customerId: string,
    data: CustomerInput
  ): Promise<Customer> => {
    const res = await apiClient.put<ApiResponse<Customer>>(
      `/businesses/${businessId}/customers/${customerId}`,
      data
    );
    return res.data.data;
  },

  archiveCustomer: async (businessId: string, customerId: string): Promise<void> => {
    await apiClient.delete(`/businesses/${businessId}/customers/${customerId}`);
  },
};
