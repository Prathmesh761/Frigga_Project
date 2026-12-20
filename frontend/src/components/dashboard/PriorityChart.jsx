import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useIssues } from '../../context/IssueContext.jsx';

const STATUS_COLORS = {
  Pending: '#1E40AF',
  'In Progress': '#D97706',
  Resolved: '#16A34A',
};

export default function PriorityChart() {
  const { dashboardSummary, dashboardLoading, dashboardError } = useIssues();
  const stats = dashboardSummary?.stats || {};

  const data = [
    { status: 'Pending', count: stats.pendingIssues ?? 0 },
    { status: 'In Progress', count: stats.inProgressIssues ?? 0 },
    { status: 'Resolved', count: stats.resolvedIssues ?? 0 },
  ];

  return (
    <section className="card">
      <div className="card__header">
        <div>
          <h2 className="card__title">Issue Overview</h2>
          <p className="card__subtitle">Current issues by resolution status.</p>
        </div>
      </div>
      {dashboardError ? (
        <p className="empty-note" role="alert">{dashboardError}</p>
      ) : dashboardLoading ? (
        <p className="empty-note" role="status">Loading issue overview...</p>
      ) : (
      <div className="chart-box" role="img" aria-label="Bar chart of issues by status">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <XAxis
              dataKey="status"
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
              tick={{ fill: '#64748B', fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: '#F5F7FB' }}
              contentStyle={{
                borderRadius: 8,
                border: '1px solid #E2E8F0',
                fontSize: 13,
              }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={56}>
              {data.map((entry) => (
                <Cell key={entry.status} fill={STATUS_COLORS[entry.status]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      )}
    </section>
  );
}
