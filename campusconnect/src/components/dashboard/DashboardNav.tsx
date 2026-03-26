import React from 'react';
import { Link } from 'react-router-dom';
import {
  Coins,
  GraduationCap,
  Store,
  ArrowLeftRight,
  MapPin,
  Gift,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardNav: React.FC = () => {
  const { role } = useAuth();

  const navItems = [
    {
      name: 'Earn',
      path: '/earn',
      icon: Coins,
      color: 'text-yellow-500',
      blurb: 'Small freelancing-style jobs & karma-paid gigs',
    },
    {
      name: 'Karma Store',
      path: '/karma-store',
      icon: Gift,
      color: 'text-red-500',
      blurb: 'Redeem points for exclusive campus perks',
    },
    {
      name: 'Mentor & collabs',
      path: '/mentor-collaborations',
      icon: GraduationCap,
      color: 'text-purple-500',
      blurb: 'Mentors delegate micro-tasks; juniors earn karma',
    },
    {
      name: 'Marketplace',
      path: '/marketplace',
      icon: Store,
      color: 'text-green-500',
      blurb: 'Second-hand books, gadgets & dorm goods',
    },
    {
      name: 'Exchange',
      path: '/exchange',
      icon: ArrowLeftRight,
      color: 'text-blue-500',
      blurb: 'Swap goods or skills without cash',
    },
    {
      name: 'Lost & found',
      path: '/lost-found',
      icon: MapPin,
      color: 'text-pink-500',
      blurb: 'Report lost items or post what you found',
    },
  ];

  // Add Admin portal if user is admin
  if (role === 'ADMIN') {
    navItems.unshift({
      name: 'Admin Central',
      path: '/admin/dashboard',
      icon: ShieldCheck,
      color: 'text-indigo-600',
      blurb: 'Verify students, moderate tasks & view stats',
    });
  }

  return (
    <div className="nav-grid nav-grid-hub">
      {navItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <Link key={item.path} to={item.path} className="nav-card nav-card-hub">
            <div className="nav-icon-wrapper">
              <IconComponent className={`nav-icon ${item.color}`} size={28} />
            </div>
            <span className="nav-name">{item.name}</span>
            <span className="nav-blurb">{item.blurb}</span>
          </Link>
        );
      })}
    </div>
  );
};

export default DashboardNav;
