import { Link } from 'react-router-dom';
import { MapPin, ArrowUp } from 'lucide-react';
import { useIssues } from '../../context/IssueContext.jsx';
import { formatRelative } from '../../services/api.js';
import StatusBadge from '../issues/StatusBadge.jsx';
import SeverityBadge from '../issues/SeverityBadge.jsx';

export default function RecentIssues({ limit = 5 }) {
  const { dashboardSummary, dashboardLoading, dashboardError } = useIssues();
  const recent = (dashboardSummary?.recentIssues || []).slice(0, limit);

  return (
    <section className="card">
      <div className="card__header">
        <div>
          <h2 className="card__title">Recent Issues</h2>
          <p className="card__subtitle">The latest problems reported on campus.</p>
        </div>
        <Link to="/issues" className="btn btn--ghost btn--sm">
          View all
        </Link>
      </div>

      {dashboardError ? (
        <p className="empty-note" role="alert">{dashboardError}</p>
      ) : dashboardLoading ? (
        <p className="empty-note" role="status">Loading recent issues...</p>
      ) : recent.length === 0 ? (
        <p className="empty-note">No issues have been reported yet.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Issue</th>
                <th>Category</th>
                <th>Location</th>
                <th>Status</th>
                <th>Severity</th>
                <th>Reporter</th>
                <th>Reported</th>
                <th className="table__right">Upvotes</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((issue) => (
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
                  <td><StatusBadge status={issue.status} /></td>
                  <td><SeverityBadge severity={issue.severity} /></td>
                  <td>{issue.reporterName || '—'}</td>
                  <td>{formatRelative(issue.createdAt)}</td>
                  <td className="table__right">
                    <span className="table__upvotes">
                      <ArrowUp size={13} />
                      {issue.upvotes.length}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
