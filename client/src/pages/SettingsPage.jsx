import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

const avatarPresets = [
  { label: "No preset", value: "" },
  { label: "Explorer", value: "https://api.dicebear.com/9.x/adventurer/svg?seed=Explorer" },
  { label: "Athlete", value: "https://api.dicebear.com/9.x/adventurer/svg?seed=Athlete" },
  { label: "Runner", value: "https://api.dicebear.com/9.x/adventurer/svg?seed=Runner" },
  { label: "Power", value: "https://api.dicebear.com/9.x/adventurer/svg?seed=Power" }
];

const getFormFromUser = (user) => ({
  name: user?.name || "",
  bio: user?.bio || "",
  profilePicture: user?.profilePicture || "",
  settings: {
    theme: user?.settings?.theme || "light",
    units: user?.settings?.units || "metric",
    workoutReminders: user?.settings?.workoutReminders ?? true,
    mealReminders: user?.settings?.mealReminders ?? true
  }
});

export function SettingsPage() {
  const { user, setUser, setProfilePreview } = useAuth();
  const [form, setForm] = useState(() => getFormFromUser(user));
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [selectedPreset, setSelectedPreset] = useState("");
  const [imageRemoved, setImageRemoved] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    setForm(getFormFromUser(user));
    setSelectedPreset("");
    setImageRemoved(false);
    setProfilePreview("");
  }, [user]);

  const setProfilePicture = (value) => {
    setImageRemoved(value === "");
    setProfilePreview(value);
    setForm((current) => ({ ...current, profilePicture: value }));
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Unable to read image file."));
      reader.readAsDataURL(file);
    });

  const handleImageFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setError("");
      setStatus("");
      setSelectedPreset("");
      setProfilePicture(dataUrl);
    } catch (err) {
      setError(err.message || "Unable to use that image.");
    }
  };

  const saveProfile = async (event) => {
    event.preventDefault();

    try {
      setError("");
      const data = await api.put("/users/profile", form);
      setUser(data.user);
      setForm((current) => ({
        ...current,
        name: "",
        bio: "",
        profilePicture: "",
        settings: {
          ...getFormFromUser(data.user).settings
        }
      }));
      setSelectedPreset("");
      setImageRemoved(false);
      setProfilePreview("");
      setStatus("Settings saved successfully.");
    } catch (err) {
      setStatus("");
      setError(err.message || "Unable to save settings.");
    }
  };

  const previewName = form.name || user?.name || "Your profile";
  const previewBio =
    form.bio || user?.bio || "Add a short bio to give your dashboard a bit more personality.";
  const previewImage = imageRemoved ? "" : form.profilePicture || user?.profilePicture || "";

  return (
    <div className="page-grid content-stack">
      <section className="hero-card page-intro">
        <div className="content-stack">
          <p className="eyebrow">Profile studio</p>
          <h2>Tune the account details and habits that shape your daily workflow.</h2>
          <p>
            Keep your profile tidy, choose your units, and decide which reminders should keep
            nudging you forward.
          </p>
        </div>
        <div className="hero-insights">
          <article className="spotlight-card">
            <p className="eyebrow">Preview</p>
            {previewImage ? (
              <button
                type="button"
                className="image-preview-button"
                onClick={() => setIsPreviewOpen(true)}
              >
                <img className="profile-preview-image" src={previewImage} alt={previewName} />
              </button>
            ) : null}
            <h3>{previewName}</h3>
            <p>{previewBio}</p>
          </article>
        </div>
      </section>

      <section className="panel panel-narrow">
        <div className="panel-header">
          <div>
            <h2>Profile and Preferences</h2>
            <p className="panel-subtitle">Everything important, without the clutter.</p>
          </div>
          <span className="section-badge">Settings</span>
        </div>
        <form className="form-grid" onSubmit={saveProfile}>
          <div className="field-grid">
            <label>
              Name
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Theme
              <select
                value={form.settings.theme}
                onChange={(e) =>
                  setForm({ ...form, settings: { ...form.settings, theme: e.target.value } })
                }
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>
            <label>
              Units
              <select
                value={form.settings.units}
                onChange={(e) =>
                  setForm({ ...form, settings: { ...form.settings, units: e.target.value } })
                }
              >
                <option value="metric">Metric</option>
                <option value="imperial">Imperial</option>
              </select>
            </label>
          </div>
          <div className="form-grid">
            <div className="section-row">
              <div>
                <p className="eyebrow">Profile image</p>
                <h3>Drag an image here or use a ready preset.</h3>
              </div>
              {previewImage ? (
                <button
                  type="button"
                  className="ghost-button"
                  onClick={() => {
                    setSelectedPreset("");
                    setProfilePicture("");
                  }}
                >
                  Remove Image
                </button>
              ) : null}
            </div>
            <label className="upload-field">
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleImageFile(e.target.files?.[0])}
              />
              <div
                className="upload-dropzone"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  handleImageFile(event.dataTransfer.files?.[0]);
                }}
              >
                {previewImage ? (
                  <img
                    className="upload-preview"
                    src={previewImage}
                    alt={previewName}
                    onClick={() => setIsPreviewOpen(true)}
                  />
                ) : (
                  <div className="upload-placeholder">
                    <strong>Drop image here</strong>
                    <p>or click to browse from your computer</p>
                  </div>
                )}
              </div>
            </label>
            <label>
              Avatar preset
              <select
                value={selectedPreset}
                onChange={(e) => {
                  const value = e.target.value;
                  setSelectedPreset(value);
                  setProfilePicture(value);
                }}
              >
                {avatarPresets.map((preset) => (
                  <option key={preset.label} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Bio
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows="4" />
          </label>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.settings.workoutReminders}
              onChange={(e) =>
                setForm({
                  ...form,
                  settings: { ...form.settings, workoutReminders: e.target.checked }
                })
              }
            />
            Workout reminders
          </label>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.settings.mealReminders}
              onChange={(e) =>
                setForm({
                  ...form,
                  settings: { ...form.settings, mealReminders: e.target.checked }
                })
              }
            />
            Meal reminders
          </label>
          {error ? <p className="error-text">{error}</p> : null}
          {status ? <p className="success-text">{status}</p> : null}
          <button type="submit">Save Settings</button>
        </form>
      </section>
      {isPreviewOpen && previewImage ? (
        <div className="image-lightbox" onClick={() => setIsPreviewOpen(false)}>
          <button
            type="button"
            className="image-lightbox-close"
            onClick={() => setIsPreviewOpen(false)}
          >
            Close
          </button>
          <img
            className="image-lightbox-content"
            src={previewImage}
            alt={previewName}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}
