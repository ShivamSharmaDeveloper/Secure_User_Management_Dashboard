import React, { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { useUsers } from '../hooks/useUsers';
import { useAuth } from '../hooks/useAuth';

export const Dashboard: React.FC = () => {
  const { state: userState, fetchUsers, setPage } = useUsers();
  const { state: authState } = useAuth();

  useEffect(() => {
    if (authState.isAuthenticated) {
      fetchUsers();
    }
  }, [authState.isAuthenticated]);

  const handlePageChange = (page: number) => {
    setPage(page);
    fetchUsers(page);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-2xl font-semibold text-gray-900 mb-6">User Management Dashboard</h1>
          
          {userState.loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : userState.error ? (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
              {userState.error}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {userState.users.map((user) => (
                  <div key={user.id} className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        {user.avatar && (
                          <div className="flex-shrink-0 mr-3">
                            <img className="h-16 w-16 rounded-full" src={user.avatar} alt={user.first_name} />
                          </div>
                        )}
                        <div>
                          <h3 className="text-lg leading-6 font-medium text-gray-900">
                            {user.first_name} {user.last_name}
                          </h3>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                      <Button variant="secondary" fullWidth>
                        View Profile
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {userState.pagination.total_pages > 1 && (
                <div className="flex justify-center mt-8">
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <Button
                      className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                      onClick={() => handlePageChange(Math.max(1, userState.pagination.page - 1))}
                      disabled={userState.pagination.page === 1}
                    >
                      Previous
                    </Button>
                    
                    {Array.from({ length: userState.pagination.total_pages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        className={`relative inline-flex items-center px-4 py-2 border ${userState.pagination.page === page ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'}`}
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </Button>
                    ))}
                    
                    <Button
                      className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                      onClick={() => handlePageChange(Math.min(userState.pagination.total_pages, userState.pagination.page + 1))}
                      disabled={userState.pagination.page === userState.pagination.total_pages}
                    >
                      Next
                    </Button>
                  </nav>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};