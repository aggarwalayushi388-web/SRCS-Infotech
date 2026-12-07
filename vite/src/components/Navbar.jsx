
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Menu,
  X,
  Monitor,
} from "lucide-react";

// ==========================================
// ABOUT MENU
// ==========================================

const menuGroups = {
  about: [
    {
      title: "Who We Are",
      description: "Learn about SRCS Infotech and our purpose.",
      path: "/about#who-we-are",
    },
    {
      title: "Our Approach",
      description: "Understand our practical learning approach.",
      path: "/about#our-approach",
    },
    {
      title: "Learning Values",
      description: "Discover the values behind our education.",
      path: "/about#learning-values",
    },
    {
      title: "Our Commitment",
      description: "Know our commitment towards learners.",
      path: "/about#our-commitment",
    },
  ],
};

// ==========================================
// COURSES MENU
// ==========================================

const courseCategories = [
  {
    title: "Hartron Skill Centre",
    description: "Computer Education & Basic IT Training",
    icon: GraduationCap,
    path: "/hartron",
  },
  {
    title: "Technoglobe",
    description: "Professional & Advanced Digital Courses",
    icon: Monitor,
    path: "/technoglobe",
  },
  {
    title: "SRCS",
    description: "Courses and Professional IT Training",
    icon: GraduationCap,
    path: "/srcs",
  },
];

// ==========================================
// MENU DESCRIPTIONS
// ==========================================

const menuDescriptions = {
  about: {
    eyebrow: "ABOUT OUR INSTITUTE",
    heading: "Get to know us",
    description:
      "Discover our institute, learning approach and commitment to digital education.",
  },

  courses: {
    eyebrow: "EXPLORE OUR LEARNING PROGRAMS",
    heading: "Choose your learning path",
    description:
      "Explore Hartron, Technoglobe and SRCS learning programs to discover the right courses for your future.",
  },
};

// ==========================================
// NAVBAR COMPONENT
// ==========================================

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const location = useLocation();
  const navbarRef = useRef(null);

  // ========================================
  // CLOSE ALL MENUS
  // ========================================

  const closeMenus = () => {
    setMenuOpen(false);
    setOpenMenu(null);
  };

  // ========================================
  // OUTSIDE CLICK AND ESCAPE
  // ========================================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        closeMenus();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // ========================================
  // HASH NAVIGATION
  // ========================================

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = decodeURIComponent(
      location.hash.substring(1)
    );

    let attempts = 0;
    let timer;

    const scrollToSection = () => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        return;
      }

      attempts++;

      if (attempts < 20) {
        timer = setTimeout(scrollToSection, 150);
      }
    };

    timer = setTimeout(scrollToSection, 150);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  // ========================================
  // DROPDOWN TOGGLE
  // ========================================

  const toggleDropdown = (key) => {
    setOpenMenu((current) =>
      current === key ? null : key
    );
  };

  // ========================================
  // NAVBAR JSX
  // ========================================

  return (
    <header className="srcs-navbar" ref={navbarRef}>
      <div className="srcs-nav-container">

        {/* BRAND */}

        <Link
          to="/"
          className="srcs-brand"
          aria-label="SRCS Infotech Home"
          onClick={closeMenus}
        >
          <span className="srcs-brand-mark">
            <GraduationCap size={25} />
          </span>

          <span className="srcs-brand-copy">
            <strong>SRCS Infotech</strong>
            <small>COMPUTER EDUCATION & IT TRAINING</small>
          </span>
        </Link>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="srcs-menu-toggle"
          aria-label={
            menuOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((current) => !current);
            setOpenMenu(null);
          }}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* NAVIGATION */}

        <nav
          className={`srcs-nav-links ${
            menuOpen ? "is-open" : ""
          }`}
          aria-label="Main navigation"
        >

          {/* HOME */}

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `srcs-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMenus}
          >
            Home
          </NavLink>

          {/* ABOUT US DROPDOWN */}

          <div
            className={`srcs-mega-item ${
              openMenu === "about" ? "is-open" : ""
            }`}
          >
            <button
              type="button"
              className="srcs-mega-trigger"
              aria-expanded={openMenu === "about"}
              aria-haspopup="true"
              onClick={() => toggleDropdown("about")}
            >
              About Us

              <ChevronDown
                size={16}
                className={
                  openMenu === "about"
                    ? "dropdown-rotated"
                    : ""
                }
              />
            </button>

            <div
              className="srcs-mega-panel srcs-mega-panel-about"
              aria-hidden={openMenu !== "about"}
              hidden={openMenu !== "about"}
            >
              <div className="srcs-mega-heading">
                <span>{menuDescriptions.about.eyebrow}</span>
                <h3>{menuDescriptions.about.heading}</h3>
                <p>{menuDescriptions.about.description}</p>
              </div>

              <div className="srcs-mega-links">
                {menuGroups.about.map((link) => (
                  <Link
                    to={link.path}
                    className="srcs-mega-link"
                    key={link.title}
                    onClick={closeMenus}
                  >
                    <span>
                      <strong>{link.title}</strong>
                      <small>{link.description}</small>
                    </span>

                    <ArrowUpRight size={17} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* COURSES DROPDOWN */}

          <div
            className={`srcs-mega-item ${
              openMenu === "courses" ? "is-open" : ""
            }`}
          >
            <button
              type="button"
              className="srcs-mega-trigger"
              aria-expanded={openMenu === "courses"}
              aria-haspopup="true"
              onClick={() => toggleDropdown("courses")}
            >
              Courses

              <ChevronDown
                size={16}
                className={
                  openMenu === "courses"
                    ? "dropdown-rotated"
                    : ""
                }
              />
            </button>

            {/* COURSES MEGA MENU */}

            <div
              className="srcs-mega-panel srcs-mega-panel-courses"
              aria-hidden={openMenu !== "courses"}
              hidden={openMenu !== "courses"}
            >
              <div className="srcs-mega-heading">
                <span>{menuDescriptions.courses.eyebrow}</span>
                <h3>{menuDescriptions.courses.heading}</h3>
                <p>{menuDescriptions.courses.description}</p>
              </div>

              <div className="srcs-mega-links">
                {courseCategories.map((category) => {
                  const CategoryIcon = category.icon;

                  return (
                    <Link
                      to={category.path}
                      className="srcs-mega-link srcs-course-category-link"
                      key={category.title}
                      onClick={closeMenus}
                    >
                      <span className="srcs-course-mega-icon">
                        <CategoryIcon size={22} />
                      </span>

                      <span>
                        <strong>{category.title}</strong>
                        <small>{category.description}</small>
                      </span>

                      <ArrowUpRight size={17} />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* GALLERY */}

          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              `srcs-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMenus}
          >
            Gallery
          </NavLink>

          {/* TESTIMONIALS */}

          <NavLink
            to="/testimonials"
            className={({ isActive }) =>
              `srcs-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMenus}
          >
            Testimonials
          </NavLink>

          {/* CONTACT */}

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `srcs-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMenus}
          >
            Contact
          </NavLink>

          {/* ENQUIRE NOW */}

          <Link
            to="/contact"
            className="srcs-nav-enquire"
            onClick={closeMenus}
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>

        </nav>
      </div>
    </header>
  );
}

export default Navbar;
