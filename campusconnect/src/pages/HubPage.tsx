import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

type HubConfig = {
  title: string;
  headline: string;
  body: string[];
  bullets?: string[];
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  footnote?: string;
};

const HUB_BY_PATH: Record<string, HubConfig> = {
  '/earn': {
    title: 'Earn',
    headline: 'Small jobs & campus gigs',
    body: [
      'Pick up quick tasks others post—help with notes, moving boxes, event setup, or small digital jobs.',
      'You agree on karma points instead of cash, so it stays simple and safe for students.',
    ],
    bullets: [
      'Post what you need and set a karma reward',
      'Students browse open tasks and offer to help',
      'Great for bite-sized freelancing on campus',
    ],
    primaryCta: { label: 'Open task board', to: '/tasks?tab=posted' },
    secondaryCta: { label: 'Post a new task', to: '/tasks?tab=posted&new=1' },
  },
  '/mentor-collaborations': {
    title: 'Mentor & collaborations',
    headline: 'Mentors, juniors & project work—without awkward unpaid intern vibes',
    body: [
      'Mentors can break real projects into small tasks and assign them to juniors. Juniors earn karma and experience; mentors move faster on grunt work and reviews.',
      'Karma keeps it fair: mentors “pay” with points juniors can use elsewhere on CampusConnect, instead of vague “exposure”.',
    ],
    bullets: [
      'Slice projects into micro-tasks (data entry, slides, testing, research)',
      'Offer karma per task so effort is recognized',
      'Manual or in-person work can be tracked as tasks too',
    ],
    primaryCta: { label: 'Use task board for micro-tasks', to: '/tasks?tab=posted&new=1' },
    secondaryCta: { label: 'Back to dashboard', to: '/dashboard' },
  },
  '/marketplace': {
    title: 'Second-hand marketplace',
    headline: 'Books, gadgets & dorm essentials',
    body: [
      'A dedicated space to list and buy second-hand items from other students—textbooks, calculators, bikes, and more.',
      'Listing, messaging, and safe handoff tools are on the roadmap.',
    ],
    primaryCta: { label: 'Back to dashboard', to: '/dashboard' },
    footnote: 'Marketplace listings are not live yet—check back soon.',
  },
  '/exchange': {
    title: 'Exchange of goods',
    headline: 'Swap without money',
    body: [
      'Trade items or skills directly—e.g. swap a textbook for lab notes, or exchange gear you no longer need.',
      'We will add offers, matches, and optional karma-backed swaps in a future update.',
    ],
    primaryCta: { label: 'Back to dashboard', to: '/dashboard' },
    footnote: 'Exchange matching is coming soon.',
  },
  '/lost-found': {
    title: 'Lost & found',
    headline: 'Report and claim items on campus',
    body: [
      'Lost something in a lecture hall or hostel? Post a quick description. Found a wallet or keys? List it so the owner can claim it.',
      'Photo uploads, locations, and moderation will ship in a later release.',
    ],
    primaryCta: { label: 'Back to dashboard', to: '/dashboard' },
    footnote: 'Lost & found posts are not live yet—coming soon.',
  },
};

const HubPage: React.FC = () => {
  const { pathname } = useLocation();
  const cfg = HUB_BY_PATH[pathname];

  if (!cfg) {
    return null;
  }

  return (
    <AuthLayout heading={cfg.title} subheading={cfg.headline}>
      <div className="auth-card dashboard-card hub-page-card">
        <Link to="/dashboard" className="tasks-back-link hub-back">
          ← Dashboard
        </Link>
        {cfg.body.map((p, i) => (
          <p key={i} className="hub-body">
            {p}
          </p>
        ))}
        {cfg.bullets && cfg.bullets.length > 0 && (
          <ul className="hub-bullets">
            {cfg.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        <div className="hub-cta-row">
          {cfg.primaryCta && (
            <Link to={cfg.primaryCta.to} className="btn-primary hub-cta-btn">
              {cfg.primaryCta.label}
            </Link>
          )}
          {cfg.secondaryCta && (
            <Link to={cfg.secondaryCta.to} className="logout-btn hub-cta-secondary">
              {cfg.secondaryCta.label}
            </Link>
          )}
        </div>
        {cfg.footnote && <p className="hub-footnote">{cfg.footnote}</p>}
      </div>
    </AuthLayout>
  );
};

export default HubPage;
