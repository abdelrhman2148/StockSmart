
export enum TransactionType {
  SALE = 'SALE',
  RECEIPT = 'RECEIPT',
  ORDER = 'ORDER',
  ADJUSTMENT = 'ADJUSTMENT'
}

export enum StockStatus {
  IN_STOCK = 'IN_STOCK',
  LOW_STOCK = 'LOW_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK'
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  currentStock: number;
  reorderThreshold: number;
  unitCost: number;
  unitPrice: number;
  supplier: string;
  description?: string;
}

export interface Transaction {
  id: string;
  productId: string;
  type: TransactionType;
  quantity: number;
  timestamp: number;
  note?: string;
}

export interface DashboardStats {
  totalValue: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalProducts: number;
}
