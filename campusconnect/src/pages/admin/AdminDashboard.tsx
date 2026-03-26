import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Users, FileText, AlertTriangle, CheckCircle, Loader2, Store } from 'lucide-react';
import AuthLayout from '../../components/AuthLayout';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: async () => {
      const res = await axios.get('/api/admin/stats');
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <AuthLayout heading="Admin Portal" subheading="Loading insights...">
        <div className="loading-state"><Loader2 className="animate-spin" /></div>
      </AuthLayout>
    );
  }

  const statCards = [
    { label: 'Total Users', value: stats?.userCount ?? 0, icon: Users, color: 'text-blue-500' },
    { label: 'Active Tasks', value: stats?.taskCount ?? 0, icon: FileText, color: 'text-purple-500' },
    { label: 'Active Listings', value: stats?.listingCount ?? 0, icon: FileText, color: 'text-green-500' },
    { label: 'Pending Approvals', value: stats?.pendingUsers ?? 0, icon: CheckCircle, color: 'text-yellow-500' },
    { label: 'Reported Issues', value: stats?.reportedIssues ?? 0, icon: AlertTriangle, color: 'text-red-500' },
  ];

  return (
    <AuthLayout heading="Admin Dashboard" subheading="Platform overview and management.">
      <div className="auth-card dashboard-card">
        <div className="stats-grid">
          {statCards.map((stat, i) => (
            <div key={i} className="stat-card">
              <stat.icon className={stat.color} size={32} />
              <p className="stat-value">{stat.value}</p>
              <h3>{stat.label}</h3>
            </div>
          ))}
        </div>

        <h2 className="section-title">Quick Management</h2>
        <div className="nav-grid">
          <Link to="/admin/users" className="nav-card">
            <Users size={24} />
            <span className="nav-name">Users</span>
          </Link>
          <Link to="/admin/tasks" className="nav-card">
            <FileText size={24} />
            <span className="nav-name">Tasks</span>
          </Link>
          <Link to="/admin/listings" className="nav-card">
            <Store size={24} />
            <span className="nav-name">Listings</span>
          </Link>
          <Link to="/admin/disputes" className="nav-card">
            <AlertTriangle size={24} />
            <span className="nav-name">Disputes</span>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default AdminDashboard;
