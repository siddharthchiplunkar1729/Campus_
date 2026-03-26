import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Flag, Trash2, Loader2, Calendar, User, Award } from 'lucide-react';
import AuthLayout from '../../components/AuthLayout';

interface Task {
  id: number;
  title: string;
  status: string;
  reward: number;
  creatorName: string;
  doerName: string;
  createdAt: string;
}

const AdminTaskMgt: React.FC = () => {
  const queryClient = useQueryClient();
  const { data: tasks, isLoading } = useQuery<Task[]>({
    queryKey: ['adminTasks'],
    queryFn: async () => {
      const res = await axios.get('/api/admin/tasks');
      return res.data;
    },
  });

  const flagMut = useMutation({
    mutationFn: (id: number) => axios.put(`/api/admin/tasks/${id}/flag`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminTasks'] }),
  });

  const deleteMut = useMutation({
    mutationFn: (id: number) => axios.delete(`/api/admin/tasks/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminTasks'] }),
  });

  if (isLoading) return (
    <AuthLayout heading="Task Monitoring" subheading="Loading global task feed...">
      <div className="loading-state"><Loader2 className="animate-spin" /></div>
    </AuthLayout>
  );

  return (
    <AuthLayout heading="Task Monitoring" subheading="Oversee all campus activities and resolve issues.">
      <div className="auth-card dashboard-card">
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Task Details</th>
                <th>Users</th>
                <th>Reward</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks?.map(task => (
                <tr key={task.id}>
                  <td>
                    <div className="task-info-cell">
                      <span className="task-title-admin">{task.title}</span>
                      <div className="task-meta-admin">
                        <Calendar size={12} />
                        <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="task-users-cell">
                      <div className="user-role-label"><User size={12} /> <span>By: {task.creatorName}</span></div>
                      {task.doerName !== 'None' && (
                        <div className="user-role-label"><User size={12} /> <span>Doer: {task.doerName}</span></div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="reward-cell-admin">
                      <Award size={14} className="text-yellow-500" />
                      <span>{task.reward} KP</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge status-${task.status.toLowerCase().replace(/_/g, '-')}`}>
                      {task.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions">
                      {task.status !== 'FLAGGED' && (
                        <button 
                          className="icon-btn warning" 
                          title="Flag as Inappropriate"
                          onClick={() => flagMut.mutate(task.id)}
                        >
                          <Flag size={18} />
                        </button>
                      )}
                      <button 
                        className="icon-btn danger" 
                        title="Remove Task"
                        onClick={() => {
                          if (window.confirm('Are you sure you want to permanently remove this task?')) {
                            deleteMut.mutate(task.id);
                          }
                        }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AuthLayout>
  );
};

export default AdminTaskMgt;
