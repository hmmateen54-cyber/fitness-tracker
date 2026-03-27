export function StatCard({ label, value, helper }) {
  return (
    <article className="stat-card">
      <p className="eyebrow">{label}</p>
      <h3 className="stat-value">{value}</h3>
      <span className="stat-helper">{helper}</span>
    </article>
  );
}
