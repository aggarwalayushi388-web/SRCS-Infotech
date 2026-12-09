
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
  LockKeyhole,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import api from "../api";

// =====================================
// DEFAULT SETTINGS
// =====================================

const defaultSettings = {
  instituteName: "SRCS Hartron Skill Centre",
  adminName: "Administrator",
  email: "",
  phone: "",
  address: "Rewari, Haryana",
  website: "",
};

function AdminSettings() {
  // =====================================
  // INSTITUTE SETTINGS
  // =====================================

  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem("srcs_admin_settings");

      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");
  const [settingsError, setSettingsError] = useState("");

  // =====================================
  // ADMIN LOGIN SETTINGS
  // =====================================

  const [adminEmail, setAdminEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loadingAdmin, setLoadingAdmin] = useState(true);
  const [updatingCredentials, setUpdatingCredentials] =
    useState(false);

  const [securityMessage, setSecurityMessage] = useState("");
  const [securityError, setSecurityError] = useState("");

  // =====================================
  // FETCH CURRENT ADMIN DETAILS
  // =====================================

  useEffect(() => {
    let active = true;

    const fetchAdmin = async () => {
      try {
        const response = await api.get("/api/auth/me");

        if (!active) return;

        const email = response.admin?.email || "";

        setAdminEmail(email);
        setNewEmail(email);
      } catch (error) {
        if (!active) return;

        setSecurityError(
          error.message || "Unable to load admin details."
        );
      } finally {
        if (active) {
          setLoadingAdmin(false);
        }
      }
    };

    fetchAdmin();

    return () => {
      active = false;
    };
  }, []);

  // =====================================
  // INSTITUTE FORM HANDLERS
  // =====================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setSettingsError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem(
        "srcs_admin_settings",
        JSON.stringify(form)
      );

      setMessage("Institute settings saved successfully!");
      setSettingsError("");
    } catch {
      setSettingsError(
        "Unable to save settings in this browser."
      );

      setMessage("");
    }
  };

  // =====================================
  // SECURITY FORM HANDLER
  // =====================================

  const handleCredentialChange = (event) => {
    const { name, value } = event.target;

    if (name === "currentPassword") {
      setCurrentPassword(value);
    }

    if (name === "newEmail") {
      setNewEmail(value);
    }

    if (name === "newPassword") {
      setNewPassword(value);
    }

    if (name === "confirmPassword") {
      setConfirmPassword(value);
    }

    setSecurityMessage("");
    setSecurityError("");
  };

  // =====================================
  // UPDATE ADMIN CREDENTIALS
  // =====================================

  const handleCredentialSubmit = async (event) => {
    event.preventDefault();

    setSecurityMessage("");
    setSecurityError("");

    const email = newEmail.trim().toLowerCase();

    if (!currentPassword || !email || !newPassword) {
      setSecurityError("Please fill all required fields.");
      return;
    }

    if (newPassword.length < 12) {
      setSecurityError(
        "New password must contain at least 12 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setSecurityError("New passwords do not match.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSecurityError("Please enter a valid Gmail address.");
      return;
    }

    try {
      setUpdatingCredentials(true);

      const response = await api.patch(
        "/api/auth/change-credentials",
        {
          currentPassword,
          newEmail: email,
          newPassword,
        }
      );

      setAdminEmail(response.admin.email);
      setNewEmail(response.admin.email);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setSecurityMessage(
        "Login Gmail and password updated successfully!"
      );

    } catch (error) {
      setSecurityError(
        error.message || "Unable to update login credentials."
      );
    } finally {
      setUpdatingCredentials(false);
    }
  };

  // =====================================
  // UI
  // =====================================

  return (
    <section className="admin-management-page">

      {/* PAGE HEADER */}

      <div className="management-heading">
        <div>
          <span className="admin-section-eyebrow">
            PREFERENCES
          </span>

          <h1>Settings</h1>

          <p>
            Manage your institute information and admin profile.
          </p>
        </div>

        <div className="settings-heading-icon">
          <Settings size={25} />
        </div>
      </div>

      {/* INSTITUTE SUCCESS MESSAGE */}

      {message && (
        <div className="course-feedback" role="status">
          <CheckCircle2 size={18} />
          <span>{message}</span>
        </div>
      )}

      {settingsError && (
        <div className="course-feedback" role="alert">
          <AlertCircle size={18} />
          <span>{settingsError}</span>
        </div>
      )}

      {/* =====================================
          INSTITUTE INFORMATION
      ===================================== */}

      <form
        className="settings-form"
        onSubmit={handleSubmit}
      >
        <div className="settings-section-card">

          <div className="settings-section-heading">
            <div className="settings-section-icon">
              <Building2 size={21} />
            </div>

            <div>
              <h2>Institute Information</h2>
              <p>
                Basic details about your skill centre.
              </p>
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

        {/* ADMIN DISPLAY PROFILE */}

        <div className="settings-section-card">

          <div className="settings-section-heading">
            <div className="settings-section-icon">
              <UserRound size={21} />
            </div>

            <div>
              <h2>Admin Profile</h2>
              <p>
                Display information for the website administrator.
              </p>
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
          <p>
            Institute settings are saved in this browser only.
          </p>

          <button
            type="submit"
            className="course-primary-button"
          >
            <Save size={18} />
            Save Settings
          </button>
        </div>
      </form>

      {/* =====================================
          ADMIN LOGIN & SECURITY
      ===================================== */}

      <div className="settings-section-card settings-security-card">

        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2>Admin Login & Security</h2>

            <p>
              Change your actual admin login Gmail and password.
            </p>
          </div>
        </div>

        {/* CURRENT ADMIN EMAIL */}

        <div className="settings-current-email">
          <Mail size={19} />

          <div>
            <span>Current Login Gmail</span>

            <strong>
              {loadingAdmin
                ? "Loading..."
                : adminEmail || "Unable to load email"}
            </strong>
          </div>
        </div>

        {/* SECURITY FEEDBACK */}

        {securityMessage && (
          <div className="course-feedback" role="status">
            <CheckCircle2 size={18} />
            <span>{securityMessage}</span>
          </div>
        )}

        {securityError && (
          <div className="course-feedback" role="alert">
            <AlertCircle size={18} />
            <span>{securityError}</span>
          </div>
        )}

        {/* CREDENTIAL FORM */}

        <form
          className="settings-form"
          onSubmit={handleCredentialSubmit}
        >
          <div className="settings-fields-grid">

            <label className="settings-full-field">
              Current Password *

              <span className="settings-input-wrap">
                <LockKeyhole size={17} />

                <input
                  type="password"
                  name="currentPassword"
                  value={currentPassword}
                  onChange={handleCredentialChange}
                  placeholder="Enter current password"
                  autoComplete="current-password"
                  required
                  disabled={loadingAdmin || updatingCredentials}
                />
              </span>
            </label>

            <label className="settings-full-field">
              New Login Gmail *

              <span className="settings-input-wrap">
                <Mail size={17} />

                <input
                  type="email"
                  name="newEmail"
                  value={newEmail}
                  onChange={handleCredentialChange}
                  placeholder="Enter new login Gmail"
                  autoComplete="email"
                  required
                  disabled={loadingAdmin || updatingCredentials}
                />
              </span>
            </label>

            <label>
              New Password *

              <span className="settings-input-wrap">
                <LockKeyhole size={17} />

                <input
                  type="password"
                  name="newPassword"
                  value={newPassword}
                  onChange={handleCredentialChange}
                  placeholder="Minimum 12 characters"
                  autoComplete="new-password"
                  minLength={12}
                  required
                  disabled={loadingAdmin || updatingCredentials}
                />
              </span>
            </label>

            <label>
              Confirm New Password *

              <span className="settings-input-wrap">
                <LockKeyhole size={17} />

                <input
                  type="password"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={handleCredentialChange}
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  required
                  disabled={loadingAdmin || updatingCredentials}
                />
              </span>
            </label>

          </div>

          <div className="settings-save-row">
            <p>
              Your login credentials will be updated securely.
            </p>

            <button
              type="submit"
              className="course-primary-button"
              disabled={loadingAdmin || updatingCredentials}
            >
              <Save size={18} />

              {updatingCredentials
                ? "Updating..."
                : "Update Login Credentials"}
            </button>
          </div>
        </form>

      </div>

      {/* SECURITY NOTE */}

      <div className="settings-security-note">
        <ShieldCheck size={19} />

        <div>
          <strong>Account Security</strong>

          <p>
            Your password is encrypted using bcrypt before being
            stored in the database. Never share your password
            with anyone.
          </p>
        </div>
      </div>

    </section>
  );
}

export default AdminSettings;
