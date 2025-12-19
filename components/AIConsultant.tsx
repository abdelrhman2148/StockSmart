
import React, { useState } from 'react';
import { Product, Transaction } from '../types';
import { getInventoryInsights } from '../services/geminiService';

interface AIConsultantProps {
  products: Product[];
  transactions: Transaction[];
}

const AIConsultant: React.FC<AIConsultantProps> = ({ products, transactions }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await getInventoryInsights(products, transactions);
    setInsight(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8 rounded-2xl text-white shadow-lg text-center">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fa-solid fa-wand-magic-sparkles text-3xl"></i>
        </div>
        <h2 className="text-3xl font-bold mb-4">Smart Inventory Consultant</h2>
        <p className="text-indigo-100 mb-8 max-w-lg mx-auto">
          Our AI analyzes your stock levels, turnover patterns, and supplier costs to provide actionable restock strategies.
        </p>
        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-3 rounded-xl font-bold transition-all shadow-md disabled:opacity-50 flex items-center space-x-2 mx-auto"
        >
          {loading ? (
            <i className="fa-solid fa-spinner fa-spin"></i>
          ) : (
            <i className="fa-solid fa-brain"></i>
          )}
          <span>{loading ? 'Consulting Gemini...' : 'Analyze My Inventory'}</span>
        </button>
      </div>

      {insight && (
        <div className="bg-white p-8 rounded-2xl border border-indigo-100 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center space-x-3 mb-6 pb-6 border-b border-gray-100">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <i className="fa-solid fa-message-quote"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Gemini's Recommendations</h3>
          </div>
          
          <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
            {insight}
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-gray-400 italic">
            Note: These insights are AI-generated based on current snapshots and should be verified before making large purchasing decisions.
          </div>
        </div>
      )}
    </div>
  );
};

export default AIConsultant;
