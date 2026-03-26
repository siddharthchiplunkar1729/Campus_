import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Clock, Trash2, ArrowRight } from 'lucide-react';
import { formatRelativeTime } from '../../utils/dateUtils';

interface Task {
  id: number;
  title: string;
  status: string;
  reward: number;
  createdAt: string;
  type: 'posted' | 'accepted';
}

interface ActivityFeedProps {
  postedTasks: any[];
  acceptedTasks: any[];
  onDelete?: (id: number) => void;
  onUpdateStatus?: (id: number, status: string) => void;
}

const TaskActivityFeed: React.FC<ActivityFeedProps> = ({ 
  postedTasks, 
  acceptedTasks, 
  onDelete 
}) => {
  // Merge and sort tasks
  const allTasks: Task[] = [
    ...postedTasks.map(t => ({ ...t, type: 'posted' as const })),
    ...acceptedTasks.map(t => ({ ...t, type: 'accepted' as const }))
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (allTasks.length === 0) {
    return (
      <div className="glass-card p-12 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
          <Circle className="text-slate-600" size={32} />
        </div>
        <h3 className="text-white font-semibold mb-2">No activity yet</h3>
        <p className="text-slate-500 text-sm mb-6">Start your journey by posting a task or helping someone out.</p>
        <Link to="/tasks?tab=posted&new=1" className="btn-primary py-2 px-6 w-auto text-sm">Post a Task</Link>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/2">
        <h3 className="font-bold text-white uppercase tracking-wider text-xs">Recent Activity</h3>
        <Link to="/tasks" className="text-xs text-accent hover:underline flex items-center gap-1">
          View All <ArrowRight size={12} />
        </Link>
      </div>
      <div className="divide-y divide-white/5">
        {allTasks.map(task => (
          <div 
            key={`${task.type}-${task.id}`} 
            className={`p-4 flex items-center justify-between hover:bg-white/[0.03] transition-colors ${
              task.type === 'posted' ? 'border-l-4 border-purple-500/50' : 'border-l-4 border-blue-500/50'
            }`}
          >
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-bold uppercase py-0.5 px-1.5 rounded ${
                  task.type === 'posted' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'
                }`}>
                  {task.type}
                </span>
                <span className="text-white font-medium truncate text-sm">{task.title}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {formatRelativeTime(task.createdAt)}
                </span>
                <span className="font-bold text-yellow-500/80">{task.reward} KP</span>
                <span className={`px-1.5 rounded-full text-[10px] uppercase font-bold ${
                  task.status === 'OPEN' ? 'bg-green-500/10 text-green-400' :
                  task.status === 'IN_PROGRESS' ? 'bg-yellow-500/10 text-yellow-400' :
                  'bg-slate-500/10 text-slate-400'
                }`}>
                  {task.status}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {task.type === 'posted' && task.status === 'OPEN' && (
                <button 
                  onClick={() => onDelete?.(task.id)}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                  title="Delete Task"
                >
                  <Trash2 size={16} />
                </button>
              )}
              {task.type === 'accepted' && task.status === 'IN_PROGRESS' && (
                <button 
                  className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-all"
                  title="Mark as Complete"
                >
                  <CheckCircle2 size={18} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskActivityFeed;
