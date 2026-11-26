export interface Product {
  id: string;
  businessId: string;
  name: string;
  sku: string;
  description?: string;
  hsnSac?: string;
  unit: string;
  sellingPrice: number;
  taxRate: number;
  stockQuantity?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  sku: string;
  description?: string;
  hsnSac?: string;
  unit: string;
  sellingPrice: number;
  taxRate: number;
  stockQuantity?: number;
}
