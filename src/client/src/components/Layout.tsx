import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="container">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="text-xl font-semibold text-gray-900">
              Student CRUD Migration
            </Link>
            
            <div className="flex gap-4">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/') 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/students"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/students') || location.pathname.startsWith('/students')
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Students
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;