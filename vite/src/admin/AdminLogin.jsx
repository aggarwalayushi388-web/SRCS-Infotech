
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  GraduationCap,
  LockKeyhole,
  Mail,
  ArrowRight,
  UserRound,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

// =====================================
// API CONFIGURATION
// =====================================

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function AdminLogin() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // =====================================
  // LOGIN HANDLER
  // =====================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (loading) return;

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Login failed. Please try again."
        );
      }

      // Verify cookie-based session
      const sessionResponse = await fetch(
        `${API_URL}/api/auth/me`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const sessionData = await sessionResponse.json();

      if (!sessionResponse.ok || !sessionData.success) {
        throw new Error(
          "Login successful, but session verification failed."
        );
      }

      // Save display name only, not authentication status
      sessionStorage.setItem(
        "srcs_admin_name",
        sessionData.admin.name
      );

      navigate("/admin/dashboard", {
        replace: true,
      });

    } catch (err) {
      console.error("Admin login error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to server. Please try again."
          : err.message
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">

      <div className="admin-login-card">

        {/* BRAND */}
        <Link to="/" className="admin-login-brand">

          <div className="admin-brand-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <h2>SRCS HARTRON</h2>
            <span>SKILL CENTRE · REWARI</span>
          </div>

        </Link>

        {/* HEADING */}
        <div className="admin-login-heading">

          <div className="admin-login-shield">
            <ShieldCheck size={23} />
          </div>

          <span className="admin-eyebrow">
            SECURE ADMINISTRATION
          </span>

          <h1>Welcome Back!</h1>

          <p>
            Sign in to manage your institute website.
          </p>

        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="admin-login-error">
            {error}
          </div>
        )}

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin}>

          {/* NAME */}
          <label htmlFor="admin-name">
            Admin Name
          </label>

          <div className="admin-input-wrapper">
            <UserRound size={18} />

            <input
              id="admin-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="username"
              required
              disabled={loading}
            />
          </div>

          {/* EMAIL */}
          <label htmlFor="admin-email">
            Email Address
          </label>

          <div className="admin-input-wrapper">
            <Mail size={18} />

            <input
              id="admin-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={loading}
            />
          </div>

          {/* PASSWORD */}
          <label htmlFor="admin-password">
            Password
          </label>

          <div className="admin-input-wrapper">
            <LockKeyhole size={18} />

            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={loading}
            />

            <button
              type="button"
              className="admin-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}

            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        {/* BACK TO WEBSITE */}
        <Link to="/" className="admin-back-link">
          ← Back to Main Website
        </Link>

        <div className="admin-login-footer">
          <ShieldCheck size={15} />
          <span>Authorized Admin Access Only</span>
        </div>

      </div>
    </div>
  );
}

export default AdminLogin;
