import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  children: React.ReactNode;
  heading: string;
  subheading: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, heading, subheading }) => {
  return (
    <div className="app-container">
      {/* Mesmerizing ambient background blobs */}
      <div className="ambient-blob blob-1"></div>
      <div className="ambient-blob blob-2"></div>
      <div className="ambient-blob blob-3"></div>

      <div className="auth-split">
        <div className="auth-branding">
          <div className="branding-content">
            <Link to="/dashboard" className="logo-badge logo-link">CampusConnect</Link>
            <h1>{heading}</h1>
            <p>{subheading}</p>
          </div>
        </div>
        <div className="auth-form-wrapper">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
