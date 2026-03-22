import React from 'react';
import { Award, CheckCircle2, Star } from 'lucide-react';

interface StatsProps {
  karmaPoints: number;
  completedTasks: number;
  averageRating: number;
}

const DashboardStats: React.FC<StatsProps> = ({ karmaPoints, completedTasks, averageRating }) => {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon-wrapper purple">
          <Award className="stat-icon" size={24} />
        </div>
        <div className="stat-info">
          <h3>Karma Points</h3>
          <p className="stat-value">{karmaPoints}</p>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon-wrapper green">
          <CheckCircle2 className="stat-icon" size={24} />
        </div>
        <div className="stat-info">
          <h3>Tasks Completed</h3>
          <p className="stat-value">{completedTasks}</p>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon-wrapper yellow">
          <Star className="stat-icon" size={24} />
        </div>
        <div className="stat-info">
          <h3>Average Rating</h3>
          <p className="stat-value">{averageRating.toFixed(1)} / 5.0</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
