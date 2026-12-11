
import { useEffect, useState } from "react";
import {
  BookOpen,
  IndianRupee,
  Images,
  MessageSquareQuote,
  TrendingUp,
  ArrowUpRight,
  Plus,
  GraduationCap,
  Laptop,
  Layers3,
  ChevronRight,
  FileText,
} from "lucide-react";

import { Link } from "react-router-dom";
import api from "../api";

// ==========================================
// COURSE CATEGORIES
// ==========================================

const categories = [
  {
    id: "hartron",
    storageName: "Hartron Skill Centre",
    title: "Hartron Skill Centre",
    description: "Computer fundamentals, office tools and accounting.",
    icon: GraduationCap,
    color: "category-green",
  },
  {
    id: "technoglobe",
    storageName: "TechnoGlobe",
    title: "TechnoGlobe",
    description: "Technology, development and digital skills.",
    icon: Laptop,
    color: "category-blue",
  },
  {
    id: "srcs",
    storageName: "SRCS",
    title: "SRCS",
    description: "Professional courses and skill development programs.",
    icon: Layers3,
    color: "category-orange",
  },
];

// ==========================================
// WEBSITE MANAGEMENT
// ==========================================

const managementItems = [
  {
    title: "Gallery",
    description: "Add and organize institute photos.",
    icon: Images,
    path: "/admin/dashboard/gallery",
  },
  {
    title: "Testimonials",
    description: "Manage student reviews and feedback.",
    icon: MessageSquareQuote,
    path: "/admin/dashboard/testimonials",
  },
  {
    title: "PDF Enquiries",
    description: "View and manage student PDF download requests.",
    icon: FileText,
    path: "/admin/dashboard/pdf-enquiries",
  },
];

// ==========================================
// DASHBOARD COMPONENT
// ==========================================

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ========================================
  // LOAD COURSES FROM MONGODB
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const loadCourses = async () => {
      try {
        const response = await api.get("/api/courses/admin/all");

        const responseData = response?.data ?? response;

        const rows = Array.isArray(responseData)
          ? responseData
          : Array.isArray(responseData?.courses)
            ? responseData.courses
            : [];

        if (isMounted) {
          setCourses(rows);
          setError("");
        }
      } catch (err) {
        console.error("Dashboard Courses Error:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
            "Unable to load course statistics."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  // ========================================
  // CATEGORY COUNTS
  // ========================================

  const getCategoryCourses = (categoryName) => {
    return courses.filter(
      (course) =>
        course.category?.toLowerCase().trim() ===
        categoryName.toLowerCase().trim()
    );
  };

  const getCategoryCount = (categoryName) => {
    return getCategoryCourses(categoryName).length;
  };

  // ========================================
  // DASHBOARD STATISTICS
  // ========================================

  const totalCourses = courses.length;

  const activeCourses = courses.filter(
    (course) => course.active === true
  ).length;

  // Average fee of active courses with valid fees
  const coursesWithFees = courses.filter((course) => {
    const fee = Number(course.fees);

    return (
      course.active === true &&
      course.fees !== null &&
      course.fees !== undefined &&
      course.fees !== "" &&
      Number.isFinite(fee) &&
      fee >= 0
    );
  });

  const totalFees = coursesWithFees.reduce(
    (total, course) => total + Number(course.fees),
    0
  );

  const averageFee = coursesWithFees.length
    ? Math.round(totalFees / coursesWithFees.length)
    : 0;

  const stats = [
    {
      title: "Total Courses",
      value: loading ? "..." : totalCourses,
      note: "Across all categories",
      icon: BookOpen,
      className: "stat-green",
    },
    {
      title: "Fee Structure",
      value: loading
        ? "..."
        : coursesWithFees.length
          ? `₹${averageFee.toLocaleString("en-IN")}`
          : "Contact",
      note: "Average course fee",
      icon: IndianRupee,
      className: "stat-purple",
    },
    {
      title: "Website Status",
      value: "Active",
      note: loading
        ? "Loading courses..."
        : `${activeCourses} active courses`,
      icon: TrendingUp,
      className: "stat-blue",
    },
  ];

  // ========================================
  // DASHBOARD UI
  // ========================================

  return (
    <div className="admin-dashboard">

      {/* WELCOME SECTION */}

      <section className="admin-welcome">
        <div>
          <span className="admin-eyebrow">OVERVIEW</span>

          <h1>Dashboard</h1>

          <p>
            Manage courses, fees and website content
            from one place.
          </p>
        </div>

        <Link
          to="/admin/dashboard/courses"
          className="admin-primary-button"
        >
          <Plus size={19} />
          Add New Course
        </Link>
      </section>

      {/* STATISTICS */}

      <section className="admin-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className="admin-stat-card"
              key={stat.title}
            >
              <div className={`admin-stat-icon ${stat.className}`}>
                <Icon size={23} />
              </div>

              <div className="admin-stat-title">
                {stat.title}
              </div>

              <h2>{stat.value}</h2>

              <p>{stat.note}</p>
            </article>
          );
        })}
      </section>

      {error && (
        <p role="alert" className="course-feedback">
          {error}
        </p>
      )}

      {/* COURSE ORGANIZATION */}

      <section className="admin-overview-card admin-course-organization">

        <div className="admin-overview-heading">
          <div>
            <span className="admin-eyebrow">
              COURSE MANAGEMENT
            </span>

            <h2>Course Categories</h2>

            <p>
              Select an institute to view, add, edit or delete
              its courses.
            </p>
          </div>

          <BookOpen size={23} />
        </div>

        <div className="admin-category-grid">

          {categories.map((category) => {
            const Icon = category.icon;
            const categoryCourses = getCategoryCourses(
              category.storageName
            );

            const count = categoryCourses.length;

            const activeCount = categoryCourses.filter(
              (course) => course.active === true
            ).length;

            return (
              <article
                className="admin-category-card"
                key={category.id}
              >

                <div className="admin-category-top">
                  <span
                    className={`admin-category-icon ${category.color}`}
                  >
                    <Icon size={25} />
                  </span>

                  <span className="admin-category-count">
                    {loading
                      ? "..."
                      : `${count} ${count === 1 ? "Course" : "Courses"}`}
                  </span>
                </div>

                <h3>{category.title}</h3>

                <p>{category.description}</p>

                <div className="admin-category-examples">
                  <span>
                    Total Courses: <strong>{loading ? "..." : count}</strong>
                  </span>

                  <span>
                    Active Courses: <strong>{loading ? "..." : activeCount}</strong>
                  </span>
                </div>

                <Link
                  to={`/admin/dashboard/courses?category=${encodeURIComponent(
                    category.storageName
                  )}`}
                  className="admin-category-action"
                >
                  Manage Courses

                  <ChevronRight size={17} />
                </Link>

              </article>
            );
          })}

        </div>
      </section>

      {/* WEBSITE MANAGEMENT */}

      <section className="admin-overview-card">

        <div className="admin-overview-heading">
          <div>
            <span className="admin-eyebrow">
              QUICK ACCESS
            </span>

            <h2>Website Management</h2>
          </div>

          <ArrowUpRight size={23} />
        </div>

        <div className="admin-quick-grid">

          {managementItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="admin-quick-card"
                key={item.title}
              >
                <Icon size={25} />

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span>
                  Manage {item.title} →
                </span>
              </Link>
            );
          })}

        </div>
      </section>

    </div>
  );
}

export default Dashboard;
