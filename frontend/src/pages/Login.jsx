import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck, UserRound } from 'lucide-react';

export default function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__brand">
          <span className="sidebar__brand-icon">
            <GraduationCap size={22} />
          </span>
          <h1>CampusPulse</h1>
          <p>Smart Campus Issue Resolution System</p>
        </div>

          <div className="auth-roles">
            <h2 className="auth-card__heading">Choose how you want to log in</h2>
            <Link to="/login/student" className="auth-role">
              <span className="auth-role__icon">
                <UserRound size={20} />
              </span>
              <span className="auth-role__text">
                <span className="auth-role__title">Student Login</span>
                <span className="auth-role__sub">
                  Report and track issues on campus
                </span>
              </span>
            </Link>
            <Link to="/login/admin" className="auth-role">
              <span className="auth-role__icon auth-role__icon--admin">
                <ShieldCheck size={20} />
              </span>
              <span className="auth-role__text">
                <span className="auth-role__title">Admin Login</span>
                <span className="auth-role__sub">
                  Review and resolve reported issues
                </span>
              </span>
            </Link>
          </div>
      </div>
    </div>
  );
}
