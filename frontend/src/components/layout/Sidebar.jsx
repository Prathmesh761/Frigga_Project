import { NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  AlertTriangle,
  FilePlus2,
  FileText,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { initialsOf } from '../../services/api.js';

const studentNav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/issues', label: 'All Issues', icon: AlertTriangle },
  { to: '/report', label: 'Report Issue', icon: FilePlus2 },
  { to: '/my-reports', label: 'My Reports', icon: FileText },
];

const adminNav = [
  { to: '/admin', label: 'Admin Panel', icon: ShieldCheck },
  { to: '/issues', label: 'All Issues', icon: AlertTriangle },
];

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = currentUser?.role === 'admin' ? adminNav : studentNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {mobileOpen && (
        <div className="sidebar-backdrop" onClick={onCloseMobile} aria-hidden="true" />
      )}
      <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <span className="sidebar__brand-icon">
            <GraduationCap size={22} strokeWidth={2} />
          </span>
          <div>
            <p className="sidebar__brand-name">CampusPulse</p>
            <p className="sidebar__brand-sub">Issue Resolution</p>
          </div>
        </div>

        <nav className="sidebar__nav" aria-label="Main navigation">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
              }
              onClick={onCloseMobile}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__user">
            <span className="avatar">{initialsOf(currentUser?.name || 'C P')}</span>
            <div className="sidebar__user-info">
              <p className="sidebar__user-name">{currentUser?.name}</p>
              <p className="sidebar__user-role">
                {currentUser?.role === 'admin' ? 'Administrator' : 'Student'}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="sidebar__logout"
            onClick={handleLogout}
            aria-label="Log out"
          >
            <LogOut size={16} />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
