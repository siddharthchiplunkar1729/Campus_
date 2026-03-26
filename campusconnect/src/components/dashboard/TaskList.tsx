import React from 'react';
import { Link } from 'react-router-dom';
import type { TaskSummary } from '../../types/dashboardTypes';
import { Trash2 } from 'lucide-react';

interface TaskListProps {
  tasks: TaskSummary[];
  title: string;
  viewAllTo: string;
  /** When set, show delete for tasks in OPEN status (dashboard: posted tasks only). */
  onDeleteOpenTask?: (taskId: number) => void;
  deletePending?: boolean;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  title,
  viewAllTo,
  onDeleteOpenTask,
  deletePending,
}) => {
  return (
    <div className="list-container">
      <div className="list-header">
        <h3>{title}</h3>
        <Link to={viewAllTo} className="view-all">
          View all
        </Link>
      </div>
      <div className="list-content">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p className="empty-msg">No tasks found.</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="list-item dashboard-task-row">
              <div className="item-info dashboard-task-main">
                <span className="item-title">{task.title}</span>
                <span
                  className={`status-badge status-${(task.status || 'OPEN').toLowerCase().replace(/_/g, '-')}`}
                >
                  {(task.status || 'OPEN').replace(/_/g, ' ')}
                </span>
              </div>
              <div className="item-meta dashboard-task-meta">
                <span className="reward-badge">{task.reward} KP</span>
                <span className="date-text">
                  {task.createdAt ? new Date(task.createdAt).toLocaleDateString() : '—'}
                </span>
                {onDeleteOpenTask && task.status === 'OPEN' && (
                  <button
                    type="button"
                    className="tasks-icon-btn tasks-icon-btn-danger dashboard-list-delete"
                    title="Delete task"
                    disabled={deletePending}
                    onClick={() => onDeleteOpenTask(task.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
