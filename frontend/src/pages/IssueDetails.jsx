import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Tag,
  ArrowUp,
  MessageSquare,
  SearchX,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useIssues } from '../context/IssueContext.jsx';
import { formatDate, formatRelative } from '../services/api.js';
import StatusBadge from '../components/issues/StatusBadge.jsx';
import SeverityBadge from '../components/issues/SeverityBadge.jsx';

const STATUS_STEPS = ['Pending', 'In Progress', 'Resolved'];

export default function IssueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { getIssueById, toggleUpvote, hasUpvoted } = useIssues();

  const issue = getIssueById(id);

  if (!issue) {
    return (
      <div className="page">
        <div className="card empty-state">
          <SearchX size={36} />
          <h2>Issue not found</h2>
          <p>
            This issue may have been removed, or the link is incorrect. Check the
            ID and try again.
          </p>
          <Link to="/issues" className="btn btn--primary">
            <ArrowLeft size={15} />
            Back to Issues
          </Link>
        </div>
      </div>
    );
  }

  const userId = currentUser?.id || 'guest';
  const upvoted = hasUpvoted(issue.id, userId);
  const currentStep = STATUS_STEPS.indexOf(issue.status);

  return (
    <div className="page page--narrow">
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => navigate(-1)}>
        <ArrowLeft size={15} />
        Back to Issues
      </button>

      <article className="card detail-card">
        <div className="detail-card__badges">
          <StatusBadge status={issue.status} />
          <SeverityBadge severity={issue.severity} />
          <span className="badge badge--outline">
            <Tag size={12} />
            {issue.category}
          </span>
        </div>

        <h2 className="detail-card__title">{issue.title}</h2>

        <div className="detail-meta">
          <span>
            <MapPin size={14} />
            {issue.location}
          </span>
          <span>
            <Calendar size={14} />
            Reported on {formatDate(issue.createdAt)}
          </span>
          <span>
            <MessageSquare size={14} />
            {issue.updates.length} update{issue.updates.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="detail-section">
          <h3>Description</h3>
          <p className="detail-desc">{issue.description}</p>
        </div>

        <div className="detail-section">
          <h3>Progress</h3>
          <ol className="progress-track">
            {STATUS_STEPS.map((step, index) => (
              <li
                key={step}
                className={`progress-track__step ${
                  index <= currentStep ? 'progress-track__step--done' : ''
                }`}
              >
                <span className="progress-track__dot" aria-hidden="true" />
                <span className="progress-track__label">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {issue.updates.length > 0 && (
          <div className="detail-section">
            <h3>Updates</h3>
            <ul className="update-list">
              {issue.updates.map((update, index) => (
                <li key={`${update.at}-${index}`} className="update-list__item">
                  <span className="update-list__date">{formatDate(update.at)}</span>
                  <span>{update.note}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="detail-card__footer">
          <button
            type="button"
            className={`upvote-btn upvote-btn--lg ${upvoted ? 'upvote-btn--active' : ''}`}
            onClick={() => toggleUpvote(issue.id, userId)}
            aria-pressed={upvoted}
          >
            <ArrowUp size={17} />
            <span>
              {issue.upvotes.length} upvote{issue.upvotes.length === 1 ? '' : 's'}
            </span>
          </button>
          <p className="detail-card__reporter">
            Reported by {issue.reporterName} · {formatRelative(issue.createdAt)}
          </p>
        </div>
      </article>
    </div>
  );
}
