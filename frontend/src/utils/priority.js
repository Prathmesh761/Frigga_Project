// Smart Priority Score: a single number that helps the admin decide which
// issues to act on first. It combines three signals:
//   - severity (how bad the problem is)
//   - upvotes  (how many students are affected / care)
//   - age      (older unresolved issues deserve attention too)
export function calculatePriority(issue) {
  const severityPoints = {
    Low: 1,
    Medium: 3,
    High: 5,
    Critical: 7,
  };

  const ageInDays =
    (Date.now() - new Date(issue.createdAt).getTime()) /
    (1000 * 60 * 60 * 24);

  return (
    severityPoints[issue.severity] * 10 +
    issue.upvotes.length * 2 +
    Math.floor(ageInDays)
  );
}

export const priorityLabel = (score) => {
  if (score >= 70) return { label: 'Critical', tone: 'danger' };
  if (score >= 50) return { label: 'Urgent', tone: 'warning' };
  return { label: 'Normal', tone: 'neutral' };
};
