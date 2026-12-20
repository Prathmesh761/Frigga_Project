export default function SeverityBadge({ severity }) {
  const tone =
    severity === 'High' ? 'danger' : severity === 'Medium' ? 'warning' : 'neutral';
  return <span className={`badge badge--${tone}`}>{severity}</span>;
}
