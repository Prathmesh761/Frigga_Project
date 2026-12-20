const STORAGE_KEYS = {
  issues: 'campuspulse.issues.v1',
  session: 'campuspulse.session.v1',
  token: 'campuspulse.token.v1',
};

export { STORAGE_KEYS };

export const ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
};

export const API_BASE_URL = 'http://localhost:8000/api';

function readJson(response) {
  return response.json().catch(() => ({}));
}

export async function apiRequest(path, options = {}) {
  const token = options.token ?? loadState(STORAGE_KEYS.token, null);
  let body = options.body;

  if (body && typeof body === 'object') {
    body = JSON.stringify(body);
  }

  const headers = {
    ...(body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      body,
      headers,
    });
  } catch (networkError) {
    const error = new Error(
      networkError?.message === 'Failed to fetch'
        ? 'Cannot reach the server. Make sure the backend is running on port 8000.'
        : networkError.message || 'Cannot reach the server.'
    );
    error.status = 0;
    throw error;
  }
  const data = await readJson(response);

  if (!response.ok) {
    const message =
      data.message ||
      data.error ||
      (Array.isArray(data.errors) ? data.errors.map((item) => item.message).join(' ') : '') ||
      'Unable to complete the request.';
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export async function reportIssue(issue) {
  const response = await apiRequest('/issues', {
    method: 'POST',
    body: issue,
  });
  if (!response.issue) {
    throw new Error('The server did not return the created issue.');
  }
  return response.issue;
}

export async function fetchAllIssues() {
  const response = await apiRequest('/issues');
  if (!Array.isArray(response.issues)) {
    throw new Error('The server returned an invalid issues response.');
  }
  return response.issues;
}

export async function fetchMyReports() {
  const response = await apiRequest('/issues/my');
  if (!Array.isArray(response.issues)) {
    throw new Error('The server returned an invalid reports response.');
  }
  return response.issues;
}

export async function fetchAdminIssues() {
  const response = await apiRequest('/issues/admin/all');
  if (!Array.isArray(response.issues)) {
    throw new Error('The server returned an invalid admin issues response.');
  }
  return response.issues;
}

export async function updateIssueStatus(issueId, status) {
  const response = await apiRequest(`/issues/${encodeURIComponent(issueId)}/status`, {
    method: 'PATCH',
    body: { status },
  });
  if (!response.issue) {
    throw new Error('The server did not return the updated issue.');
  }
  return response.issue;
}

export async function fetchDashboardSummary() {
  const response = await apiRequest('/issues/dashboard-summary');
  if (!response.stats || !Array.isArray(response.recentIssues)) {
    throw new Error('The server returned an invalid dashboard summary.');
  }
  return {
    stats: response.stats,
    recentIssues: response.recentIssues,
  };
}

export function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable (private mode); the app still works in memory.
  }
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatRelative(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'just now';
  const hours = Math.floor(minutes / 60);
  if (hours < 1) return `${minutes}m ago`;
  const days = Math.floor(hours / 24);
  if (days < 1) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export function initialsOf(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
