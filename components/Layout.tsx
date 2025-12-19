
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: 'fa-chart-pie' },
    { path: '/inventory', label: 'Inventory', icon: 'fa-boxes-stacked' },
    { path: '/transactions', label: 'Transactions', icon: 'fa-exchange-alt' },
    { path: '/reorder', label: 'Reorder List', icon: 'fa-shopping-cart' },
    { path: '/ai-insights', label: 'AI Insights', icon: 'fa-wand-magic-sparkles' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 text-white flex-shrink-0 flex flex-col">
        <div className="p-6 flex items-center space-x-3">
          <div className="bg-white p-1.5 rounded-lg">
            <i className="fa-solid fa-box-open text-indigo-900 text-xl"></i>
          </div>
          <span className="text-xl font-bold tracking-tight">StockSmart</span>
        </div>
        
        <nav className="mt-6 flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-indigo-800 text-white font-medium shadow-sm' 
                    : 'text-indigo-200 hover:bg-indigo-800/50 hover:text-white'
                }`}
              >
                <i className={`fa-solid ${item.icon} w-5`}></i>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-indigo-800">
          <div className="flex items-center space-x-3 px-4 py-3 text-indigo-300">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
              JD
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Store Admin</p>
              <p className="text-xs truncate">Main Street Shop</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">
          <h1 className="text-lg font-semibold text-gray-800">
            {navItems.find(item => item.path === location.pathname)?.label || 'Page'}
          </h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <i className="fa-regular fa-bell"></i>
            </button>
            <div className="h-8 w-px bg-gray-200"></div>
            <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
              <i className="fa-solid fa-gear"></i>
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
