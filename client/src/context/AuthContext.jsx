import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client.js";

const AuthContext = createContext(null);

const defaultSettings = {
  theme: "light",
  units: "metric",
  workoutReminders: true,
  mealReminders: true
};

const normalizeUser = (user) =>
  user
    ? {
        ...user,
        settings: {
          ...defaultSettings,
          ...(user.settings || {})
        }
      }
    : null;

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profilePreview, setProfilePreview] = useState("");

  const updateUser = (nextUser) => {
    const normalized = normalizeUser(nextUser);
    setUser(normalized);
    setProfilePreview("");
    applyTheme(normalized?.settings?.theme || "light");
  };

  useEffect(() => {
    const token = localStorage.getItem("fitness-tracker-token");

    applyTheme("light");

    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me")
      .then((data) => updateUser(data.user))
      .catch(() => {
        localStorage.removeItem("fitness-tracker-token");
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (values) => {
    const data = await api.post("/auth/login", values);
    localStorage.setItem("fitness-tracker-token", data.token);
    updateUser(data.user);
  };

  const register = async (values) => {
    const data = await api.post("/auth/register", values);
    localStorage.setItem("fitness-tracker-token", data.token);
    updateUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("fitness-tracker-token");
    updateUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        setUser: updateUser,
        profilePreview,
        setProfilePreview
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
