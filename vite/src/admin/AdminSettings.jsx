import { useEffect, useState } from "react";
import {
  Settings,
  Building2,
  Mail,
  Phone,
  MapPin,
  UserRound,
  Save,
  CheckCircle2,
} from "lucide-react";

const defaultSettings = {
  instituteName: "SRCS Hartron Skill Centre",
  adminName: "Administrator",
  email: "",
  phone: "",
  address: "Rewari, Haryana",
  website: "",
};

function AdminSettings() {
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem("srcs_admin_settings");
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    // Do not save automatically; changes are saved when the form is submitted.
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem("srcs_admin_settings", JSON.stringify(form));
      setMessage("Settings saved successfully!");
    } catch {
      setMessage("Unable to save settings in this browser.");
    }
  };

  return (
    <section className="admin-management-page">
      <div className="management-heading">
        <div>
          <span className="admin-section-eyebrow">PREFERENCES</span>
          <h1>Settings</h1>
          <p>Manage your institute information and admin profile.</p>
        </div>

        <div className="settings-heading-icon">
          <Settings size={25} />
        </div>
      </div>

      {message && (
        <div className="course-feedback" role="status">
          <CheckCircle2 size={18} />
          <span>{message}</span>
        </div>
      )}

      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="settings-section-card">
          <div className="settings-section-heading">
            <div className="settings-section-icon">
              <Building2 size={21} />
            </div>
            <div>
              <h2>Institute Information</h2>
              <p>Basic details about your skill centre.</p>
            </div>
          </div>

          <div className="settings-fields-grid">
            <label>
              Institute Name *
              <input
                name="instituteName"
                required
                value={form.instituteName}
                onChange={handleChange}
                placeholder="Institute name"
              />
            </label>

            <label>
              Contact Email
              <span className="settings-input-wrap">
                <Mail size={17} />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="institute@example.com"
                />
              </span>
            </label>

            <label>
              Contact Phone
              <span className="settings-input-wrap">
                <Phone size={17} />
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                />
              </span>
            </label>

            <label>
              Website
              <input
                name="website"
                type="text"
                value={form.website}
                onChange={handleChange}
                placeholder="Your website address"
              />
            </label>

            <label className="settings-full-field">
              Institute Address
              <span className="settings-input-wrap">
                <MapPin size={17} />
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="City, State"
                />
              </span>
            </label>
          </div>
        </div>

        <div className="settings-section-card">
          <div className="settings-section-heading">
            <div className="settings-section-icon">
              <UserRound size={21} />
            </div>
            <div>
              <h2>Admin Profile</h2>
              <p>Display information for the website administrator.</p>
            </div>
          </div>

          <div className="settings-fields-grid">
            <label>
              Admin Display Name
              <input
                name="adminName"
                value={form.adminName}
                onChange={handleChange}
                placeholder="Administrator"
              />
            </label>
          </div>
        </div>

        <div className="settings-save-row">
          <p>Your changes are saved in this browser only.</p>
          <button type="submit" className="course-primary-button">
            <Save size={18} />
            Save Settings
          </button>
        </div>
      </form>

      <div className="settings-security-note">
        <Settings size={19} />
        <div>
          <strong>Login &amp; Security</strong>
          <p>
            Email verification and password changes must be handled through a
            real authentication service. These settings do not change your login
            credentials.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AdminSettings;