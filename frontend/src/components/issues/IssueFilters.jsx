import { CATEGORIES, STATUSES, SEVERITIES } from '../../data/mockIssues.js';
import { Filter, X } from 'lucide-react';

export default function IssueFilters({ filters, onChange, resultCount }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });
  const hasActive =
    filters.search || filters.category || filters.status || filters.severity;

  return (
    <div className="filters">
      <div className="filters__row">
        <label className="field">
          <span className="field__label">Search</span>
          <input
            type="search"
            className="input"
            placeholder="Search by title or location…"
            value={filters.search}
            onChange={(event) => update('search', event.target.value)}
            aria-label="Search issues by title or location"
          />
        </label>

        <label className="field">
          <span className="field__label">Category</span>
          <select
            className="input"
            value={filters.category}
            onChange={(event) => update('category', event.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Status</span>
          <select
            className="input"
            value={filters.status}
            onChange={(event) => update('status', event.target.value)}
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Severity</span>
          <select
            className="input"
            value={filters.severity}
            onChange={(event) => update('severity', event.target.value)}
            aria-label="Filter by severity"
          >
            <option value="">All severities</option>
            {SEVERITIES.map((severity) => (
              <option key={severity} value={severity}>
                {severity}
              </option>
            ))}
          </select>
        </label>

        {hasActive ? (
          <button
            type="button"
            className="btn btn--ghost btn--sm filters__clear"
            onClick={() =>
              onChange({ search: '', category: '', status: '', severity: '' })
            }
          >
            <X size={14} />
            Clear filters
          </button>
        ) : (
          <p className="filters__count">
            <Filter size={14} />
            {resultCount} issue{resultCount === 1 ? '' : 's'}
          </p>
        )}
      </div>
    </div>
  );
}
