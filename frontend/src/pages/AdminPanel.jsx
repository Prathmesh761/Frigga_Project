import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Flame,
  Inbox,
  Loader2,
  LoaderCircle,
} from 'lucide-react';
import { useIssues } from '../context/IssueContext.jsx';
import { calculatePriority, priorityLabel } from '../utils/priority.js';
import { formatDate } from '../services/api.js';
import StatCard from '../components/dashboard/StatCard.jsx';
import StatusBadge from '../components/issues/StatusBadge.jsx';
import SeverityBadge from '../components/issues/SeverityBadge.jsx';
import { CATEGORIES, SEVERITIES } from '../data/mockIssues.js';

const STATUSES = ['Pending', 'In Progress', 'Resolved'];
const EMPTY_FILTERS = { search: '', category: '', status: '', severity: '' };

export default function AdminPanel() {
  const {
    adminIssues,
    adminIssuesLoading,
    adminIssuesError,
    fetchAdminIssues,
    updateIssueStatus,
  } = useIssues();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortOrder, setSortOrder] = useState('newest');
  const [updatingIssueId, setUpdatingIssueId] = useState('');
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    fetchAdminIssues();
  }, [fetchAdminIssues]);

  const stats = {
    total: adminIssues.length,
    pending: adminIssues.filter((issue) => issue.status === 'Pending').length,
    inProgress: adminIssues.filter((issue) => issue.status === 'In Progress').length,
    resolved: adminIssues.filter((issue) => issue.status === 'Resolved').length,
    highPriority: adminIssues.filter(
      (issue) => issue.severity === 'High' && issue.status !== 'Resolved'
    ).length,
  };

  const rows = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    return adminIssues
      .filter((issue) => {
        const matchesSearch =
          !search ||
          issue.title.toLowerCase().includes(search) ||
          issue.location.toLowerCase().includes(search) ||
          issue.description.toLowerCase().includes(search) ||
          issue.reporterName.toLowerCase().includes(search) ||
          issue.reporterEmail.toLowerCase().includes(search);
        const matchesCategory = !filters.category || issue.category === filters.category;
        const matchesStatus = !filters.status || issue.status === filters.status;
        const matchesSeverity = !filters.severity || issue.severity === filters.severity;
        return matchesSearch && matchesCategory && matchesStatus && matchesSeverity;
      })
      .map((issue) => ({ ...issue, priority: calculatePriority(issue) }))
      .sort((a, b) => {
        const dateDifference = new Date(b.createdAt) - new Date(a.createdAt);
        if (sortOrder === 'newest') return dateDifference;
        if (sortOrder === 'oldest') return -dateDifference;
        return b.priority - a.priority;
      });
  }, [adminIssues, filters, sortOrder]);

  const changeStatus = async (issue, status) => {
    setUpdatingIssueId(issue.id);
    setFeedback(null);
    try {
      await updateIssueStatus(issue.id, status);
      setFeedback({ type: 'success', message: `Issue "${issue.title}" is now ${status}.` });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Unable to update issue status.' });
    } finally {
      setUpdatingIssueId('');
    }
  };

  return (
    <div className="page">
      {feedback && (
        <div className={feedback.type === 'error' ? 'auth-error' : 'empty-note'} role={feedback.type === 'error' ? 'alert' : 'status'}>
          {feedback.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="stat-grid">
        <StatCard icon={Inbox} value={stats.total} label="Total Issues" tone="primary" />
        <StatCard icon={AlertTriangle} value={stats.pending} label="Pending" tone="neutral" />
        <StatCard icon={Loader2} value={stats.inProgress} label="In Progress" tone="warning" />
        <StatCard icon={CheckCircle2} value={stats.resolved} label="Resolved" tone="success" />
        <StatCard icon={Flame} value={stats.highPriority} label="High Priority" tone="danger" />
      </div>

      <div className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Issue Management</h2>
            <p className="card__subtitle">
              Review reports from all students and update their status.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={fetchAdminIssues}
            disabled={adminIssuesLoading}
          >
            Refresh
          </button>
        </div>

        <div className="filters filters--flat">
          <div className="filters__row">
            <label className="field">
              <span className="field__label">Search</span>
              <input
                type="search"
                className="input"
                placeholder="Search title, location or reporter"
                value={filters.search}
                onChange={(event) => setFilters({ ...filters, search: event.target.value })}
                aria-label="Search issues by title, location or reporter"
              />
            </label>
            <label className="field">
              <span className="field__label">Category</span>
              <select
                className="input"
                value={filters.category}
                onChange={(event) => setFilters({ ...filters, category: event.target.value })}
                aria-label="Filter by category"
              >
                <option value="">All categories</option>
                {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label className="field">
              <span className="field__label">Status</span>
              <select
                className="input"
                value={filters.status}
                onChange={(event) => setFilters({ ...filters, status: event.target.value })}
                aria-label="Filter by status"
              >
                <option value="">All Issues ({stats.total})</option>
                {STATUSES.map((status) => {
                  const count = status === 'Pending'
                    ? stats.pending
                    : status === 'In Progress'
                      ? stats.inProgress
                      : stats.resolved;
                  return <option key={status} value={status}>{status} ({count})</option>;
                })}
              </select>
            </label>
            <label className="field">
              <span className="field__label">Severity</span>
              <select
                className="input"
                value={filters.severity}
                onChange={(event) => setFilters({ ...filters, severity: event.target.value })}
                aria-label="Filter by severity"
              >
                <option value="">All severities</option>
                {SEVERITIES.map((severity) => <option key={severity} value={severity}>{severity}</option>)}
              </select>
            </label>
            <label className="field">
              <span className="field__label">Sort by</span>
              <select
                className="input"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                aria-label="Sort issues"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="priority">Smart priority</option>
              </select>
            </label>
          </div>
        </div>

        {adminIssuesError ? (
          <div className="auth-error" role="alert">
            <AlertCircle size={16} />
            <span>{adminIssuesError}</span>
            <button type="button" className="btn btn--ghost btn--sm" onClick={fetchAdminIssues}>
              Retry
            </button>
          </div>
        ) : adminIssuesLoading ? (
          <div className="empty-state" role="status">
            <LoaderCircle size={24} />
            <p>Loading issues...</p>
          </div>
        ) : rows.length === 0 ? (
          <p className="empty-note">
            {adminIssues.length === 0
              ? 'No campus issues have been reported yet.'
              : 'No issues match the current filters.'}
          </p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Issue</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Severity</th>
                  <th>Priority Score</th>
                  <th>Status</th>
                  <th>Reported by</th>
                  <th>Reported</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((issue) => {
                  const badge = priorityLabel(issue.priority);
                  const isUpdating = updatingIssueId === issue.id;
                  return (
                    <tr key={issue.id}>
                      <td className="table__title-cell">
                        <strong>{issue.title}</strong>
                        <br />
                        <span className="table__muted">{issue.description}</span>
                      </td>
                      <td>{issue.category}</td>
                      <td>{issue.location}</td>
                      <td><SeverityBadge severity={issue.severity} /></td>
                      <td>
                        <span className={`priority-pill priority-pill--${badge.tone}`}>
                          {issue.priority}
                        </span>
                      </td>
                      <td><StatusBadge status={issue.status} /></td>
                      <td>
                        {issue.reporterName || 'Unknown'}
                        {issue.reporterEmail && <><br /><span className="table__muted">{issue.reporterEmail}</span></>}
                      </td>
                      <td>{formatDate(issue.createdAt)}</td>
                      <td>
                        {issue.status === 'Pending' && (
                          <button
                            type="button"
                            className="btn btn--ghost btn--sm"
                            onClick={() => changeStatus(issue, 'In Progress')}
                            disabled={isUpdating || Boolean(updatingIssueId)}
                          >
                            {isUpdating ? <LoaderCircle size={14} /> : 'Start work'}
                          </button>
                        )}
                        {issue.status !== 'Resolved' && (
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={() => changeStatus(issue, 'Resolved')}
                            disabled={isUpdating || Boolean(updatingIssueId)}
                          >
                            {isUpdating ? <LoaderCircle size={14} /> : 'Resolve'}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
