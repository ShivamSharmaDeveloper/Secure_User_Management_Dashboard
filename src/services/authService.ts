import { api } from './api';

interface LoginResponse {
  token: string;
}

interface RegisterResponse {
  id: number;
  token: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  password: string;
}

export class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return api.post<LoginResponse>('/login', credentials);
  }

  async register(userData: RegisterRequest): Promise<RegisterResponse> {
    return api.post<RegisterResponse>('/register', userData);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}

export const authService = new AuthService();