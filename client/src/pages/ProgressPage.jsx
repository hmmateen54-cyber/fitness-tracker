import { useEffect, useState } from "react";
import { api, apiUrl } from "../api/client.js";
import { SimpleChart } from "../components/SimpleChart.jsx";

const emptyProgress = {
  weight: "",
  bodyFat: "",
  waist: "",
  runTime5k: "",
  benchPress: "",
  squat: "",
  notes: ""
};

export function ProgressPage() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState(emptyProgress);

  const loadProgress = () => api.get("/progress").then((data) => setEntries(data.progress));

  useEffect(() => {
    loadProgress();
  }, []);

  const submitProgress = async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, ["notes"].includes(key) ? value : Number(value || 0)])
    );
    payload.notes = form.notes;
    await api.post("/progress", payload);
    setForm(emptyProgress);
    loadProgress();
  };

  const removeEntry = async (id) => {
    await api.delete(`/progress/${id}`);
    loadProgress();
  };

  const exportCsv = async (type) => {
    const token = localStorage.getItem("fitness-tracker-token");
    const response = await fetch(`${apiUrl}/export?type=${type}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const blob = await response.blob();
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = `${type}.csv`;
    anchor.click();
    URL.revokeObjectURL(href);
  };

  const weightData = entries.map((entry) => ({
    label: new Date(entry.recordedAt).toLocaleDateString(),
    value: entry.weight
  }));

  const latestEntry = entries[0];

  return (
    <div className="page-grid content-stack">
      <section className="hero-card page-intro">
        <div className="content-stack">
          <p className="eyebrow">Progress center</p>
          <h2>Turn scattered check-ins into a story you can actually review.</h2>
          <p>
            Record your body metrics and performance lifts, then export the history whenever you
            need a snapshot for planning.
          </p>
          <div className="hero-actions">
            <span className="chip">{entries.length} total entries</span>
            <span className="chip">{latestEntry ? `${latestEntry.weight} kg latest` : "No latest weight yet"}</span>
          </div>
        </div>
        <div className="hero-insights">
          <article className="spotlight-card">
            <p className="eyebrow">Export ready</p>
            <h3>Shareable progress logs</h3>
            <p>Download progress or workout history whenever you need a clean review.</p>
          </article>
        </div>
      </section>

      <section className="summary-grid">
        <article className="summary-card">
          <small>Latest weight</small>
          <strong>{latestEntry ? `${latestEntry.weight} kg` : "--"}</strong>
          <p>Most recently recorded checkpoint.</p>
        </article>
        <article className="summary-card">
          <small>Best bench logged</small>
          <strong>{Math.max(...entries.map((entry) => entry.benchPress || 0), 0)} kg</strong>
          <p>Strength marker from current data.</p>
        </article>
        <article className="summary-card">
          <small>Best squat logged</small>
          <strong>{Math.max(...entries.map((entry) => entry.squat || 0), 0)} kg</strong>
          <p>Lower-body progress snapshot.</p>
        </article>
      </section>

      <div className="split-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Record Progress</h2>
              <p className="panel-subtitle">Update the measurements you care about most.</p>
            </div>
            <div className="button-row">
              <button type="button" className="ghost-button" onClick={() => exportCsv("progress")}>
                Export Progress
              </button>
              <button type="button" className="ghost-button" onClick={() => exportCsv("workouts")}>
                Export Workouts
              </button>
            </div>
          </div>
          <form className="form-grid" onSubmit={submitProgress}>
            <div className="field-grid">
              <label>
                Weight
                <input
                  type="number"
                  value={form.weight}
                  onChange={(e) => setForm({ ...form, weight: e.target.value })}
                  required
                />
              </label>
              <label>
                Body Fat %
                <input type="number" value={form.bodyFat} onChange={(e) => setForm({ ...form, bodyFat: e.target.value })} />
              </label>
              <label>
                Waist
                <input type="number" value={form.waist} onChange={(e) => setForm({ ...form, waist: e.target.value })} />
              </label>
              <label>
                5K Run Time
                <input
                  type="number"
                  value={form.runTime5k}
                  onChange={(e) => setForm({ ...form, runTime5k: e.target.value })}
                />
              </label>
              <label>
                Bench Press
                <input
                  type="number"
                  value={form.benchPress}
                  onChange={(e) => setForm({ ...form, benchPress: e.target.value })}
                />
              </label>
              <label>
                Squat
                <input type="number" value={form.squat} onChange={(e) => setForm({ ...form, squat: e.target.value })} />
              </label>
            </div>
            <label>
              Notes
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows="4" />
            </label>
            <button type="submit">Save Progress</button>
          </form>
        </section>

        <section className="panel">
          <SimpleChart title="Weight Journey" data={weightData} keyName="Weight" suffix=" kg" />
          <div className="list-stack">
            {entries.map((entry) => (
              <article className="list-card" key={entry._id}>
                <div className="row-between">
                  <div>
                    <h3>{entry.weight} kg</h3>
                    <p>{new Date(entry.recordedAt).toLocaleDateString()}</p>
                  </div>
                  <button type="button" className="ghost-button" onClick={() => removeEntry(entry._id)}>
                    Delete
                  </button>
                </div>
                <div className="tag-row">
                  <span className="chip">Bench {entry.benchPress || 0} kg</span>
                  <span className="chip">Squat {entry.squat || 0} kg</span>
                  <span className="chip">5K {entry.runTime5k || 0}</span>
                </div>
              </article>
            ))}
            {!entries.length ? (
              <div className="empty-state">
                <p>No progress logs yet.</p>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
