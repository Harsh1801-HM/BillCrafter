import { apiClient } from './api';
import { ApiResponse, PagedResponse } from '../types/auth';
import { Product, ProductInput } from '../types/product';

export const productService = {
  createProduct: async (businessId: string, data: ProductInput): Promise<Product> => {
    const res = await apiClient.post<ApiResponse<Product>>(
      `/businesses/${businessId}/products`,
      data
    );
    return res.data.data;
  },

  getProducts: async (
    businessId: string,
    params?: { search?: string; page?: number; size?: number; sortBy?: string; sortDir?: string }
  ): Promise<PagedResponse<Product>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<Product>>>(
      `/businesses/${businessId}/products`,
      { params }
    );
    return res.data.data;
  },

  getProductById: async (businessId: string, productId: string): Promise<Product> => {
    const res = await apiClient.get<ApiResponse<Product>>(
      `/businesses/${businessId}/products/${productId}`
    );
    return res.data.data;
  },

  updateProduct: async (
    businessId: string,
    productId: string,
    data: ProductInput
  ): Promise<Product> => {
    const res = await apiClient.put<ApiResponse<Product>>(
      `/businesses/${businessId}/products/${productId}`,
      data
    );
    return res.data.data;
  },

  archiveProduct: async (businessId: string, productId: string): Promise<void> => {
    await apiClient.delete(`/businesses/${businessId}/products/${productId}`);
  },
};
