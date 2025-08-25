import React, { createContext, useReducer, ReactNode, useEffect, useContext } from 'react';
import { userReducer, initialState, UserState, UserAction } from '../reducers/userReducer';
import { AuthContext } from './AuthContext';

interface UserContextType {
  state: UserState;
  fetchUsers: (page?: number) => Promise<void>;
  setPage: (page: number) => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);
  const authContext = useContext(AuthContext);

  const fetchUsers = async (page = state.pagination.page) => {
    if (!authContext?.state.token) return;

    dispatch({ type: 'FETCH_USERS_REQUEST' });
    
    try {
      const response = await fetch(
        `https://reqres.in/api/users?page=${page}&per_page=${state.pagination.per_page}`,
        {
          headers: {
            'Authorization': `Bearer ${authContext.state.token}`,
            'x-api-key': 'reqres-free-v1'
          },
        }
      );
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      
      dispatch({
        type: 'FETCH_USERS_SUCCESS',
        payload: {
          users: data.data,
          pagination: {
            page: data.page,
            per_page: data.per_page,
            total: data.total,
            total_pages: data.total_pages,
          },
        },
      });
    } catch (error) {
      dispatch({
        type: 'FETCH_USERS_FAILURE',
        payload: error instanceof Error ? error.message : 'Failed to fetch users',
      });
    }
  };

  const setPage = (page: number) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  };

  useEffect(() => {
    if (authContext?.state.isAuthenticated) {
      fetchUsers();
    }
  }, [authContext?.state.isAuthenticated, state.pagination.page]);

  return (
    <UserContext.Provider value={{ state, fetchUsers, setPage }}>
      {children}
    </UserContext.Provider>
  );
};