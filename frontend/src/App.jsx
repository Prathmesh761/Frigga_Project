import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import { ROLES } from './services/api.js';
import DashboardLayout from './components/layout/DashboardLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AllIssues from './pages/AllIssues.jsx';
import ReportIssue from './pages/ReportIssue.jsx';
import IssueDetails from './pages/IssueDetails.jsx';
import MyReports from './pages/MyReports.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import Login from './pages/Login.jsx';
import StudentLogin from './pages/StudentLogin.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Signup from './pages/Signup.jsx';
import { RedirectIfAuthed, RequireAuth } from './components/auth/ProtectedRoute.jsx';

// The landing page for each role once signed in.
const homeFor = (user) => (user?.role === ROLES.ADMIN ? '/admin' : '/dashboard');

// Sends "/" to the right home for the signed-in role.
function HomeRedirect() {
  const { currentUser, loading } = useAuth();
  if (loading) return <div className="auth-loading">Loading...</div>;
  if (!currentUser) return <Navigate to="/login" replace />;
  return <Navigate to={homeFor(currentUser)} replace />;
}

export default function App() {
  return (
    <Routes>
            <Route element={<RedirectIfAuthed />}>
              <Route path="/login" element={<Login />} />
              <Route path="/login/student" element={<StudentLogin />} />
              <Route path="/login/admin" element={<AdminLogin />} />
              <Route path="/signup" element={<Signup />} />
            </Route>
            <Route element={<RequireAuth />}>
              <Route element={<DashboardLayout />}>
                <Route path="/" element={<HomeRedirect />} />
                <Route path="/issues" element={<AllIssues />} />
                <Route path="/issues/:id" element={<IssueDetails />} />
                {/* Student-only pages */}
                <Route element={<RequireAuth role={ROLES.STUDENT} />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/report" element={<ReportIssue />} />
                  <Route path="/my-reports" element={<MyReports />} />
                </Route>
                {/* Admin-only pages */}
                <Route element={<RequireAuth role={ROLES.ADMIN} />}>
                  <Route path="/admin" element={<AdminPanel />} />
                </Route>
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
