import { userReducer, initialState } from './userReducer';

describe('userReducer', () => {
  test('should return the initial state', () => {
    expect(userReducer(undefined, { type: 'UNKNOWN_ACTION' as any })).toEqual(initialState);
  });

  test('should handle FETCH_USERS_SUCCESS', () => {
    const users = [
      { id: 1, email: 'user1@example.com', first_name: 'User', last_name: 'One', avatar: 'avatar1.jpg' },
      { id: 2, email: 'user2@example.com', first_name: 'User', last_name: 'Two', avatar: 'avatar2.jpg' }
    ];
    const pagination = {
      page: 1,
      per_page: 6,
      total: 12,
      total_pages: 2
    };
    const action = { 
      type: 'FETCH_USERS_SUCCESS' as const, 
      payload: { users, pagination } 
    };
    
    const expectedState = {
      ...initialState,
      users,
      pagination,
      loading: false,
      error: null
    };

    expect(userReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle FETCH_USERS_FAILURE', () => {
    const errorMessage = 'Failed to fetch users';
    const action = { type: 'FETCH_USERS_FAILURE' as const, payload: errorMessage };
    
    const expectedState = {
      ...initialState,
      loading: false,
      error: errorMessage
    };

    expect(userReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle FETCH_USERS_REQUEST', () => {
    const action = { type: 'FETCH_USERS_REQUEST' as const };
    
    const expectedState = {
      ...initialState,
      loading: true,
      error: null
    };

    expect(userReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle SET_PAGE', () => {
    const newPage = 2;
    const action = { type: 'SET_PAGE' as const, payload: newPage };
    
    const expectedState = {
      ...initialState,
      pagination: {
        ...initialState.pagination,
        page: newPage
      }
    };

    expect(userReducer(initialState, action)).toEqual(expectedState);
  });
});