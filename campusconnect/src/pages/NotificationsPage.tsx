import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Bell, Loader2 } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { fetchMyNotifications } from '../services/notificationService';

const NotificationsPage: React.FC = () => {
  const { data: notifications = [], isLoading, error } = useQuery({
    queryKey: ['notifications', 'all'],
    queryFn: fetchMyNotifications,
  });

  return (
    <AuthLayout
      heading="Notifications"
      subheading="Everything we have sent you, newest first."
    >
      <div className="auth-card dashboard-card tasks-page-card">
        <Link to="/dashboard" className="tasks-back-link">
          ← Dashboard
        </Link>
        <h2 className="section-title" style={{ marginTop: '1rem' }}>
          All notifications
        </h2>
        {isLoading && (
          <p className="tasks-muted">
            <Loader2 className="dashboard-page-spinner" size={24} style={{ display: 'inline' }} /> Loading…
          </p>
        )}
        {error && (
          <div className="error-message">Could not load notifications. Try again later.</div>
        )}
        {!isLoading && !error && notifications.length === 0 && (
          <p className="tasks-muted">You have no notifications yet.</p>
        )}
        <div className="list-content hub-notifications-list">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`list-item notification-item ${notif.read ? 'read' : 'unread'}`}
            >
              <div className="notification-icon-wrapper">
                <Bell size={18} />
              </div>
              <div className="notification-content">
                <p className="item-title">{notif.message}</p>
                <span className="date-text">
                  {notif.createdAt ? new Date(notif.createdAt).toLocaleString() : '—'}
                </span>
              </div>
              {!notif.read && <div className="unread-dot" />}
            </div>
          ))}
        </div>
      </div>
    </AuthLayout>
  );
};

export default NotificationsPage;
