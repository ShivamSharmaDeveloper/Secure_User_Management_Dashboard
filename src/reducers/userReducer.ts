import { User } from './authReducer';

export interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

export type UserAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: { users: User[]; pagination: UserState['pagination'] } }
  | { type: 'FETCH_USERS_FAILURE'; payload: string }
  | { type: 'SET_PAGE'; payload: number };

export const initialState: UserState = {
  users: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    per_page: 6,
    total: 0,
    total_pages: 0,
  },
};

export const userReducer = (state: UserState = initialState, action: UserAction): UserState => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'FETCH_USERS_SUCCESS':
      return {
        ...state,
        users: action.payload.users,
        pagination: action.payload.pagination,
        loading: false,
        error: null,
      };
    case 'FETCH_USERS_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'SET_PAGE':
      return {
        ...state,
        pagination: {
          ...state.pagination,
          page: action.payload,
        },
      };
    default:
      return state;
  }
};