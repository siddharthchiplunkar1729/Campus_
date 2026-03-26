export interface TaskDetail {
  id: number;
  title: string;
  description: string | null;
  status: string;
  reward: number;
  createdAt: string | null;
  category?: string;
  location?: string;
  urgent?: boolean;
  creatorName?: string;
  creatorId?: number;
  creatorRating?: number;
  doerName?: string | null;
  doerId?: number | null;
}

export interface TaskCreatePayload {
  title: string;
  description?: string;
  reward: number;
  category?: string;
  location?: string;
  urgent?: boolean;
}

export interface TaskUpdatePayload {
  title: string;
  description?: string;
  reward: number;
  status?: string;
  category?: string;
  location?: string;
  urgent?: boolean;
}
