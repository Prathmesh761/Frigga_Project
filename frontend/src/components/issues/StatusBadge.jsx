export default function StatusBadge({ status }) {
  const tone =
    status === 'Resolved'
      ? 'success'
      : status === 'In Progress'
        ? 'warning'
        : 'info';
  return <span className={`badge badge--${tone}`}>{status}</span>;
}
