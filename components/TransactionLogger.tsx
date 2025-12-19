
import React, { useState } from 'react';
import { Product, Transaction, TransactionType } from '../types';

interface TransactionLoggerProps {
  products: Product[];
  transactions: Transaction[];
  onLogTransaction: (t: Omit<Transaction, 'id' | 'timestamp'>) => void;
}

const TransactionLogger: React.FC<TransactionLoggerProps> = ({ products, transactions, onLogTransaction }) => {
  const [type, setType] = useState<TransactionType>(TransactionType.SALE);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId || quantity <= 0) return;
    
    onLogTransaction({
      productId,
      type,
      quantity,
      note
    });

    // Reset
    setProductId('');
    setQuantity(1);
    setNote('');
  };

  const getProductName = (id: string) => products.find(p => p.id === id)?.name || 'Unknown Product';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Logger Form */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Log Movement</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  type="button"
                  onClick={() => setType(TransactionType.SALE)}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all ${
                    type === TransactionType.SALE ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  Sale (Deduct)
                </button>
                <button 
                  type="button"
                  onClick={() => setType(TransactionType.RECEIPT)}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all ${
                    type === TransactionType.RECEIPT ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  Restock (Add)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Product</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                required
              >
                <option value="">-- Select Product --</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input 
                type="number"
                min="1"
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Note (Optional)</label>
              <textarea 
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Sale ref #, supplier invoice, etc."
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gray-900 text-white rounded-lg font-bold hover:bg-black transition-colors"
            >
              Post Transaction
            </button>
          </form>
        </div>
      </div>

      {/* History List */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">Transaction History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Quantity</th>
                  <th className="px-6 py-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[...transactions].reverse().map(t => (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-xs text-gray-500">
                      {new Date(t.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {getProductName(t.productId)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        t.type === TransactionType.SALE ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                      }`}>
                        {t.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-semibold ${
                        t.type === TransactionType.SALE ? 'text-red-600' : 'text-emerald-600'
                      }`}>
                        {t.type === TransactionType.SALE ? '-' : '+'}{t.quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 italic">
                      {t.note || '-'}
                    </td>
                  </tr>
                ))}
                {transactions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                      No transactions recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionLogger;
