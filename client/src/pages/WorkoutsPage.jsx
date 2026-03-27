import { useEffect, useState } from "react";
import { api } from "../api/client.js";

const emptyWorkout = {
  title: "",
  category: "strength",
  tags: "",
  durationMinutes: 45,
  notes: "",
  exercises: [{ name: "", sets: 3, reps: 10, weight: 0, notes: "" }]
};

export function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState(emptyWorkout);
  const [search, setSearch] = useState("");

  const loadWorkouts = () => {
    api.get(`/workouts?search=${encodeURIComponent(search)}`).then((data) => setWorkouts(data.workouts));
  };

  useEffect(() => {
    loadWorkouts();
  }, [search]);

  const handleExerciseChange = (index, key, value) => {
    const exercises = [...form.exercises];
    exercises[index] = { ...exercises[index], [key]: value };
    setForm({ ...form, exercises });
  };

  const submitWorkout = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      exercises: form.exercises.filter((exercise) => exercise.name.trim())
    };
    await api.post("/workouts", payload);
    setForm(emptyWorkout);
    loadWorkouts();
  };

  const removeWorkout = async (id) => {
    await api.delete(`/workouts/${id}`);
    loadWorkouts();
  };

  return (
    <div className="page-grid content-stack">
      <section className="hero-card page-intro">
        <div className="content-stack">
          <p className="eyebrow">Workout planner</p>
          <h2>Design sessions with enough detail to repeat what works.</h2>
          <p>
            Save exercise structure, duration, tags, and notes so your next training block stays
            easy to review.
          </p>
          <div className="hero-actions">
            <span className="chip">{workouts.length} sessions found</span>
            <span className="chip">{form.exercises.length} exercises in draft</span>
          </div>
        </div>
        <div className="hero-insights">
          <article className="spotlight-card">
            <p className="eyebrow">Tip</p>
            <h3>Use tags for blocks, goals, or muscle groups.</h3>
            <p>Small structure now makes searching much faster later.</p>
          </article>
        </div>
      </section>

      <div className="split-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Create Workout</h2>
              <p className="panel-subtitle">Build a template-quality session log.</p>
            </div>
            <span className="section-badge">Editor</span>
          </div>
          <form className="form-grid" onSubmit={submitWorkout}>
            <div className="field-grid">
              <label>
                Title
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </label>
              <label>
                Category
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="strength">Strength</option>
                  <option value="cardio">Cardio</option>
                  <option value="mobility">Mobility</option>
                </select>
              </label>
              <label>
                Tags
                <input
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="push, legs"
                />
              </label>
              <label>
                Duration
                <input
                  type="number"
                  value={form.durationMinutes}
                  onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })}
                />
              </label>
            </div>
            <div className="section-row">
              <div>
                <p className="eyebrow">Exercise plan</p>
                <h3>Add the lifts, sets, and load.</h3>
              </div>
              <button
                type="button"
                className="ghost-button"
                onClick={() =>
                  setForm({
                    ...form,
                    exercises: [...form.exercises, { name: "", sets: 3, reps: 10, weight: 0, notes: "" }]
                  })
                }
              >
                Add Exercise
              </button>
            </div>
            {form.exercises.map((exercise, index) => (
              <div className="exercise-card" key={`${index}-${exercise.name}`}>
                <div className="section-row">
                  <strong>Exercise {index + 1}</strong>
                  <span className="chip">Draft block</span>
                </div>
                <div className="mini-grid">
                  <input
                    placeholder="Exercise"
                    value={exercise.name}
                    onChange={(e) => handleExerciseChange(index, "name", e.target.value)}
                  />
                  <input
                    placeholder="Sets"
                    type="number"
                    value={exercise.sets}
                    onChange={(e) => handleExerciseChange(index, "sets", Number(e.target.value))}
                  />
                  <input
                    placeholder="Reps"
                    type="number"
                    value={exercise.reps}
                    onChange={(e) => handleExerciseChange(index, "reps", Number(e.target.value))}
                  />
                  <input
                    placeholder="Weight"
                    type="number"
                    value={exercise.weight}
                    onChange={(e) => handleExerciseChange(index, "weight", Number(e.target.value))}
                  />
                </div>
              </div>
            ))}
            <label>
              Notes
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows="4" />
            </label>
            <button type="submit">Save Workout</button>
          </form>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Workout Library</h2>
              <p className="panel-subtitle">Search past sessions and keep your best templates close.</p>
            </div>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search workouts" />
          </div>
          <div className="list-stack">
            {workouts.map((workout) => (
              <article className="list-card" key={workout._id}>
                <div className="row-between">
                  <div>
                    <h3>{workout.title}</h3>
                    <p>
                      {workout.category} / {workout.exercises.length} exercises
                    </p>
                  </div>
                  <button type="button" className="ghost-button" onClick={() => removeWorkout(workout._id)}>
                    Delete
                  </button>
                </div>
                <div className="tag-row">
                  {workout.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
            {!workouts.length ? (
              <div className="empty-state">
                <p>No workouts found.</p>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
