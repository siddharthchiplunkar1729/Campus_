import React from 'react';
import { Link } from 'react-router-dom';
import type { Notification } from '../../types/dashboardTypes';
import { Bell } from 'lucide-react';

interface NotificationListProps {
  notifications: Notification[];
}

const NotificationList: React.FC<NotificationListProps> = ({ notifications }) => {
  return (
    <div className="list-container">
      <div className="list-header">
        <h3>Recent notifications</h3>
        <Link to="/notifications" className="view-all">
          View all
        </Link>
      </div>
      <div className="list-content">
        {notifications.length === 0 ? (
          <div className="empty-state">
            <p className="empty-msg">No new notifications.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`list-item notification-item ${notif.read ? 'read' : 'unread'}`}
            >
              <div className="notification-icon-wrapper">
                <Bell size={18} className="notification-bell" />
              </div>
              <div className="notification-content">
                <p className="item-title">{notif.message}</p>
                <span className="date-text">
                  {notif.createdAt ? new Date(notif.createdAt).toLocaleString() : '—'}
                </span>
              </div>
              {!notif.read && <div className="unread-dot" />}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationList;
