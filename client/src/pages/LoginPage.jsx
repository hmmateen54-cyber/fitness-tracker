import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      await login(form);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-showcase">
        <div className="content-stack">
          <span className="auth-badge">Performance cockpit</span>
          <div>
            <p className="eyebrow">Built for daily momentum</p>
            <h2>See the whole training picture before your day even starts.</h2>
            <p>
              Track sessions, meals, recovery, and body metrics in one calm workspace that feels
              focused instead of cluttered.
            </p>
          </div>
        </div>
        <div className="showcase-grid">
          <article className="showcase-card">
            <p className="eyebrow">Weekly load</p>
            <strong>5 Sessions</strong>
          </article>
          <article className="showcase-card">
            <p className="eyebrow">Nutrition rhythm</p>
            <strong>Balanced macros</strong>
          </article>
          <article className="showcase-card">
            <p className="eyebrow">Trend clarity</p>
            <strong>Visual progress</strong>
          </article>
        </div>
        <div className="auth-points">
          <div className="auth-point">
            <span>01</span>
            <div>
              <strong>Log fast</strong>
              <p>Capture workouts and meals in a few focused steps.</p>
            </div>
          </div>
          <div className="auth-point">
            <span>02</span>
            <div>
              <strong>Review clearly</strong>
              <p>See trends, summaries, and recent actions without hunting around.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Continue your training story.</h1>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Email
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              type="email"
              required
            />
          </label>
          <label>
            Password
            <input
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              type="password"
              required
            />
          </label>
          {error ? <p className="error-text">{error}</p> : null}
          <button type="submit">Login</button>
        </form>
        <p className="inline-note">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
