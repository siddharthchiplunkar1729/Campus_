import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Shield, ShieldOff, Check, X, Loader2, Eye, UserPlus, UserMinus } from 'lucide-react';
import AuthLayout from '../../components/AuthLayout';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  suspended: boolean;
  collegeIdPath?: string;
}

const AdminUserMgt: React.FC = () => {
  const queryClient = useQueryClient();
  const { data: users, isLoading } = useQuery<User[]>({
    queryKey: ['adminUsers'],
    queryFn: async () => {
      const res = await axios.get('/api/admin/users');
      return res.data;
    },
  });

  const verifyMut = useMutation({
    mutationFn: ({ id, approve }: { id: number; approve: boolean }) => 
      axios.put(`/api/admin/users/${id}/verify`, null, { params: { approve } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminUsers'] }),
  });

  const roleMut = useMutation({
    mutationFn: ({ id, role }: { id: number; role: string }) => 
      axios.put(`/api/admin/users/${id}/role`, null, { params: { role } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminUsers'] }),
  });

  const suspendMut = useMutation({
    mutationFn: ({ id, suspend }: { id: number; suspend: boolean }) => 
      axios.put(`/api/admin/users/${id}/suspend`, null, { params: { suspend } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminUsers'] }),
  });

  if (isLoading) return (
    <AuthLayout heading="User Management" subheading="Loading users...">
      <div className="loading-state"><Loader2 className="animate-spin" /></div>
    </AuthLayout>
  );

  return (
    <AuthLayout heading="User Management" subheading="Verify identities and manage access.">
      <div className="auth-card dashboard-card">
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users?.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info-cell">
                      <span className="user-name">{user.name}</span>
                      <span className="user-email">{user.email}</span>
                    </div>
                  </td>
                  <td>
                    <div className="role-cell">
                      <span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span>
                      <button 
                        className="role-toggle-btn" 
                        onClick={() => roleMut.mutate({ id: user.id, role: user.role === 'ADMIN' ? 'STUDENT' : 'ADMIN' })}
                        title="Change Role"
                      >
                        {user.role === 'ADMIN' ? <UserMinus size={14} /> : <UserPlus size={14} />}
                      </button>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${user.suspended ? 'suspended' : user.status.toLowerCase()}`}>
                      {user.suspended ? 'SUSPENDED' : user.status}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions">
                      {user.collegeIdPath && (
                        <button className="icon-btn" title="View ID" onClick={() => window.open(user.collegeIdPath, '_blank')}>
                          <Eye size={18} />
                        </button>
                      )}
                      {user.status === 'PENDING' && (
                        <>
                          <button 
                            className="icon-btn success" 
                            title="Approve" 
                            onClick={() => verifyMut.mutate({ id: user.id, approve: true })}
                          >
                            <Check size={18} />
                          </button>
                          <button 
                            className="icon-btn danger" 
                            title="Reject" 
                            onClick={() => verifyMut.mutate({ id: user.id, approve: false })}
                          >
                            <X size={18} />
                          </button>
                        </>
                      )}
                      <button 
                        className={`icon-btn ${user.suspended ? 'success' : 'danger'}`} 
                        title={user.suspended ? 'Unsuspend' : 'Suspend'}
                        onClick={() => suspendMut.mutate({ id: user.id, suspend: !user.suspended })}
                      >
                        {user.suspended ? <Shield size={18} /> : <ShieldOff size={18} />}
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

export default AdminUserMgt;
