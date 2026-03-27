import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/workouts", label: "Workouts" },
  { to: "/nutrition", label: "Nutrition" },
  { to: "/progress", label: "Progress" },
  { to: "/settings", label: "Settings" },
  { to: "/support", label: "Support" }
];

export function Layout({ children }) {
  const { user, logout, profilePreview } = useAuth();
  const location = useLocation();
  const currentPage = navItems.find((item) => item.to === location.pathname)?.label || "Overview";
  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const avatarAlt = user?.name || "Profile";
  const avatarSrc = profilePreview || user?.profilePicture || "";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <span className="brand-mark">FT</span>
          <div>
            <strong>Fitness Tracker</strong>
            <p>Train with intention.</p>
          </div>
        </Link>

        <nav className="nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="profile-card">
          <div className="profile-head">
            <div className="profile-avatar">
              {avatarSrc ? (
                <img src={avatarSrc} alt={avatarAlt} />
              ) : (
                initials || "FT"
              )}
            </div>
            <div>
              <p className="eyebrow">Signed in as</p>
              <h3>{user?.name}</h3>
            </div>
          </div>
          <p>@{user?.username}</p>
          <button type="button" className="ghost-button" onClick={logout}>
            Log out
          </button>
        </div>

        <div className="nav-footer">
          <p className="eyebrow">Today&apos;s focus</p>
          <strong>{currentPage}</strong>
          <p>Keep logging the small wins. Consistency compounds fast.</p>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Fitness Command Center</p>
            <h1>{currentPage}</h1>
          </div>
          <div className="topbar-meta">
            <div className="status-pill">Live Sync</div>
            <div className="topbar-avatar">
              {avatarSrc ? (
                <img src={avatarSrc} alt={avatarAlt} />
              ) : (
                initials || "FT"
              )}
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
