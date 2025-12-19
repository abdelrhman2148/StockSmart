
import React from 'react';
import { Product } from '../types';

interface PurchaseOrdersProps {
  products: Product[];
}

const PurchaseOrders: React.FC<PurchaseOrdersProps> = ({ products }) => {
  const lowStockProducts = products.filter(p => p.currentStock <= p.reorderThreshold);
  
  // Fix: Explicitly type suppliers as string[] to resolve 'unknown' type inference in .map()
  const suppliers: string[] = Array.from(new Set(lowStockProducts.map(p => p.supplier)));

  const exportCSV = (supplier: string) => {
    const supplierProducts = lowStockProducts.filter(p => p.supplier === supplier);
    const headers = ['SKU', 'Product Name', 'Current Stock', 'Threshold', 'Cost', 'Suggested Order'];
    const rows = supplierProducts.map(p => {
      const suggested = Math.max(0, (p.reorderThreshold * 2) - p.currentStock);
      return [p.sku, p.name, p.currentStock, p.reorderThreshold, p.unitCost, suggested];
    });

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `PO_${supplier.replace(/\s+/g, '_')}_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Automated Reorder Wizard</h3>
        <p className="text-sm text-gray-500">We've identified {lowStockProducts.length} items that need restocking across {suppliers.length} suppliers.</p>
      </div>

      {suppliers.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <i className="fa-solid fa-clipboard-check text-4xl text-gray-300 mb-4"></i>
          <p className="text-gray-500 font-medium">All items are sufficiently stocked!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {suppliers.map(supplier => {
            const supplierItems = lowStockProducts.filter(p => p.supplier === supplier);
            const estimatedCost = supplierItems.reduce((sum, p) => {
              const suggested = Math.max(0, (p.reorderThreshold * 2) - p.currentStock);
              return sum + (suggested * p.unitCost);
            }, 0);

            return (
              <div key={supplier} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 bg-gray-50 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{supplier}</h4>
                    <p className="text-sm text-gray-500">{supplierItems.length} items to reorder</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Est. Restock Cost</p>
                      <p className="text-xl font-bold text-indigo-600">${estimatedCost.toFixed(2)}</p>
                    </div>
                    <button 
                      onClick={() => exportCSV(supplier)}
                      className="bg-white border border-gray-300 hover:border-indigo-500 hover:text-indigo-600 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm flex items-center space-x-2"
                    >
                      <i className="fa-solid fa-file-csv"></i>
                      <span>Export PO</span>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="text-[10px] text-gray-400 uppercase tracking-widest bg-white">
                      <tr>
                        <th className="px-6 py-3 border-b">Item</th>
                        <th className="px-6 py-3 border-b">SKU</th>
                        <th className="px-6 py-3 border-b">Current</th>
                        <th className="px-6 py-3 border-b">Target</th>
                        <th className="px-6 py-3 border-b">Suggested Order</th>
                        <th className="px-6 py-3 border-b">Cost EA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {supplierItems.map(p => {
                        const suggested = Math.max(0, (p.reorderThreshold * 2) - p.currentStock);
                        return (
                          <tr key={p.id} className="text-sm">
                            <td className="px-6 py-3 font-medium text-gray-800">{p.name}</td>
                            <td className="px-6 py-3 text-gray-500 font-mono">{p.sku}</td>
                            <td className="px-6 py-3 text-rose-500 font-bold">{p.currentStock}</td>
                            <td className="px-6 py-3 text-gray-600">{p.reorderThreshold * 2}</td>
                            <td className="px-6 py-3 text-indigo-600 font-bold">{suggested}</td>
                            <td className="px-6 py-3 text-gray-500">${p.unitCost.toFixed(2)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PurchaseOrders;
