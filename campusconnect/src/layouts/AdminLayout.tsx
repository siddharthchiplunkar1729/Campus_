import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ClipboardList, ShieldAlert, Gift, Settings, LogOut, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout: React.FC = () => {
  const { userName, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'User Management', path: '/admin/users', icon: Users },
    { name: 'Task Monitoring', path: '/admin/tasks', icon: ClipboardList },
    { name: 'Disputes', path: '/admin/disputes', icon: ShieldAlert },
    { name: 'Karma Perks', path: '/admin/perks', icon: Gift },
    { name: 'Platform Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar Overlay (Mobile) would go here if needed */}
      <aside className="admin-sidebar glass-card">
        <div className="sidebar-header">
          <Link to="/admin/dashboard" className="logo-badge logo-link">Admin Central</Link>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="admin-user">
            <div className="avatar-small">{userName?.[0]}</div>
            <span className="admin-name">{userName}</span>
          </div>
          <button onClick={handleLogout} className="logout-icon-btn" title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </aside>

      <main className="admin-main">
          {/* Top Bar for Admin */}
          <header className="admin-topbar glass-card">
              <div className="topbar-left">
                  <h2 className="section-title">Admin Dashboard</h2>
              </div>
              <div className="topbar-right">
                  <Link to="/api-docs" className="icon-btn-lite" title="API Docs">
                      <MessageSquare size={20} />
                  </Link>
                  <button onClick={handleLogout} className="btn-secondary btn-sm">Logout</button>
              </div>
          </header>

          <div className="admin-content">
              <Outlet />
          </div>
      </main>
    </div>
  );
};

export default AdminLayout;
