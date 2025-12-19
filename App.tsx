
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import InventoryList from './components/InventoryList';
import TransactionLogger from './components/TransactionLogger';
import AIConsultant from './components/AIConsultant';
import PurchaseOrders from './components/PurchaseOrders';
import { Product, Transaction, TransactionType } from './types';
import { INITIAL_PRODUCTS, INITIAL_TRANSACTIONS } from './constants';
import { getFromLocal, saveToLocal } from './utils/storage';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(() => getFromLocal('products', INITIAL_PRODUCTS));
  const [transactions, setTransactions] = useState<Transaction[]>(() => getFromLocal('transactions', INITIAL_TRANSACTIONS));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Persistence
  useEffect(() => {
    saveToLocal('products', products);
  }, [products]);

  useEffect(() => {
    saveToLocal('transactions', transactions);
  }, [transactions]);

  const handleAddOrUpdateProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: any = Object.fromEntries(formData.entries());
    
    const newProduct: Product = {
      id: editingProduct?.id || Date.now().toString(),
      name: data.name,
      sku: data.sku,
      category: data.category,
      supplier: data.supplier,
      currentStock: parseInt(data.currentStock),
      reorderThreshold: parseInt(data.reorderThreshold),
      unitCost: parseFloat(data.unitCost),
      unitPrice: parseFloat(data.unitPrice),
      description: data.description,
    };

    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? newProduct : p));
    } else {
      setProducts(prev => [...prev, newProduct]);
    }
    
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setTransactions(prev => prev.filter(t => t.productId !== id));
  };

  const handleLogTransaction = (t: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTransaction: Transaction = {
      ...t,
      id: `t-${Date.now()}`,
      timestamp: Date.now(),
    };

    setTransactions(prev => [...prev, newTransaction]);

    // Update stock
    setProducts(prev => prev.map(p => {
      if (p.id === t.productId) {
        const adjustment = t.type === TransactionType.SALE ? -t.quantity : t.quantity;
        return { ...p, currentStock: Math.max(0, p.currentStock + adjustment) };
      }
      return p;
    }));
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard products={products} />} />
          <Route path="/inventory" element={
            <InventoryList 
              products={products} 
              onAddProduct={() => { setEditingProduct(null); setIsModalOpen(true); }}
              onEditProduct={(p) => { setEditingProduct(p); setIsModalOpen(true); }}
              onDeleteProduct={handleDeleteProduct}
            />
          } />
          <Route path="/transactions" element={
            <TransactionLogger 
              products={products} 
              transactions={transactions} 
              onLogTransaction={handleLogTransaction}
            />
          } />
          <Route path="/reorder" element={<PurchaseOrders products={products} />} />
          <Route path="/ai-insights" element={<AIConsultant products={products} transactions={transactions} />} />
        </Routes>

        {/* Product Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-800">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <i className="fa-solid fa-xmark text-lg"></i>
                </button>
              </div>
              <form onSubmit={handleAddOrUpdateProduct} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                    <input name="name" defaultValue={editingProduct?.name} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
                    <input name="sku" defaultValue={editingProduct?.sku} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <input name="category" defaultValue={editingProduct?.category} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
                    <input name="supplier" defaultValue={editingProduct?.supplier} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Stock</label>
                    <input type="number" name="currentStock" defaultValue={editingProduct?.currentStock ?? 0} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reorder Point</label>
                    <input type="number" name="reorderThreshold" defaultValue={editingProduct?.reorderThreshold ?? 10} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Unit Cost ($)</label>
                    <input type="number" step="0.01" name="unitCost" defaultValue={editingProduct?.unitCost ?? 0} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Retail Price ($)</label>
                    <input type="number" step="0.01" name="unitPrice" defaultValue={editingProduct?.unitPrice ?? 0} required className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                  <textarea name="description" defaultValue={editingProduct?.description} rows={2} className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-end space-x-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-50 transition-colors">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">Save Product</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </Layout>
    </Router>
  );
};

export default App;
