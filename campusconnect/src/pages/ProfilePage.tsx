import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { User, Star, Award, Briefcase, Plus, Loader2 } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';

const ProfilePage: React.FC = () => {
  const { data: user, isLoading } = useQuery({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      const res = await axios.get('/api/users/me');
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <AuthLayout heading="Profile" subheading="Loading your profile...">
        <div className="flex justify-center p-20">
          <Loader2 className="animate-spin text-blue-500" size={48} />
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout heading="User Profile" subheading="Manage your skills, portfolio, and trust score.">
      <div className="profile-container">
        <div className="auth-card profile-card glass-morphism">
          <div className="profile-header-large">
            <div className="profile-avatar-large">
              {user?.name?.[0]?.toUpperCase() || <User size={40} />}
            </div>
            <div className="profile-info-large">
              <h2 className="profile-name-large">{user?.name || 'User'}</h2>
              <p className="profile-email-large">{user?.email}</p>
              <div className="profile-badges-large">
                <span className="role-badge student">Student</span>
                {(user?.karmaPoints || 0) > 1000 && <span className="role-badge admin">Expert</span>}
              </div>
            </div>
          </div>

          <div className="profile-stats-grid">
            <div className="profile-stat">
              <span className="stat-label">Karma</span>
              <span className="stat-value-large">{user?.karmaPoints || 0}</span>
            </div>
            <div className="profile-stat">
              <span className="stat-label">Rating</span>
              <div className="stat-value-large flex items-center gap-1">
                {user?.averageRating?.toFixed(1) || '0.0'}
                <Star size={20} className="fill-yellow-400 text-yellow-400" />
              </div>
            </div>
            <div className="profile-stat">
              <span className="stat-label">Tasks</span>
              <span className="stat-value-large">{user?.completedTasksCount || 0}</span>
            </div>
          </div>

          <div className="profile-sections">
            <section className="profile-section">
              <h3 className="section-title flex items-center gap-2"><Award size={18} /> Skills & Endorsements</h3>
              <div className="skills-grid">
                {['React', 'Spring Boot', 'UI/UX'].map(skill => (
                  <div key={skill} className="skill-chip">
                    <span className="skill-name">{skill}</span>
                    <span className="endorsement-count">12</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="profile-section">
              <h3 className="section-title flex items-center gap-2"><Briefcase size={18} /> Portfolio Showcase</h3>
              <div className="portfolio-placeholder">
                <p>Add your past projects and collaborations here to showcase your work to mentors.</p>
                <button className="btn-secondary mt-4"><Plus size={16} /> Add project</button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ProfilePage;
