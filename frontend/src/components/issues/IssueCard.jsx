import { Link, useNavigate } from 'react-router-dom';
import { MapPin, ArrowUp, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useIssues } from '../../context/IssueContext.jsx';
import { formatRelative } from '../../services/api.js';
import StatusBadge from './StatusBadge.jsx';
import SeverityBadge from './SeverityBadge.jsx';

export default function IssueCard({ issue }) {
  const { currentUser } = useAuth();
  const { toggleUpvote, hasUpvoted } = useIssues();
  const navigate = useNavigate();

  const userId = currentUser?.id || 'guest';
  const upvoted = hasUpvoted(issue.id, userId);

  return (
    <article className="issue-card">
      <div className="issue-card__top">
        <div className="issue-card__badges">
          <StatusBadge status={issue.status} />
          <SeverityBadge severity={issue.severity} />
          <span className="badge badge--outline">{issue.category}</span>
        </div>
        <span className="issue-card__time">{formatRelative(issue.createdAt)}</span>
      </div>

      <h3 className="issue-card__title">
        <Link to={`/issues/${issue.id}`}>{issue.title}</Link>
      </h3>
      <p className="issue-card__desc">{issue.description}</p>

      <p className="issue-card__location">
        <MapPin size={14} />
        <span>{issue.location}</span>
      </p>

      <div className="issue-card__footer">
        <button
          type="button"
          className={`upvote-btn ${upvoted ? 'upvote-btn--active' : ''}`}
          onClick={() => toggleUpvote(issue.id, userId)}
          aria-pressed={upvoted}
          aria-label={`${upvoted ? 'Remove upvote from' : 'Upvote'} ${issue.title}`}
        >
          <ArrowUp size={15} />
          <span>{issue.upvotes.length}</span>
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => navigate(`/issues/${issue.id}`)}
        >
          View Details
          <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
}
