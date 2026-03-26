import React from 'react';
import { X, MapPin, Clock, Star, Sparkles, CheckCircle2, Play, Trash2, Award, MessageSquare } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { acceptTask, finishTask, completeTask, deleteTask } from '../../services/taskService';
import { useAuth } from '../../context/AuthContext';
import type { TaskDetail } from '../../types/taskTypes';

interface TaskDetailModalProps {
  task: TaskDetail;
  onClose: () => void;
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ task, onClose }) => {
  const { userName } = useAuth();
  const queryClient = useQueryClient();

  const isCreator = userName === task.creatorName;
  const isDoer = userName === task.doerName;

  const mutationOptions = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publicTasks'] });
      queryClient.invalidateQueries({ queryKey: ['myTasks'] });
      queryClient.invalidateQueries({ queryKey: ['acceptedTasks'] });
      onClose();
    },
  };

  const acceptMutation = useMutation({ mutationFn: () => acceptTask(task.id), ...mutationOptions });
  const finishMutation = useMutation({ mutationFn: () => finishTask(task.id), ...mutationOptions });
  const completeMutation = useMutation({ mutationFn: () => completeTask(task.id), ...mutationOptions });
  const deleteMutation = useMutation({ mutationFn: () => deleteTask(task.id), ...mutationOptions });

  const getStatusDisplay = (status: string) => {
    return status.replace(/_/g, ' ');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card task-detail-view" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>

        <div className="detail-header">
          <div className="detail-tags">
            <span className="category-tag">{task.category || 'General'}</span>
            {task.urgent && <span className="urgent-tag"><Sparkles size={12} /> Urgent</span>}
          </div>
          <h2 className="detail-title">{task.title}</h2>
          <div className="detail-meta-row">
            <div className="meta-item"><MapPin size={16} /> {task.location || 'Campus'}</div>
            <div className="meta-item"><Clock size={16} /> Posted {new Date(task.createdAt || '').toLocaleDateString()}</div>
          </div>
        </div>

        <div className="detail-body">
          <section className="detail-section">
            <h4>Description</h4>
            <p className="detail-description">{task.description || 'No description provided.'}</p>
          </section>

          <div className="detail-info-grid">
            <div className="poster-profile-card glass-card">
              <h4>Task Poster</h4>
              <div className="poster-card-content">
                <div className="poster-avatar-large">
                  {task.creatorName?.[0]?.toUpperCase() ?? 'U'}
                </div>
                <div className="poster-card-info">
                  <p className="poster-name-large">{task.creatorName}</p>
                  <div className="poster-rating-row">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star 
                        key={i} 
                        size={14} 
                        fill={i <= Math.round(task.creatorRating || 5) ? 'currentColor' : 'none'} 
                        className="text-accent" 
                      />
                    ))}
                    <span>({task.creatorRating?.toFixed(1) || '5.0'})</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="reward-summary-card glass-card">
              <h4>Reward Details</h4>
              <div className="reward-big-display">
                <span className="reward-num">{task.reward}</span>
                <span className="reward-label">Karma Points</span>
              </div>
              <p className="reward-note">Escrow protected. Guaranteed payout upon completion.</p>
            </div>
          </div>
        </div>

        <div className="detail-footer">
          <div className="status-indicator">
            <span className="text-xs uppercase text-slate-500 font-bold">Current Status:</span>
            <div className="status-badge-large">{getStatusDisplay(task.status)}</div>
          </div>

          <div className="detail-actions">
            {/* Action Buttons based on state and role */}
            {task.status === 'OPEN' && !isCreator && (
              <button 
                className="btn-primary btn-icon"
                onClick={() => acceptMutation.mutate()}
                disabled={acceptMutation.isPending}
              >
                {acceptMutation.isPending ? <Loader2 className="animate-spin" /> : <Play size={18} />}
                Accept Task
              </button>
            )}

            {task.status === 'IN_PROGRESS' && isDoer && (
              <button 
                className="btn-success btn-icon"
                onClick={() => finishMutation.mutate()}
                disabled={finishMutation.isPending}
              >
                {finishMutation.isPending ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={18} />}
                Mark as Finished
              </button>
            )}

            {task.status === 'FINISHED' && isCreator && (
              <button 
                className="btn-accent btn-icon"
                onClick={() => completeMutation.mutate()}
                disabled={completeMutation.isPending}
              >
                {completeMutation.isPending ? <Loader2 className="animate-spin" /> : <Award size={18} />}
                Confirm & Pay
              </button>
            )}

            {isCreator && (task.status === 'OPEN' || task.status === 'IN_PROGRESS') && (
              <button 
                className="btn-danger btn-icon"
                onClick={() => deleteMutation.mutate()}
                disabled={deleteMutation.isPending}
              >
                {deleteMutation.isPending ? <Loader2 className="animate-spin" /> : <Trash2 size={18} />}
                Cancel Task
              </button>
            )}

            {!isCreator && (
              <button 
                className="btn-secondary btn-icon"
                onClick={() => {
                   window.dispatchEvent(new CustomEvent('openChat', { 
                       detail: { id: task.creatorId, name: task.creatorName } 
                   }));
                   onClose();
                }}
              >
                <MessageSquare size={18} />
                Chat with Poster
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Loader2 = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    xmlns="http://www.w3.org/2000/svg" 
    width="18" height="18" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export default TaskDetailModal;
