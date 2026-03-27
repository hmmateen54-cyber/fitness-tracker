export function SimpleChart({ title, data, keyName, suffix = "" }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <section className="panel chart-panel">
      <div className="panel-header tight">
        <h2>{title}</h2>
        <span className="section-badge">{keyName}</span>
      </div>
      <div className="chart">
        {data.map((item) => (
          <div className="chart-row" key={item.label}>
            <span>{item.label}</span>
            <div className="chart-bar-wrap">
              <div
                className="chart-bar"
                style={{ width: `${(item.value / max) * 100}%` }}
                title={`${keyName}: ${item.value}${suffix}`}
              />
            </div>
            <strong>
              {item.value}
              {suffix}
            </strong>
          </div>
        ))}
        {!data.length ? (
          <div className="empty-state">
            <p>No chart data yet. Add a few logs and this trend will start filling in.</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
