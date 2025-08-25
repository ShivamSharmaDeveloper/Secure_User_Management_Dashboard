import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const { state, logout } = useAuth();

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-blue-600">User Dashboard</h1>
            </div>
          </div>
          <div className="flex items-center">
            {state.isAuthenticated && state.user && (
              <div className="flex items-center">
                <span className="mr-4 text-gray-700">
                  Welcome, {state.user.first_name || state.user.email}
                </span>
                <Button 
                  variant="secondary" 
                  onClick={logout}
                >
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};