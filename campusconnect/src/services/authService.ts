import api from './api';

export interface AuthResponse {
  token: string;
  role: string;
  name: string;
  userId: number;
}

export const loginUser = async (email: string, password: string, role: string): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/login', { email, password, role });
  return response.data;
};

export interface RegisterData {
  name: string;
  email: string;
  mobile: string;
  password: string;
  branch: string;
  year: string;
}

export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/signup', data);
  return response.data;
};
