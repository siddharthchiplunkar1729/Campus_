import api from './api';
import type { TaskCreatePayload, TaskDetail, TaskUpdatePayload } from '../types/taskTypes';

export const fetchMyTasks = async (): Promise<TaskDetail[]> => {
  const { data } = await api.get<TaskDetail[]>('/tasks/mine');
  return data;
};

export const fetchAcceptedTasks = async (): Promise<TaskDetail[]> => {
  const { data } = await api.get<TaskDetail[]>('/tasks/accepted');
  return data;
};

export const createTask = async (payload: TaskCreatePayload): Promise<TaskDetail> => {
  const { data } = await api.post<TaskDetail>('/tasks', payload);
  return data;
};

export const updateTask = async (id: number, payload: TaskUpdatePayload): Promise<TaskDetail> => {
  const { data } = await api.put<TaskDetail>(`/tasks/${id}`, payload);
  return data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};
