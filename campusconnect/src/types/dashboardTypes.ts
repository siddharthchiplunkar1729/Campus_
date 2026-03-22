export interface TaskSummary {
  id: number;
  title: string;
  status: string;
  reward: number;
  createdAt: string;
}

export interface Notification {
  id: number;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface DashboardData {
  karmaPoints: number;
  completedTasksCount: number;
  averageRating: number;
  recentPostedTasks: TaskSummary[];
  recentAcceptedTasks: TaskSummary[];
  recentNotifications: Notification[];
}
