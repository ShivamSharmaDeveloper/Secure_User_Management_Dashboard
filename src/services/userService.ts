import { api } from './api';
import { User } from '../reducers/authReducer';

interface UsersResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

export class UserService {
  async getUsers(page: number = 1, perPage: number = 6): Promise<UsersResponse> {
    return api.get<UsersResponse>(`/users?page=${page}&per_page=${perPage}`);
  }

  async getUserById(id: number): Promise<{ data: User }> {
    return api.get<{ data: User }>(`/users/${id}`);
  }
}

export const userService = new UserService();