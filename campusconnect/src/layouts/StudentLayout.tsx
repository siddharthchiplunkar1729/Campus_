import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Bell, User, Coins, LogOut, ShoppingBag, Users, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StudentLayout: React.FC = () => {
    const { userName, karmaPoints, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="student-layout">
            <header className="main-nav">
                <nav className="nav-container glass-card">
                    <div className="nav-left">
                        <Link to="/dashboard" className="logo-badge logo-link">CampusConnect</Link>
                    </div>

                    <div className="nav-center">
                        <Link to="/earn" className="nav-icon-link" title="Earn Karma"><Coins size={20} /></Link>
                        <Link to="/exchange" className="nav-icon-link" title="Exchange"><Zap size={20} /></Link>
                        <Link to="/marketplace" className="nav-icon-link" title="Marketplace"><ShoppingBag size={20} /></Link>
                        <Link to="/find-team" className="nav-icon-link" title="Teams"><Users size={20} /></Link>
                    </div>

                    <div className="nav-right">
                        <div className="karma-status glass-badge">
                            <span className="karma-val">{karmaPoints}</span>
                            <span className="karma-label">KP</span>
                        </div>
                        <Link to="/notifications" className="icon-btn-lite" title="Notifications">
                            <Bell size={20} />
                        </Link>
                        <div className="user-profile-dropdown">
                            <Link to="/profile" className="icon-btn-lite" title="Profile">
                                <User size={20} />
                            </Link>
                            <span className="user-name">{userName}</span>
                        </div>
                        <button onClick={handleLogout} className="icon-btn-lite danger" title="Logout">
                            <LogOut size={20} />
                        </button>
                    </div>
                </nav>
            </header>

            <main className="content-container">
                <Outlet />
            </main>
        </div>
    );
};

export default StudentLayout;
