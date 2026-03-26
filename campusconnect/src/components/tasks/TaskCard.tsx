import React from 'react';
import { MapPin, Sparkles, Clock, ArrowRight, Star } from 'lucide-react';
import type { TaskDetail } from '../../types/taskTypes';

interface TaskCardProps {
  task: TaskDetail;
  onClick: (task: TaskDetail) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case 'OPEN': return 'status-open';
      case 'IN_PROGRESS': return 'status-in-progress';
      case 'FINISHED': return 'status-finished';
      case 'COMPLETED': return 'status-completed';
      default: return 'status-cancelled';
    }
  };

  const getRelativeTime = (dateStr: string | null) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMins = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInMins < 60) return `${diffInMins}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${diffInDays}d ago`;
  };

  return (
    <div 
      className={`glass-card task-item-card ${task.urgent ? 'task-card-urgent' : ''}`}
      onClick={() => onClick(task)}
      style={{ cursor: 'pointer', transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative', overflow: 'hidden' }}
    >
      {task.urgent && (
        <div className="urgent-banner">
          <Sparkles size={10} /> URGENT
        </div>
      )}
      
      <div className="task-card-header">
        <div className="task-card-poster">
          <div className="poster-avatar-mini">
            {task.creatorName?.[0]?.toUpperCase() ?? 'U'}
          </div>
          <div className="poster-info-mini">
            <p className="poster-name">{task.creatorName}</p>
            <div className="poster-rating">
              <Star size={10} fill="currentColor" />
              <span>{task.creatorRating?.toFixed(1) ?? '5.0'}</span>
            </div>
          </div>
        </div>
        <div className={`status-badge-mini ${getStatusColor(task.status)}`}>
          {task.status.replace(/_/g, ' ')}
        </div>
      </div>

      <h3 className="task-card-title">{task.title}</h3>
      <p className="task-card-desc-short">{task.description}</p>

      <div className="task-card-footer">
        <div className="task-card-meta">
          <div className="meta-item">
            <MapPin size={12} />
            <span>{task.location || 'Campus'}</span>
          </div>
          <div className="meta-item">
            <Clock size={12} />
            <span>{getRelativeTime(task.createdAt)}</span>
          </div>
        </div>
        <div className="task-card-reward">
          <span className="reward-value">{task.reward}</span>
          <span className="reward-unit">KP</span>
        </div>
      </div>
      
      <div className="task-card-hover-hint">
        View Details <ArrowRight size={14} />
      </div>
    </div>
  );
};

export default TaskCard;
