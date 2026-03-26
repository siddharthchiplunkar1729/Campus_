import React, { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, Loader2, User, Shield } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { loginUser } from '../services/authService';
import axios from 'axios';

const Login: React.FC = () => {
  const [loginType, setLoginType] = useState<'student' | 'admin'>('student');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!identifier || !password) {
      setError('Please enter both Email/UserID and password.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await loginUser(identifier, password, loginType.toUpperCase());
      login(response.token, response.role, response.name, response.userId);
      if (response.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response && err.response.data) {
        setError(typeof err.response.data === 'string' ? err.response.data : 'An error occurred during login.');
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An error occurred during login.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout 
      heading="Welcome Back." 
      subheading="Access your CampusConnect portal to stay connected with your peers, view resources, and manage your academic life."
    >
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Sign In</h2>
          <p className="auth-subtitle">Select your role to continue</p>
        </div>

        <div className="login-tabs">
          <button 
            type="button"
            className={`tab-btn ${loginType === 'student' ? 'active' : ''}`}
            onClick={() => { setLoginType('student'); setError(''); }}
          >
            <User size={18} /> Student
          </button>
          <button 
            type="button"
            className={`tab-btn ${loginType === 'admin' ? 'active' : ''}`}
            onClick={() => { setLoginType('admin'); setError(''); }}
          >
            <Shield size={18} /> Admin
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="identifier">Email or UserID</label>
            <div style={{ position: 'relative' }}>
              <input
                id="identifier"
                type="text"
                className={`form-input ${error ? 'input-error' : ''}`}
                placeholder="student@college.edu or 123456"
                style={{ paddingLeft: '2.5rem' }}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
              <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="password"
                type="password"
                className={`form-input ${error ? 'input-error' : ''}`}
                placeholder="••••••••"
                style={{ paddingLeft: '2.5rem' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
            </div>
          </div>

          <div style={{ textAlign: 'right', marginBottom: '1.25rem' }}>
            <Link to="/forgot-password" className="forgot-password-link">Forgot Password?</Link>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" size={20} style={{ animation: 'spin 1s linear infinite' }} /> : 'Sign In'}
            {!isLoading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
