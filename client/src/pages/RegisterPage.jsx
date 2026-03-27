import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-showcase">
        <div className="content-stack">
          <span className="auth-badge">Start with structure</span>
          <div>
            <p className="eyebrow">Your new HQ</p>
            <h2>Turn random effort into a system you can actually trust.</h2>
            <p>
              Create your account and start building a cleaner routine for training, meals, and
              progress tracking.
            </p>
          </div>
        </div>
        <div className="showcase-grid">
          <article className="showcase-card">
            <p className="eyebrow">Dashboard</p>
            <strong>One-screen overview</strong>
          </article>
          <article className="showcase-card">
            <p className="eyebrow">Progress</p>
            <strong>Exportable history</strong>
          </article>
          <article className="showcase-card">
            <p className="eyebrow">Planning</p>
            <strong>Daily consistency</strong>
          </article>
        </div>
      </section>

      <div className="auth-card">
        <p className="eyebrow">Start strong</p>
        <h1>Build your own training headquarters.</h1>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Name
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label>
            Username
            <input
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
          </label>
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
              minLength="6"
              required
            />
          </label>
          {error ? <p className="error-text">{error}</p> : null}
          <button type="submit">Create Account</button>
        </form>
        <p className="inline-note">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
