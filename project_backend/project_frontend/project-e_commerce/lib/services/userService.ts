import api from '../api';

export interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
  role: string;
  status: string;
  createdAt?: string;
}

// 1. Fetch all users (CSR)
export const getAllUsers = async (): Promise<User[]> => {
  const response = await api.get('/users');
  return response.data;
};

// 2. Fetch single user by ID (SSR/CSR)
export const getUserById = async (id: number): Promise<User> => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// 3. Fetch inactive users (CSR)
export const getInactiveUsers = async (): Promise<User[]> => {
  const response = await api.get('/users/inactive');
  return response.data;
};

// 4. Fetch users older than 40 (CSR)
export const getOlderUsers = async (): Promise<User[]> => {
  const response = await api.get('/users/older-than-40');
  return response.data;
};

// Update user
export const updateUser = async (id: number, data: Partial<User>): Promise<User> => {
  const response = await api.put(`/users/${id}`, data);
  return response.data;
};

// Delete user
export const deleteUser = async (id: number): Promise<void> => {
  await api.delete(`/users/${id}`);
};

// Change user status
export const changeUserStatus = async (id: number, status: string): Promise<User> => {
  const response = await api.patch(`/users/${id}/status`, { status });
  return response.data;
};
