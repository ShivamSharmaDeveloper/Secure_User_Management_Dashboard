import { authReducer, initialState } from './authReducer';

describe('authReducer', () => {
  test('should return the initial state', () => {
    expect(authReducer(undefined, { type: 'UNKNOWN_ACTION' as any })).toEqual(initialState);
  });

  test('should handle LOGIN_SUCCESS', () => {
    const user = { id: 1, email: 'test@example.com' };
    const token = 'token123';
    const action = { type: 'LOGIN_SUCCESS' as const, payload: { user, token } };
    const expectedState = {
      ...initialState,
      user,
      token,
      isAuthenticated: true,
      loading: false,
      error: null
    };

    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle LOGIN_REQUEST', () => {
    const action = { type: 'LOGIN_REQUEST' as const };
    const expectedState = {
      ...initialState,
      loading: true,
      error: null
    };

    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle LOGIN_FAILURE', () => {
    const errorMessage = 'Invalid credentials';
    const action = { type: 'LOGIN_FAILURE' as const, payload: errorMessage };
    const expectedState = {
      ...initialState,
      loading: false,
      error: errorMessage
    };

    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle LOGOUT', () => {
    // Start with authenticated state
    const authenticatedState = {
      ...initialState,
      user: { id: 1, email: 'test@example.com', token: 'token123' },
      isAuthenticated: true
    };
    
    const action = { type: 'LOGOUT' as const };
    
    // After logout, should return to initial state
    expect(authReducer(authenticatedState, action)).toEqual(initialState);
  });

  test('should handle REGISTER_REQUEST', () => {
    const action = { type: 'REGISTER_REQUEST' as const };
    const expectedState = {
      ...initialState,
      loading: true,
      error: null
    };

    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle REGISTER_SUCCESS', () => {
    const action = { type: 'REGISTER_SUCCESS' as const };
    const expectedState = {
      ...initialState,
      loading: false,
      error: null
    };

    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  test('should handle REGISTER_FAILURE', () => {
    const errorMessage = 'Registration failed';
    const action = { type: 'REGISTER_FAILURE' as const, payload: errorMessage };
    const expectedState = {
      ...initialState,
      loading: false,
      error: errorMessage
    };

    expect(authReducer(initialState, action)).toEqual(expectedState);
  });
});