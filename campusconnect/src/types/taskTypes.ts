export interface TaskDetail {
  id: number;
  title: string;
  description: string | null;
  status: string;
  reward: number;
  createdAt: string | null;
}

export interface TaskCreatePayload {
  title: string;
  description?: string;
  reward: number;
}

export interface TaskUpdatePayload {
  title: string;
  description?: string;
  reward: number;
  status?: string;
}
