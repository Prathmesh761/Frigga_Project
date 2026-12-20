/* eslint-disable react/prop-types */
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROLES } from '../../services/api.js';

export function RequireAuth({ role }) {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="auth-loading">Loading...</div>;
  if (!currentUser) return <Navigate to="/login" replace state={{ from: location }} />;
  if (role && currentUser.role !== role) {
    return <Navigate to={currentUser.role === ROLES.ADMIN ? '/admin' : '/dashboard'} replace />;
  }
  return <Outlet />;
}

export function RedirectIfAuthed() {
  const { currentUser, loading } = useAuth();
  if (loading) return <div className="auth-loading">Loading...</div>;
  if (currentUser) {
    return (
      <Navigate
        to={currentUser.role === ROLES.ADMIN ? '/admin' : '/dashboard'}
        replace
      />
    );
  }
  return <Outlet />;
}
