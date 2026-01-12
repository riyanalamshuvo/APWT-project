import api from '../api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  age?: number;
  role?: string;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

// 8. User authentication - Login (CSR)
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', credentials);
  
  if (response.data.access_token) {
    localStorage.setItem('token', response.data.access_token);
    
    // Only save user if it exists in the response
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
    } else {
      // If no user in response, create a minimal user object
      console.warn('No user data in login response');
    }
  }
  
  return response.data;
};

// Register new user (CSR)
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

// 9. Fetch current user profile (CSR) - Protected route
export const getUserProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data;
};

// Logout
export const logout = (): void => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('token');
};

// Get current user from localStorage
export const getCurrentUser = () => {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('user');
  if (!user || user === 'undefined' || user === 'null') return null;
  try {
    return JSON.parse(user);
  } catch (error) {
    console.error('Failed to parse user from localStorage:', error);
    localStorage.removeItem('user');
    return null;
  }
};
