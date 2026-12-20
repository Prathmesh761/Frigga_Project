import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, LoaderCircle } from 'lucide-react';
import IssueCard from '../components/issues/IssueCard.jsx';
import IssueFilters from '../components/issues/IssueFilters.jsx';
import { useIssues } from '../context/IssueContext.jsx';

const EMPTY_FILTERS = { search: '', category: '', status: '', severity: '' };

export default function AllIssues() {
  const {
    allIssues,
    allIssuesLoading,
    allIssuesError,
    fetchIssues,
  } = useIssues();
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const filtered = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    return allIssues
      .filter((issue) => {
        const matchesSearch =
          !search ||
          issue.title.toLowerCase().includes(search) ||
          issue.location.toLowerCase().includes(search);
        const matchesCategory = !filters.category || issue.category === filters.category;
        const matchesStatus = !filters.status || issue.status === filters.status;
        const matchesSeverity = !filters.severity || issue.severity === filters.severity;
        return matchesSearch && matchesCategory && matchesStatus && matchesSeverity;
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [allIssues, filters]);

  return (
    <div className="page">
      {allIssuesError && (
        <div className="auth-error" role="alert">
          <AlertCircle size={16} />
          <span>{allIssuesError}</span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={fetchIssues}>
            Retry
          </button>
        </div>
      )}

      {!allIssuesError && (
        <IssueFilters filters={filters} onChange={setFilters} resultCount={filtered.length} />
      )}

      {allIssuesLoading ? (
        <div className="empty-state card" role="status">
          <LoaderCircle size={24} />
          <p>Loading issues...</p>
        </div>
      ) : allIssuesError ? null : filtered.length === 0 ? (
        <div className="empty-state card">
          <h3>No issues found</h3>
          <p>
            {allIssues.length === 0
              ? 'No campus issues have been reported yet.'
              : 'Try adjusting your search or clearing the filters.'}
          </p>
        </div>
      ) : (
        <div className="issue-grid">
          {filtered.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}
    </div>
  );
}
