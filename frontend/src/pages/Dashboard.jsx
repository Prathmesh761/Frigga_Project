import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Clock3,
  Plus,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useIssues } from '../context/IssueContext.jsx';
import StatCard from '../components/dashboard/StatCard.jsx';
import RecentIssues from '../components/dashboard/RecentIssues.jsx';
import PriorityChart from '../components/dashboard/PriorityChart.jsx';

export default function Dashboard() {
  const { currentUser, token } = useAuth();
  const { dashboardSummary, dashboardLoading, dashboardError, fetchDashboard } = useIssues();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard, currentUser?.id, token]);

  const firstName = currentUser?.name?.split(' ')[0] || 'there';
  const stats = dashboardSummary?.stats || {};
  const displayValue = (value) => {
    if (dashboardLoading) return '...';
    return value ?? 0;
  };

  return (
    <div className="page">
      <section className="welcome card">
        <div className="welcome__text">
          <h2>Welcome back, {firstName}</h2>
          <p>
            Here is what is happening on campus today. Report a new problem or
            keep track of the issues that matter to you.
          </p>
        </div>
        <Link to="/report" className="btn btn--primary">
          <Plus size={16} />
          Report New Issue
        </Link>
      </section>

      {dashboardError && (
        <div className="auth-error" role="alert">
          <AlertCircle size={16} />
          <span>{dashboardError}</span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={fetchDashboard}>
            Retry
          </button>
        </div>
      )}

      <div className="stat-grid">
        <StatCard icon={AlertTriangle} value={displayValue(stats.totalIssues)} label="Total Issues" tone="primary" />
        <StatCard icon={Clock3} value={displayValue(stats.pendingIssues)} label="Pending" tone="primary" />
        <StatCard icon={Loader2} value={displayValue(stats.inProgressIssues)} label="In Progress" tone="warning" />
        <StatCard icon={CheckCircle2} value={displayValue(stats.resolvedIssues)} label="Resolved" tone="success" />
      </div>

      <div className="dashboard-grid">
        <RecentIssues />
        <PriorityChart />
      </div>
    </div>
  );
}
