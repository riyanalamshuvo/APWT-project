import api from '../api';

export interface Admin {
  id: number;
  name: string;
  email: string;
  role: string;
  status?: string;
  department?: string;
  createdAt?: string;
}

export interface AdminProfile {
  id: number;
  bio: string;
  department: string;
  phoneNumber: string;
}

// 5. Fetch all admins with pagination (SSR)
export const getAllAdmins = async (page: number = 1, limit: number = 10) => {
  const response = await api.get(`/admin?page=${page}&limit=${limit}`);
  return response.data;
};

// 6. Fetch active admins (CSR)
export const getActiveAdmins = async (): Promise<Admin[]> => {
  const response = await api.get('/admin/active');
  return response.data;
};

// 7. Search admins by name (CSR)
export const searchAdminsByName = async (name: string): Promise<Admin[]> => {
  const response = await api.get(`/admin/search/by-name?name=${name}`);
  return response.data;
};

// Get single admin
export const getAdminById = async (id: number): Promise<Admin> => {
  const response = await api.get(`/admin/${id}`);
  return response.data;
};

// Create admin (protected)
export const createAdmin = async (data: Partial<Admin>): Promise<Admin> => {
  const response = await api.post('/admin', data);
  return response.data;
};

// Update admin
export const updateAdmin = async (id: number, data: Partial<Admin>): Promise<Admin> => {
  const response = await api.put(`/admin/${id}`, data);
  return response.data;
};

// Delete admin
export const deleteAdmin = async (id: number): Promise<void> => {
  await api.delete(`/admin/${id}`);
};
