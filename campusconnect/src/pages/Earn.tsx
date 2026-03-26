import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Filter, Search, Sparkles, AlertCircle } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { fetchPublicTasks } from '../services/taskService';
import TaskCard from '../components/tasks/TaskCard';
import TaskDetailModal from '../components/tasks/TaskDetailModal.tsx';
import { useAuth } from '../context/AuthContext';
import type { TaskDetail } from '../types/taskTypes';

const CATEGORIES = ['All', 'Academic', 'Delivery', 'Logistics', 'Digital', 'Other'];

const EarnLoader = ({ className }: { className?: string }) => (
// ... (omitted SVG for brevity while matching)
  <svg 
    className={className} 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" 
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

const Earn: React.FC = () => {
  const { karmaPoints } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<TaskDetail | null>(null);

  const { data: tasks = [], isLoading, error } = useQuery<TaskDetail[]>({
    queryKey: ['publicTasks'],
    queryFn: fetchPublicTasks,
  });

  const filteredTasks = tasks.filter((t: TaskDetail) => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <AuthLayout 
      heading="Earn Karma" 
      subheading="Discover opportunities to help others and grow your impact."
    >
      <div className="earn-page-container">
        {/* Top Bar with Stats and Filters */}
        <div className="earn-header-row">
          <div className="earn-stats-card glass-card">
            <div className="earn-stats-icon">
              <Sparkles size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">My Balance</p>
              <h3 className="text-xl font-extrabold text-white">{karmaPoints} <span className="text-accent">KP</span></h3>
            </div>
          </div>

          <div className="earn-controls">
            <div className="search-bar-glass">
              <Search size={18} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="Search tasks..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="filter-toggle-btn glass-card">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Category Chips */}
        <div className="category-scroll">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Task Grid */}
        <div className="task-feed-section">
          {isLoading ? (
            <div className="task-grid-skeleton">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="glass-card skeleton-card animate-pulse">
                   <EarnLoader className="m-auto opacity-20" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="error-state-card glass-card">
              <AlertCircle size={48} className="text-red-400" />
              <h3>Failed to load tasks</h3>
              <p>Please check your connection and try again.</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state-card glass-card">
              <div className="empty-state-icon">
                <Search size={48} className="text-slate-500" />
              </div>
              <h3>No tasks found</h3>
              <p>Try adjusting your filters or check back later for new opportunities.</p>
              <button className="btn-secondary" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="task-grid-responsive">
              {filteredTasks.map((task: TaskDetail) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onClick={(t) => setSelectedTask(t)} 
                />
              ))}
            </div>
          )}
        </div>

        {/* Floating Action Button */}
        <button 
          className="floating-fab"
          title="Post a New Task"
          onClick={() => window.location.href = '/tasks?new=1'}
        >
          <Plus size={24} />
          <span className="fab-label">New Task</span>
        </button>

        {/* Task Detail Modal */}
        {selectedTask && (
          <TaskDetailModal 
            task={selectedTask} 
            onClose={() => setSelectedTask(null)} 
          />
        )}
      </div>
    </AuthLayout>
  );
};

export default Earn;
