import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useIssues } from '../../context/IssueContext.jsx';
import { initialsOf } from '../../services/api.js';

const PAGE_META = {
  '/dashboard': {
    title: 'Dashboard',
    description: 'A quick overview of campus issues and activity.',
  },
  '/issues': {
    title: 'All Issues',
    description: 'Browse, search and upvote problems reported across campus.',
  },
  '/report': {
    title: 'Report Issue',
    description: 'Let the campus team know about a problem you found.',
  },
  '/my-reports': {
    title: 'My Reports',
    description: 'Track the issues you have submitted and their progress.',
  },
  '/admin': {
    title: 'Admin Panel',
    description: 'Review reported issues and update their resolution status.',
  },
};

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const { currentUser } = useAuth();
  const { issues, getIssuesByReporter } = useIssues();
  const [showNotifications, setShowNotifications] = useState(false);

  const meta = PAGE_META[pathname] || {
    title: 'CampusPulse',
    description: 'Smart Campus Issue Resolution System.',
  };

  // Students see open issues they reported; admins see every open issue.
  const watchlist =
    currentUser?.role === 'admin'
      ? issues
      : getIssuesByReporter(currentUser?.email || '');
  const openIssues = watchlist
    .filter((issue) => issue.status !== 'Resolved')
    .slice(0, 4);

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button
          type="button"
          className="navbar__menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="navbar__title">{meta.title}</h1>
          <p className="navbar__subtitle">{meta.description}</p>
        </div>
      </div>

      <div className="navbar__right">
        {pathname === '/issues' && (
          <label className="navbar__search" aria-label="Search issues">
            <Search size={16} />
            <input type="search" placeholder="Search issues…" tabIndex={-1} />
          </label>
        )}

        <div className="navbar__notifications">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setShowNotifications((open) => !open)}
            aria-label={`Notifications (${openIssues.length} open issues)`}
          >
            <Bell size={18} />
            {openIssues.length > 0 && (
              <span className="icon-btn__badge">{openIssues.length}</span>
            )}
          </button>
          {showNotifications && (
            <div className="navbar__dropdown">
              <p className="navbar__dropdown-title">Open issues</p>
              {openIssues.length === 0 ? (
                <p className="navbar__dropdown-empty">Nothing needs attention right now.</p>
              ) : (
                openIssues.map((issue) => (
                  <a
                    key={issue.id}
                    href={`/issues/${issue.id}`}
                    className="navbar__dropdown-item"
                    onClick={() => setShowNotifications(false)}
                  >
                    <span className="navbar__dropdown-dot" aria-hidden="true" />
                    <span>{issue.title}</span>
                  </a>
                ))
              )}
            </div>
          )}
        </div>

        <div className="navbar__profile">
          <span className="avatar avatar--sm">
            {initialsOf(currentUser?.name || 'CP')}
          </span>
          <div className="navbar__profile-info">
            <p className="navbar__profile-name">{currentUser?.name}</p>
            <p className="navbar__profile-role">
              {currentUser?.role === 'admin' ? 'Administrator' : 'Student'}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
