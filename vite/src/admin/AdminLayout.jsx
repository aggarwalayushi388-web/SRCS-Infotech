
import { useEffect, useState } from "react";
import {
  NavLink,
  Outlet,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Globe,
  GraduationCap,
  LogOut,
  Images,
  MessageSquareQuote,
  ClipboardList,
  FileText,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function AdminLayout() {
  const navigate = useNavigate();

  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [adminName, setAdminName] = useState("Administrator");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Verify admin session with backend
  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Session expired");
        }

        if (isMounted) {
          setAdminName(
            data.admin?.name ||
              sessionStorage.getItem("srcs_admin_name") ||
              "Administrator"
          );

          setIsAuthenticated(true);
        }
      } catch (error) {
        if (isMounted) {
          setIsAuthenticated(false);
          sessionStorage.removeItem("srcs_admin_name");
        }
      }
    };

    verifySession();

    return () => {
      isMounted = false;
    };
  }, []);

  // Backend logout
  const handleLogout = async () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    try {
      setIsLoggingOut(true);

      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Logout failed");
      }

      sessionStorage.removeItem("srcs_admin_name");

      setIsAuthenticated(false);
      navigate("/admin", { replace: true });
    } catch (error) {
      alert(error.message || "Unable to logout. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Admin sidebar navigation
  const navItems = [
    {
      path: "/admin/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      end: true,
    },
    {
      path: "/admin/dashboard/courses",
      label: "Courses",
      icon: BookOpen,
    },
    {
      path: "/admin/dashboard/enquiries",
      label: "Student Enquiries",
      icon: ClipboardList,
    },
    {
      path: "/admin/dashboard/pdf-enquiries",
      label: "PDF Enquiries",
      icon: FileText,
    },
    {
      path: "/admin/dashboard/gallery",
      label: "Gallery",
      icon: Images,
    },
    {
      path: "/admin/dashboard/testimonials",
      label: "Testimonials",
      icon: MessageSquareQuote,
    },
  ];

  // Loading screen while backend verifies session
  if (isAuthenticated === null) {
    return (
      <div className="admin-auth-loading">
        <p>Verifying admin session...</p>
      </div>
    );
  }

  // Redirect unauthorized users
  if (!isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        {/* BRAND */}
        <Link to="/" className="admin-sidebar-brand">
          <GraduationCap size={30} />

          <div>
            <h2>SRCS INFOTECH</h2>
            <span>ADMIN PANEL</span>
          </div>
        </Link>

        <p className="admin-menu-label">MAIN MENU</p>

        {/* NAVIGATION */}
        <nav className="admin-navigation">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-nav-link">
            <Globe size={19} />
            <span>View Website</span>
          </Link>

          {/* LOGOUT */}
          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut size={19} />
            <span>
              {isLoggingOut ? "Logging out..." : "Logout"}
            </span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="admin-main">
        {/* TOPBAR */}
        <header className="admin-topbar">
          <div className="admin-topbar-heading">
            <span className="admin-topbar-label">
              WORKSPACE
            </span>

            <h3>SRCS Management</h3>
          </div>

          {/* ADMIN PROFILE */}
          <div className="admin-profile">
            <div className="admin-profile-avatar">
              {adminName.charAt(0).toUpperCase()}
            </div>

            <div className="admin-profile-details">
              <strong>{adminName}</strong>
              <span>Website Manager</span>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
