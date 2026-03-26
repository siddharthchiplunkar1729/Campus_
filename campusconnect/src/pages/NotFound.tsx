import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const NotFound: React.FC = () => {
  return (
    <AuthLayout 
      heading="404 - Not Found" 
      subheading="The page you are looking for has vanished into thin air."
    >
      <div className="auth-card dashboard-card">
        <div className="empty-state-card glass-card">
          <h2 className="section-title">Whoops!</h2>
          <p className="mb-6">It seems you've wandered into an uncharted campus territory.</p>
          <Link to="/dashboard" className="btn-primary">
            Back to Safety
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default NotFound;
