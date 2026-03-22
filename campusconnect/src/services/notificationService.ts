import api from './api';
import type { Notification } from '../types/dashboardTypes';

export const fetchMyNotifications = async (): Promise<Notification[]> => {
  const { data } = await api.get<Notification[]>('/notifications/mine');
  return data;
};
