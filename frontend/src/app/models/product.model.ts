export type ProductStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProductRequest {
  sku: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
}

export interface DashboardSummary {
  totalProducts: number;
  lowStockCount: number;
  outOfStockCount: number;
  inStockCount: number;
  totalInventoryValue: number;
}
