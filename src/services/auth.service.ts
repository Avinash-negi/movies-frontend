import apiClient from '../utils/api';
import { LoginCredentials, AuthResponse } from '@/types/user';

export interface RegisterCredentials {
  email: string;
  password: string;
  name?: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
      return response.data;
    } catch (error: any) {
      // Extract error message from various possible formats
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message || 
                          'Invalid email or password';
      
      // Preserve the original error response for proper error handling
      const authError = new Error(errorMessage);
      (authError as any).response = error.response;
      throw authError;
    }
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/register', credentials);
      return response.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 
                         error.response?.data?.error || 
                         error.message || 
                         'Registration failed';
      
      // Preserve the original error response for proper error handling
      const authError = new Error(errorMessage);
      (authError as any).response = error.response;
      throw authError;
    }
  }
}

export const authService = new AuthService();

