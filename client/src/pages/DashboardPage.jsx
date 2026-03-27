import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { SimpleChart } from "../components/SimpleChart.jsx";
import { StatCard } from "../components/StatCard.jsx";

export function DashboardPage() {
  const [data, setData] = useState({
    stats: { totalWorkouts: 0, caloriesThisWeek: 0, currentWeight: 0, weightChange: 0 },
    recentWorkouts: [],
    recentMeals: [],
    progress: []
  });

  useEffect(() => {
    api.get("/dashboard").then(setData).catch(console.error);
  }, []);

  const weightChart = data.progress.map((entry) => ({
    label: new Date(entry.recordedAt).toLocaleDateString(),
    value: entry.weight
  }));

  const workoutCount = data.recentWorkouts.length;
  const mealCount = data.recentMeals.length;

  return (
    <div className="page-grid content-stack">
      <section className="hero-card page-intro">
        <div className="content-stack">
          <p className="eyebrow">Weekly pulse</p>
          <h2>Stay consistent, measure progress, and adapt fast.</h2>
          <p>
            Track training sessions, food intake, and body metrics from a single dashboard designed
            for daily use.
          </p>
          <div className="hero-actions">
            <span className="chip">{workoutCount} recent workouts</span>
            <span className="chip">{mealCount} recent meals</span>
            <span className="chip">{data.progress.length} progress logs</span>
          </div>
        </div>
        <div className="hero-insights">
          <article className="spotlight-card">
            <p className="eyebrow">Current focus</p>
            <h3>Build a streak you can maintain.</h3>
            <p>Keep logging simple inputs today so next week&apos;s decisions become easier.</p>
          </article>
        </div>
      </section>

      <section className="stat-grid">
        <StatCard label="Recent Workouts" value={data.stats.totalWorkouts} helper="Last 5 sessions" />
        <StatCard label="Calories Logged" value={data.stats.caloriesThisWeek} helper="Recent meal entries" />
        <StatCard label="Current Weight" value={`${data.stats.currentWeight} kg`} helper="Latest entry" />
        <StatCard label="Weight Change" value={`${data.stats.weightChange} kg`} helper="Since first log" />
      </section>

      <section className="activity-grid">
        <SimpleChart title="Weight Trend" data={weightChart} keyName="Weight" suffix=" kg" />

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Recent Workouts</h2>
              <p className="panel-subtitle">A quick look at your latest sessions.</p>
            </div>
            <span className="section-badge">Training</span>
          </div>
          <div className="list-stack">
            {data.recentWorkouts.map((workout) => (
              <article className="list-card" key={workout._id}>
                <div className="row-between">
                  <div>
                    <h3>{workout.title}</h3>
                    <p>
                      {workout.category} / {workout.durationMinutes} min
                    </p>
                  </div>
                  <span className="chip">{workout.exercises?.length || 0} moves</span>
                </div>
              </article>
            ))}
            {!data.recentWorkouts.length ? (
              <div className="empty-state">
                <p>No workouts logged yet.</p>
              </div>
            ) : null}
          </div>
        </section>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Recent Meals</h2>
            <p className="panel-subtitle">Keep an eye on what&apos;s fueling your week.</p>
          </div>
          <span className="section-badge">Nutrition</span>
        </div>
        <div className="metrics-grid">
          {data.recentMeals.map((meal) => (
            <article className="list-card" key={meal._id}>
              <p className="eyebrow">{meal.mealType}</p>
              <h3>{meal.items.map((item) => item.name).slice(0, 2).join(", ") || "Meal entry"}</h3>
              <p>{meal.items.map((item) => item.name).join(", ")}</p>
            </article>
          ))}
          {!data.recentMeals.length ? (
            <div className="empty-state">
              <p>No meals logged yet.</p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
