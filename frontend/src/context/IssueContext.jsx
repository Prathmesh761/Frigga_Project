import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { seedIssues } from '../data/mockIssues.js';
import {
  fetchAllIssues as requestAllIssues,
  fetchAdminIssues as requestAdminIssues,
  fetchDashboardSummary as requestDashboardSummary,
  fetchMyReports as requestMyReports,
  reportIssue,
  updateIssueStatus as requestUpdateIssueStatus,
  STORAGE_KEYS,
  loadState,
  saveState,
} from '../services/api.js';

const IssueContext = createContext(null);

const loadIssues = () => {
  const stored = loadState(STORAGE_KEYS.issues, null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  return seedIssues;
};

const normalizeIssue = (issue) => {
  const reporter = issue.reportedBy || {};
  return {
    ...issue,
    id: issue.id || issue._id,
    status: issue.status,
    reporterName: reporter.name || issue.reporterName || '',
    reporterEmail: reporter.email || issue.reporterEmail || '',
    upvotes: Array.isArray(issue.upvotes)
      ? issue.upvotes
      : Array.from({ length: Number(issue.upvotes) || 0 }, (_, index) => `stored-${index}`),
    updates: issue.updates || [],
  };
};

const normalizeDashboardIssue = (issue) => ({
  ...normalizeIssue(issue),
  status: issue.status,
});

export function IssueProvider({ children }) {
  const [issues, setIssues] = useState(loadIssues);
  const [allIssues, setAllIssues] = useState([]);
  const [myReports, setMyReports] = useState([]);
  const [allIssuesLoading, setAllIssuesLoading] = useState(false);
  const [myReportsLoading, setMyReportsLoading] = useState(false);
  const [allIssuesError, setAllIssuesError] = useState('');
  const [myReportsError, setMyReportsError] = useState('');
  const [adminIssues, setAdminIssues] = useState([]);
  const [adminIssuesLoading, setAdminIssuesLoading] = useState(false);
  const [adminIssuesError, setAdminIssuesError] = useState('');
  const [dashboardSummary, setDashboardSummary] = useState(null);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState('');

  const fetchIssues = useCallback(async () => {
    setAllIssuesLoading(true);
    setAllIssuesError('');
    try {
      const received = await requestAllIssues();
      const normalized = received.map(normalizeIssue);
      setAllIssues(normalized);
      return normalized;
    } catch (error) {
      setAllIssuesError(error.message || 'Unable to load issues.');
      return [];
    } finally {
      setAllIssuesLoading(false);
    }
  }, []);

  const fetchReports = useCallback(async () => {
    setMyReportsLoading(true);
    setMyReportsError('');
    try {
      const received = await requestMyReports();
      const normalized = received.map(normalizeIssue);
      setMyReports(normalized);
      return normalized;
    } catch (error) {
      setMyReportsError(error.message || 'Unable to load your reports.');
      return [];
    } finally {
      setMyReportsLoading(false);
    }
  }, []);

  const fetchAdminIssues = useCallback(async () => {
    setAdminIssuesLoading(true);
    setAdminIssuesError('');
    try {
      const received = await requestAdminIssues();
      const normalized = received.map(normalizeIssue);
      setAdminIssues(normalized);
      return normalized;
    } catch (error) {
      setAdminIssuesError(error.message || 'Unable to load admin issues.');
      return [];
    } finally {
      setAdminIssuesLoading(false);
    }
  }, []);

  const fetchDashboard = useCallback(async () => {
    setDashboardLoading(true);
    setDashboardError('');
    try {
      const summary = await requestDashboardSummary();
      const normalizedSummary = {
        stats: summary.stats,
        recentIssues: summary.recentIssues.map(normalizeDashboardIssue),
      };
      setDashboardSummary(normalizedSummary);
      return normalizedSummary;
    } catch (error) {
      setDashboardError(error.message || 'Unable to load dashboard data.');
      return null;
    } finally {
      setDashboardLoading(false);
    }
  }, []);

  const persist = (next) => {
    setIssues(next);
    saveState(STORAGE_KEYS.issues, next);
  };

  const addIssue = useCallback(async (draft) => {
    const savedIssue = await reportIssue(draft);
    const newIssue = normalizeIssue(savedIssue);
    setIssues((currentIssues) => {
      const next = [newIssue, ...currentIssues];
      saveState(STORAGE_KEYS.issues, next);
      return next;
    });
    setAllIssues((currentIssues) => [newIssue, ...currentIssues]);
    setMyReports((currentReports) => [newIssue, ...currentReports]);
    setDashboardSummary((current) =>
      current
        ? {
            stats: {
              ...current.stats,
              totalIssues: current.stats.totalIssues + 1,
              pendingIssues:
                savedIssue.status === 'Pending'
                  ? current.stats.pendingIssues + 1
                  : current.stats.pendingIssues,
            },
            recentIssues: [normalizeDashboardIssue(savedIssue), ...current.recentIssues].slice(0, 5),
          }
        : current
    );
    return newIssue;
  }, []);

  const toggleUpvote = useCallback(
    (issueId, userId) => {
      persist(
        issues.map((issue) => {
          if (issue.id !== issueId) return issue;
          const hasUpvoted = issue.upvotes.includes(userId);
          return {
            ...issue,
            upvotes: hasUpvoted
              ? issue.upvotes.filter((id) => id !== userId)
              : [...issue.upvotes, userId],
          };
        })
      );
    },
    [issues]
  );

  const updateStatus = useCallback(
    (issueId, status, note) => {
      persist(
        issues.map((issue) => {
          if (issue.id !== issueId) return issue;
          const update = {
            at: new Date().toISOString(),
            note: note || `Status changed to "${status}".`,
          };
          return { ...issue, status, updates: [...issue.updates, update] };
        })
      );
    },
    [issues]
  );

  const updateIssueStatus = useCallback(async (issueId, status) => {
    const savedIssue = normalizeIssue(await requestUpdateIssueStatus(issueId, status));
    const updateIfPresent = (items) =>
      items.map((issue) => (issue.id === savedIssue.id ? { ...issue, ...savedIssue } : issue));

    setAdminIssues(updateIfPresent);
    setAllIssues(updateIfPresent);
    setMyReports(updateIfPresent);
    setDashboardSummary((current) =>
      current
        ? {
            ...current,
            recentIssues: current.recentIssues.map((issue) =>
              issue.id === savedIssue.id ? { ...issue, ...savedIssue } : issue
            ),
          }
        : current
    );
    await fetchDashboard();
    return savedIssue;
  }, [fetchDashboard]);

  const getIssueById = useCallback(
    (issueId) =>
      issues.find((issue) => issue.id === issueId) ||
      allIssues.find((issue) => issue.id === issueId) ||
      myReports.find((issue) => issue.id === issueId) ||
      dashboardSummary?.recentIssues.find((issue) => issue.id === issueId),
    [issues, allIssues, myReports, dashboardSummary]
  );

  const getIssuesByReporter = useCallback(
    (email) => issues.filter((issue) => issue.reporterEmail === email),
    [issues]
  );

  const hasUpvoted = useCallback(
    (issueId, userId) => {
      const issue = issues.find((item) => item.id === issueId);
      return Boolean(issue && issue.upvotes.includes(userId));
    },
    [issues]
  );

  const resetDemoData = useCallback(() => {
    persist(seedIssues);
  }, []);

  const value = useMemo(
    () => ({
      issues,
      allIssues,
      myReports,
      adminIssues,
      allIssuesLoading,
      myReportsLoading,
      adminIssuesLoading,
      allIssuesError,
      myReportsError,
      adminIssuesError,
      dashboardSummary,
      dashboardLoading,
      dashboardError,
      fetchIssues,
      fetchReports,
      fetchAdminIssues,
      fetchDashboard,
      addIssue,
      toggleUpvote,
      updateStatus,
      updateIssueStatus,
      getIssueById,
      getIssuesByReporter,
      hasUpvoted,
      resetDemoData,
    }),
    [
      issues,
      allIssues,
      myReports,
      adminIssues,
      allIssuesLoading,
      myReportsLoading,
      adminIssuesLoading,
      allIssuesError,
      myReportsError,
      adminIssuesError,
      dashboardSummary,
      dashboardLoading,
      dashboardError,
      fetchIssues,
      fetchReports,
      fetchAdminIssues,
      fetchDashboard,
      addIssue,
      toggleUpvote,
      updateStatus,
      updateIssueStatus,
      getIssueById,
      getIssuesByReporter,
      hasUpvoted,
      resetDemoData,
    ]
  );

  return <IssueContext.Provider value={value}>{children}</IssueContext.Provider>;
}

export function useIssues() {
  const context = useContext(IssueContext);
  if (!context) throw new Error('useIssues must be used within an IssueProvider');
  return context;
}
