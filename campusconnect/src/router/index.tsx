import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import RequireAuth from '../components/auth/RequireAuth';
import RequireAdmin from '../components/auth/RequireAdmin';
import StudentLayout from '../layouts/StudentLayout';
import AdminLayout from '../layouts/AdminLayout';
import { Loader2 } from 'lucide-react';

// Loading Component
const LoadingFallback = () => (
  <div className="loading-container glass-card">
    <Loader2 className="animate-spin text-primary" size={40} />
  </div>
);

// Lazy Imports
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/ResetPassword'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Student Pages
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Earn = lazy(() => import('../pages/Earn'));
const Tasks = lazy(() => import('../pages/Tasks'));
const MarketplacePage = lazy(() => import('../pages/MarketplacePage'));
const NotificationsPage = lazy(() => import('../pages/NotificationsPage'));
const KarmaStore = lazy(() => import('../pages/KarmaStore'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));

// Admin Pages
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminUserMgt = lazy(() => import('../pages/admin/AdminUserMgt'));
const AdminTaskMgt = lazy(() => import('../pages/admin/AdminTaskMgt'));
const AdminListingMgt = lazy(() => import('../pages/admin/AdminListingMgt'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/login',
    element: <Suspense fallback={<LoadingFallback />}><Login /></Suspense>,
  },
  {
    path: '/signup',
    element: <Suspense fallback={<LoadingFallback />}><Signup /></Suspense>,
  },
  {
    path: '/forgot-password',
    element: <Suspense fallback={<LoadingFallback />}><ForgotPassword /></Suspense>,
  },
  {
    path: '/reset-password/:token',
    element: <Suspense fallback={<LoadingFallback />}><ResetPassword /></Suspense>,
  },

  // Student Routes
  {
    path: '/',
    element: (
      <RequireAuth>
        <StudentLayout />
      </RequireAuth>
    ),
    children: [
      {
        path: 'dashboard',
        element: <Suspense fallback={<LoadingFallback />}><Dashboard /></Suspense>,
      },
      {
        path: 'earn',
        element: <Suspense fallback={<LoadingFallback />}><Earn /></Suspense>,
      },
      {
          path: 'tasks',
          element: <Suspense fallback={<LoadingFallback />}><Tasks /></Suspense>,
      },
      {
        path: 'earn/task/:id',
        element: <Suspense fallback={<LoadingFallback />}><Tasks /></Suspense>, // Task detail within tasks?
      },
      {
        path: 'earn/post',
        element: <Suspense fallback={<LoadingFallback />}><Tasks /></Suspense>, // Map to post view
      },
      {
        path: 'my-tasks',
        element: <Suspense fallback={<LoadingFallback />}><Tasks /></Suspense>,
      },
      {
        path: 'exchange',
        element: (
            <Suspense fallback={<LoadingFallback />}>
                <MarketplacePage 
                    type="EXCHANGE" 
                    title="Skill & Item Swap" 
                    subtitle="Trade what you have for what you need—no money involved." 
                />
            </Suspense>
        ),
      },
      {
          path: 'marketplace',
          element: (
              <Suspense fallback={<LoadingFallback />}>
                  <MarketplacePage 
                      type="MARKETPLACE" 
                      title="Campus Store" 
                      subtitle="Buy and sell second-hand books, gadgets, and more." 
                  />
              </Suspense>
          ),
      },
      {
          path: 'find-team',
          element: (
              <Suspense fallback={<LoadingFallback />}>
                  <MarketplacePage 
                      type="MENTOR" 
                      title="Project Teams" 
                      subtitle="Find partners for project or study groups." 
                  />
              </Suspense>
          ),
      },
      {
          path: 'lost-and-found',
          element: (
              <Suspense fallback={<LoadingFallback />}>
                  <MarketplacePage 
                      type="LOST_FOUND" 
                      title="Lost & Found" 
                      subtitle="Report and recover items on campus." 
                  />
              </Suspense>
          ),
      },
      {
          path: 'karma-store',
          element: <Suspense fallback={<LoadingFallback />}><KarmaStore /></Suspense>,
      },
      {
          path: 'notifications',
          element: <Suspense fallback={<LoadingFallback />}><NotificationsPage /></Suspense>,
      },
      {
          path: 'profile',
          element: <Suspense fallback={<LoadingFallback />}><ProfilePage /></Suspense>,
      },
    ],
  },

  // Admin Routes
  {
    path: '/admin',
    element: (
      <RequireAdmin>
        <AdminLayout />
      </RequireAdmin>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { 
          path: 'dashboard', 
          element: <Suspense fallback={<LoadingFallback />}><AdminDashboard /></Suspense> 
      },
      { 
          path: 'users', 
          element: <Suspense fallback={<LoadingFallback />}><AdminUserMgt /></Suspense> 
      },
      { 
          path: 'tasks', 
          element: <Suspense fallback={<LoadingFallback />}><AdminTaskMgt /></Suspense> 
      },
      { 
          path: 'disputes', 
          element: <Suspense fallback={<LoadingFallback />}><AdminTaskMgt /></Suspense> 
      },
      { 
          path: 'perks', 
          element: <Suspense fallback={<LoadingFallback />}><AdminListingMgt /></Suspense> 
      },
      { 
          path: 'settings', 
          element: <Suspense fallback={<LoadingFallback />}><AdminDashboard /></Suspense> 
      },
    ],
  },

  // Catch All
  {
    path: '*',
    element: <Suspense fallback={<LoadingFallback />}><NotFound /></Suspense>,
  },
]);
