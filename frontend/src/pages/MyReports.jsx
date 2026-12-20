import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, FileText, LoaderCircle, MapPin, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useIssues } from '../context/IssueContext.jsx';
import { formatDate } from '../services/api.js';
import StatusBadge from '../components/issues/StatusBadge.jsx';
import SeverityBadge from '../components/issues/SeverityBadge.jsx';

export default function MyReports() {
  const { currentUser, token } = useAuth();
  const {
    myReports,
    myReportsLoading,
    myReportsError,
    fetchReports,
  } = useIssues();

  useEffect(() => {
    fetchReports();
  }, [fetchReports, currentUser?.id, token]);

  const myIssues = [...myReports].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  if (myReportsLoading) {
    return (
      <div className="page">
        <div className="card empty-state" role="status">
          <LoaderCircle size={24} />
          <p>Loading your reports...</p>
        </div>
      </div>
    );
  }

  if (myReportsError) {
    return (
      <div className="page">
        <div className="auth-error" role="alert">
          <AlertCircle size={16} />
          <span>{myReportsError}</span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={fetchReports}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (myIssues.length === 0) {
    return (
      <div className="page">
        <div className="card empty-state">
          <FileText size={36} />
          <h2>No reports yet</h2>
          <p>
            You have not reported any campus issues so far. Spotted something
            broken on campus? Let the team know.
          </p>
          <Link to="/report" className="btn btn--primary">
            Report your first issue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Reports by {currentUser?.name}</h2>
            <p className="card__subtitle">
              {myIssues.length} issue{myIssues.length === 1 ? '' : 's'} submitted.
            </p>
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Issue</th>
                <th>Category</th>
                <th>Location</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Severity</th>
                <th className="table__right">Action</th>
              </tr>
            </thead>
            <tbody>
              {myIssues.map((issue) => (
                <tr key={issue.id}>
                  <td>
                    <Link to={`/issues/${issue.id}`} className="table__link">
                      {issue.title}
                    </Link>
                  </td>
                  <td>{issue.category}</td>
                  <td>
                    <span className="table__muted">
                      <MapPin size={13} />
                      {issue.location}
                    </span>
                  </td>
                  <td>{formatDate(issue.createdAt)}</td>
                  <td><StatusBadge status={issue.status} /></td>
                  <td><SeverityBadge severity={issue.severity} /></td>
                  <td className="table__right">
                    <Link to={`/issues/${issue.id}`} className="btn btn--ghost btn--sm">
                      View Details
                      <ArrowUpRight size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
