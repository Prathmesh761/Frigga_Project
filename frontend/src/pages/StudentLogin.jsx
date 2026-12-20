import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, UserRound } from 'lucide-react';
import LoginForm from '../components/auth/LoginForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { ROLES } from '../services/api.js';

export default function StudentLogin() {
  const { login, error, setError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (credentials) => {
    const user = await login({ ...credentials, role: ROLES.STUDENT });
    if (user) navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__brand">
          <span className="sidebar__brand-icon"><GraduationCap size={22} /></span>
          <h1>CampusPulse</h1>
          <p>Smart Campus Issue Resolution System</p>
        </div>
        <h2 className="auth-card__heading"><UserRound size={18} />Student Login</h2>
        <LoginForm
          roleLabel="Login"
          roleIcon={UserRound}
          onSubmit={handleSubmit}
          error={error}
          clearError={() => setError('')}
          footer={
            <p className="auth-switch">
              New to CampusPulse? <Link to="/signup">Create a student account</Link>
            </p>
          }
        />
        <p className="auth-switch"><Link to="/login">Back to login options</Link></p>
      </div>
    </div>
  );
}
