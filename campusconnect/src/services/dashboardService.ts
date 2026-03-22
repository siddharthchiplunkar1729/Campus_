import api from './api';
import type { DashboardData } from '../types/dashboardTypes';

export const getDashboardData = async (): Promise<DashboardData> => {
  const response = await api.get<DashboardData>('/dashboard');
  return response.data;
};
