import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, ShieldCheck } from 'lucide-react';
import LoginForm from '../components/auth/LoginForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { ROLES } from '../services/api.js';

export default function AdminLogin() {
  const { login, error, setError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (credentials) => {
    const user = await login({ ...credentials, role: ROLES.ADMIN });
    if (user) navigate('/admin');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__brand">
          <span className="sidebar__brand-icon"><GraduationCap size={22} /></span>
          <h1>CampusPulse</h1>
          <p>Smart Campus Issue Resolution System</p>
        </div>
        <h2 className="auth-card__heading"><ShieldCheck size={18} />Admin Login</h2>
        <LoginForm
          roleLabel="Admin Login"
          roleIcon={ShieldCheck}
          onSubmit={handleSubmit}
          error={error}
          clearError={() => setError('')}
        />
        <p className="auth-switch"><Link to="/login">Back to login options</Link></p>
      </div>
    </div>
  );
}
