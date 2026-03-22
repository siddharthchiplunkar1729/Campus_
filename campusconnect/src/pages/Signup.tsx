import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Phone, Mail, BookOpen, Clock, Lock, UploadCloud, Loader2 } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { registerUser } from '../services/authService';
import axios from 'axios';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    branch: '',
    year: '',
    password: '',
  });

  // State for file objects
  const [collegeIdFile, setCollegeIdFile] = useState<File | null>(null);
  const [aadharFile, setAadharFile] = useState<File | null>(null);

  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files && e.target.files.length > 0) {
      setter(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.mobile || !formData.branch || !formData.year) {
      setError('Please fill in all text fields.');
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      setError('Mobile number must be exactly 10 digits.');
      return;
    }

    // Still require files on frontend for consistency, even if not sent to backend yet
    if (!collegeIdFile || !aadharFile) {
      setError('Please upload the required documents (College ID and Aadhar).');
      return;
    }

    setIsLoading(true);

    try {
      await registerUser(formData);
      setIsSubmitted(true);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response && err.response.data) {
        setError(typeof err.response.data === 'string' ? err.response.data : 'Signup failed.');
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Signup failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <AuthLayout 
        heading="Application Received." 
        subheading="Your account is currently under review by our administration team."
      >
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', marginBottom: '1.5rem' }}>
            <Clock size={32} />
          </div>
          <h2 className="auth-title" style={{ fontSize: '1.75rem' }}>Pending Admin Approval</h2>
          <p className="auth-subtitle" style={{ margin: '1rem 0 2rem 0', lineHeight: '1.6' }}>
            Thank you for registering! To maintain a secure environment, all student accounts require administrator verification using your submitted college ID and Aadhar card.
            <br/><br/>
            You will be notified once your account is approved.
          </p>
          <button type="button" className="btn-primary" onClick={() => navigate('/login')}>
            Return to Login
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout 
      heading="Join the Community." 
      subheading="Create your account to connect directly with your college network. Please prepare your ID documents for verification."
    >
      <div className="auth-card wide">
        <div className="auth-header">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Register for CampusConnect</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="John Doe"
                  style={{ paddingLeft: '2.5rem' }}
                  onChange={handleChange}
                />
                <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="john@college.edu"
                  style={{ paddingLeft: '2.5rem' }}
                  onChange={handleChange}
                />
                <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
              </div>
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="tel"
                  name="mobile"
                  className="form-input"
                  placeholder="9876543210"
                  style={{ paddingLeft: '2.5rem' }}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{10}"
                  title="Mobile number must be exactly 10 digits."
                  maxLength={10}
                />
                <Phone style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  name="password"
                  className="form-input"
                  placeholder="Create a strong password"
                  style={{ paddingLeft: '2.5rem' }}
                  onChange={handleChange}
                />
                <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
              </div>
            </div>

            <div className="form-group">
              <label>Branch / Department</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  name="branch"
                  className="form-input"
                  placeholder="e.g., Computer Science"
                  style={{ paddingLeft: '2.5rem' }}
                  onChange={handleChange}
                />
                <BookOpen style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
              </div>
            </div>

            <div className="form-group">
              <label>Current Year</label>
              <div style={{ position: 'relative' }}>
                <select
                  name="year"
                  className="form-input"
                  style={{ paddingLeft: '2.5rem', appearance: 'none' }}
                  onChange={handleChange}
                  defaultValue=""
                >
                  <option value="" disabled hidden>Select Year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                  <option value="master">Masters</option>
                </select>
                <Clock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
              </div>
            </div>
          </div>

          <div style={{ margin: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>Identity Verification Documents</label>
            
            <div className="form-grid">
              <div className="file-input-wrapper">
                <UploadCloud className="icon" size={24} />
                <span className="text">{collegeIdFile ? collegeIdFile.name : 'Upload College ID Picture'}</span>
                <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setCollegeIdFile)} />
              </div>
              
              <div className="file-input-wrapper">
                <UploadCloud className="icon" size={24} />
                <span className="text">{aadharFile ? aadharFile.name : 'Upload Aadhar Card'}</span>
                <input type="file" accept="image/*,.pdf" onChange={(e) => handleFileChange(e, setAadharFile)} />
              </div>
            </div>
          </div>

          {error && <div className="error-message" style={{ textAlign: 'center' }}>{error}</div>}

          <button type="submit" className="btn-primary" disabled={isLoading} style={{ marginTop: '1rem' }}>
            {isLoading ? <Loader2 className="animate-spin" size={20} style={{ animation: 'spin 1s linear infinite' }} /> : 'Register Account'}
          </button>
        </form>

        <div className="auth-footer">
          Already a member? <Link to="/login" className="auth-link">Sign In here</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Signup;
