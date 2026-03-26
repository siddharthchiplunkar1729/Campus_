import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Lock, ArrowRight, CheckCircle } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';

const ResetPassword: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    // In a real app, API call here with token
    console.log('Resetting password for token:', token);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <AuthLayout heading="Success!" subheading="Your password has been updated securely.">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <CheckCircle size={48} className="text-success mb-4" />
          <h2 className="auth-title">Password Reset</h2>
          <p className="auth-subtitle mb-6">You can now use your new password to sign in.</p>
          <button className="btn-primary" onClick={() => navigate('/login')}>
            Back to Login
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout heading="Secure Update." subheading="Enter your new password below. Make it strong and memorable.">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Set New Password</h2>
          <p className="auth-subtitle">Finalize your account recovery</p>
        </div>

        <form onSubmit={handleReset}>
          <div className="form-group">
            <label>New Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                required
                className="form-input"
                placeholder="••••••••"
                style={{ paddingLeft: '2.5rem' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
            </div>
          </div>

          <div className="form-group">
            <label>Confirm New Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                required
                className="form-input"
                placeholder="••••••••"
                style={{ paddingLeft: '2.5rem' }}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
            </div>
          </div>

          {error && <div className="error-message mb-4">{error}</div>}

          <button type="submit" className="btn-primary">
            Update Password <ArrowRight size={20} />
          </button>
        </form>

        <div className="auth-footer" style={{ marginTop: '2rem' }}>
          <Link to="/login" className="auth-link">Back to Login</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ResetPassword;
