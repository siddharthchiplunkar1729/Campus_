import React from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2, Plus } from 'lucide-react';
import axios from 'axios';
import { getDashboardData } from '../services/dashboardService';
import { deleteTask } from '../services/taskService';
import DashboardStats from '../components/dashboard/DashboardStats';
import DashboardNav from '../components/dashboard/DashboardNav';
import TaskList from '../components/dashboard/TaskList';
import NotificationList from '../components/dashboard/NotificationList';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

const Dashboard: React.FC = () => {
  const { logout, setKarmaPoints } = useAuth();
  const queryClient = useQueryClient();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['dashboardData'],
    queryFn: getDashboardData,
  });

  React.useEffect(() => {
    if (data?.karmaPoints !== undefined) {
      setKarmaPoints(data.karmaPoints);
    }
  }, [data?.karmaPoints, setKarmaPoints]);

  const deleteMut = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['dashboardData'] });
      void queryClient.invalidateQueries({ queryKey: ['myTasks'] });
    },
    onError: (e: unknown) => {
      let msg = 'Could not delete task';
      if (axios.isAxiosError(e) && typeof e.response?.data === 'string') msg = e.response.data;
      else if (e instanceof Error) msg = e.message;
      window.alert(msg);
    },
  });

  const handleDeletePosted = (taskId: number) => {
    if (!window.confirm('Delete this open task? This cannot be undone.')) return;
    deleteMut.mutate(taskId);
  };

  if (isLoading) {
    return (
      <AuthLayout
        heading="Your dashboard"
        subheading="Track karma, tasks, and campus activity in one place."
      >
        <div className="auth-card dashboard-card dashboard-loading-card">
          <div className="dashboard-loading-inner">
            <Loader2 className="dashboard-page-spinner" size={40} aria-hidden />
            <p className="dashboard-loading-text">Loading your dashboard…</p>
          </div>
        </div>
      </AuthLayout>
    );
  }

  if (error) {
    return (
      <AuthLayout
        heading="Your dashboard"
        subheading="Track karma, tasks, and campus activity in one place."
      >
        <div className="auth-card dashboard-card">
          <div className="auth-header">
            <h2 className="auth-title">Something went wrong</h2>
            <p className="auth-subtitle">We could not load your dashboard. Please try again.</p>
          </div>
          <div className="error-message">Unable to reach the server or your session expired.</div>
          <button type="button" className="btn-primary" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      heading="Your dashboard"
      subheading="Track karma, tasks, and campus activity in one place."
    >
      <div className="auth-card dashboard-card">
        <header className="dashboard-header">
          <div className="welcome-section">
            <h2 className="auth-title">Welcome back!</h2>
            <p className="auth-subtitle dashboard-welcome-subtitle">
              Here is what is happening today.
            </p>
          </div>
          <div className="dashboard-header-actions">
            <Link
              to="/tasks?tab=posted&new=1"
              className="btn-primary dashboard-add-task-btn"
              title="Post a new task"
            >
              <Plus size={22} strokeWidth={2.5} />
              <span>Add task</span>
            </Link>
            <Link to="/profile" className="btn-secondary profile-link-btn">
              Profile
            </Link>
            <button type="button" onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>

        <DashboardStats
          karmaPoints={data?.karmaPoints ?? 0}
          completedTasks={data?.completedTasksCount ?? 0}
          averageRating={data?.averageRating ?? 0}
        />

        <h2 className="section-title">Quick navigation</h2>
        <DashboardNav />

        <div className="dashboard-lists">
          <div className="tasks-section">
            <TaskList
              tasks={data?.recentPostedTasks ?? []}
              title="Recent tasks you posted"
              viewAllTo="/tasks?tab=posted"
              onDeleteOpenTask={handleDeletePosted}
              deletePending={deleteMut.isPending}
            />
            <TaskList
              tasks={data?.recentAcceptedTasks ?? []}
              title="Recent tasks you accepted"
              viewAllTo="/tasks?tab=accepted"
            />
          </div>
          <div className="notifications-section">
            <NotificationList notifications={data?.recentNotifications ?? []} />
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Dashboard;
