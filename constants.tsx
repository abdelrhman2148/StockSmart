
import { Product, Transaction, TransactionType } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Standard Hammer 16oz',
    sku: 'HAM-001',
    category: 'Tools',
    currentStock: 12,
    reorderThreshold: 5,
    unitCost: 8.50,
    unitPrice: 15.99,
    supplier: 'HardGoods Wholesale',
    description: 'Forged steel head hammer with ergonomic grip.'
  },
  {
    id: '2',
    name: 'Philips Screwdriver Set',
    sku: 'SCR-042',
    category: 'Tools',
    currentStock: 3,
    reorderThreshold: 10,
    unitCost: 12.00,
    unitPrice: 24.50,
    supplier: 'HardGoods Wholesale'
  },
  {
    id: '3',
    name: 'Cotton T-Shirt (White, Large)',
    sku: 'TSH-WHT-LG',
    category: 'Apparel',
    currentStock: 25,
    reorderThreshold: 15,
    unitCost: 4.25,
    unitPrice: 12.00,
    supplier: 'TrendFabrics'
  },
  {
    id: '4',
    name: 'LED Light Bulbs (4-Pack)',
    sku: 'LED-004',
    category: 'Electrical',
    currentStock: 0,
    reorderThreshold: 20,
    unitCost: 6.50,
    unitPrice: 14.99,
    supplier: 'ElectroSupply'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    productId: '1',
    type: TransactionType.RECEIPT,
    quantity: 12,
    timestamp: Date.now() - 86400000 * 2,
    note: 'Initial Stock'
  }
];
