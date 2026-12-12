
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Megaphone,
  ChartNoAxesCombined,
  Palette,
  Database,
  ShieldCheck,
  Globe,
  GraduationCap,
  Laptop,
  BookOpen,
  Users,
  CheckCircle2,
  X,
  Download,
  Mail,
  Phone,
  User,
  Clock,
} from "lucide-react";

// =====================================
// API CONFIGURATION
// =====================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// =====================================
// DEFAULT TECHNOGLOBE COURSES
// =====================================

const defaultCourses = [
  {
    id: "web-development",
    title: "Web Development",
    category: "Development",
    duration: "4 Months",
    fees: "₹40,000",
    pdf: "/pdf/web-development.pdf",
    icon: Code2,
    description:
      "Learn to create modern and responsive websites using frontend and backend technologies.",
    introduction:
      "This course introduces you to modern web development. Learn how websites are designed, developed and made responsive using frontend and backend technologies. Build practical projects and develop a foundation for working in web development.",
    topics: [
      "HTML & CSS",
      "JavaScript",
      "React.js",
      "Node.js Basics",
      "Responsive Website Design",
      "Practical Website Projects",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    category: "Marketing",
    duration: "3 Months",
    fees: "₹40,000",
    pdf: "/pdf/digital-marketing.pdf",
    icon: Megaphone,
    description:
      "Understand online marketing strategies, social media, SEO and digital promotion.",
    introduction:
      "Learn how businesses promote their products and services online. Explore digital marketing channels, content strategies and the fundamentals of online promotion.",
    topics: [
      "SEO Basics",
      "Social Media Marketing",
      "Content Marketing",
      "Google Ads Basics",
      "Digital Promotion",
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    category: "Data & Analytics",
    duration: "3 Months",
    fees: "₹40,000",
    pdf: "/pdf/data-analytics.pdf",
    icon: ChartNoAxesCombined,
    description:
      "Learn how to work with data, create reports and understand useful business insights.",
    introduction:
      "Understand how data is collected, organised and analysed. Learn to work with spreadsheets, prepare reports and present information through visual dashboards.",
    topics: [
      "Excel",
      "Data Cleaning",
      "Power BI Basics",
      "Data Visualization",
      "Report Preparation",
    ],
  },
  {
    id: "graphic-designing",
    title: "Graphic Designing",
    category: "Design",
    duration: "3 Months",
    fees: "₹40,000",
    pdf: "/pdf/graphic-designing.pdf",
    icon: Palette,
    description:
      "Explore visual design concepts and learn to create digital graphics.",
    introduction:
      "Explore the fundamentals of visual communication and digital design. Learn how to create creative graphics using design principles, typography and colours.",
    topics: [
      "Design Principles",
      "Typography",
      "Color Theory",
      "Digital Graphics",
      "Design Projects",
    ],
  },
  {
    id: "data-science",
    title: "Data Science",
    category: "Technology",
    duration: "4 Months",
    fees: "₹40,000",
    pdf: "/pdf/data-science.pdf",
    icon: Database,
    description:
      "Get introduced to data science concepts, programming and data-based problem solving.",
    introduction:
      "Explore the fundamentals of data science and learn how programming and data analysis can help solve real-world problems. Build an understanding of data handling and introductory machine learning concepts.",
    topics: [
      "Python Basics",
      "Data Handling",
      "Statistics Basics",
      "Data Analysis",
      "Introduction to Machine Learning",
    ],
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    category: "Technology",
    duration: "3 Months",
    fees: "₹40,000",
    pdf: "/pdf/cyber-security.pdf",
    icon: ShieldCheck,
    description:
      "Understand digital safety, security fundamentals and responsible online practices.",
    introduction:
      "Learn the fundamentals of cybersecurity, digital safety and responsible online practices. Understand common security concepts and ways to protect digital information.",
    topics: [
      "Security Fundamentals",
      "Network Basics",
      "Online Safety",
      "Risk Awareness",
      "Digital Protection",
    ],
  },
  {
    id: "web-designing",
    title: "Web Designing",
    category: "Design",
    duration: "2 Months",
    fees: "₹40,000",
    pdf: "/pdf/web-designing.pdf",
    icon: Globe,
    description:
      "Learn the fundamentals of designing attractive and user-friendly websites.",
    introduction:
      "Learn how to design attractive and user-friendly websites. Understand page layouts, styling and responsive design principles through practical exercises.",
    topics: [
      "HTML",
      "CSS",
      "Responsive Design",
      "Website Layouts",
      "Basic Website Projects",
    ],
  },
];

// =====================================
// ANIMATED STATISTICS
// =====================================

const stats = [
  { value: 26, suffix: "+", label: "Years Of Excellence" },
  {
    value: 250,
    suffix: "+",
    label: "Available Career Courses with AI Integration",
  },
  { value: 500, suffix: "+", label: "Tie-up Companies Pan-India" },
  { value: 400, suffix: "k+", label: "Trained & Placed Students" },
  { value: 150, suffix: "+", label: "Centers in 6+ Countries" },
  { value: 35, suffix: "+", label: "Awards & Recognition" },
];

function AnimatedStats() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 2200;
    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(
        stats.map((stat) => Math.floor(stat.value * eased))
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [started]);

  return (
    <section
      className="tg-stats-section"
      ref={sectionRef}
      aria-label="Technoglobe statistics"
    >
      <div className="tg-stats-container">
        {stats.map((stat, index) => (
          <div className="tg-stat-item" key={stat.label}>
            <h2>
              {counts[index]}
              {stat.suffix}
            </h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// =====================================
// HIGHLIGHTS
// =====================================

const highlights = [
  {
    icon: Laptop,
    title: "Practical Learning",
    text: "Learn concepts through practical exercises and activities.",
  },
  {
    icon: Users,
    title: "Learning Guidance",
    text: "Get guidance while learning new digital skills.",
  },
  {
    icon: BookOpen,
    title: "Skill-Based Courses",
    text: "Explore courses focused on useful digital skills.",
  },
  {
    icon: GraduationCap,
    title: "Learning Support",
    text: "Build your understanding step by step.",
  },
];

// =====================================
// AFFILIATIONS & CLIENT COMPANIES
// =====================================

const affiliations = [
  { name: "Skill Development Council Canada", logo: "/SDCC.png" },
  { name: "Microsoft Technology Associate", logo: "/MTA.png" },
  { name: "Rajasthan Technical University", logo: "/RTU.png" },
  { name: "NSDC", logo: "/NSDC.png" },
];

const clientCompanies = [
  { name: "Microsoft", logo: "/Mircrosoft.png" },
  { name: "QDegrees", logo: "/QDegrees.png" },
  { name: "Microlink Solutions", logo: "/Microlink.png" },
  { name: "Accenture", logo: "/Accenture.png" },
  { name: "AppLabs", logo: "/Applabs.png" },
  { name: "BitAce", logo: "/BitAce.png" },
];

// =====================================
// LOGO CAROUSEL
// =====================================

function LogoCarousel({ items, reverse = false }) {
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(
    reverse ? "right" : "left"
  );

  const changeDirection = () => {
    setDirection((current) =>
      current === "left" ? "right" : "left"
    );
  };

  return (
    <div className="tg-logo-carousel-wrapper">
      <button
        type="button"
        className="tg-logo-arrow"
        aria-label="Change logo scrolling direction"
        onClick={changeDirection}
      >
        <ChevronLeft size={25} />
      </button>

      <div
        className={`tg-logo-carousel ${paused ? "paused" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className={`tg-logo-track ${
            direction === "right" ? "move-right" : "move-left"
          }`}
        >
          {[...items, ...items].map((item, index) => (
            <div
              className="tg-logo-card"
              key={`${item.name}-${index}`}
            >
              <img
                src={item.logo}
                alt={item.name}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="tg-logo-arrow"
        aria-label="Change logo scrolling direction"
        onClick={changeDirection}
      >
        <ChevronRight size={25} />
      </button>
    </div>
  );
}

// =====================================
// ICON HELPER FOR DATABASE COURSES
// =====================================

const getCourseIcon = (name = "") => {
  if (/web development|programming|coding/i.test(name)) return Code2;
  if (/marketing/i.test(name)) return Megaphone;
  if (/analytics/i.test(name)) return ChartNoAxesCombined;
  if (/data science|database/i.test(name)) return Database;
  if (/graphic|design/i.test(name)) return Palette;
  if (/security/i.test(name)) return ShieldCheck;

  return Laptop;
};

// =====================================
// NORMALIZE COURSE SKILLS
// =====================================

const getCourseSkills = (skills, fallback = []) => {
  if (Array.isArray(skills)) {
    return skills
      .map((skill) => String(skill).trim())
      .filter(Boolean);
  }

  if (typeof skills === "string" && skills.trim()) {
    return skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return fallback;
};

// =====================================
// FORMAT DATABASE FEES
// =====================================

const formatCourseFee = (fee, fallback = "Contact for Fees") => {
  if (fee === null || fee === undefined || fee === "") {
    return fallback;
  }

  const numericFee = Number(fee);

  if (Number.isFinite(numericFee)) {
    return `₹${numericFee.toLocaleString("en-IN")}`;
  }

  return String(fee);
};

// =====================================
// NORMALIZE DATABASE COURSE
// =====================================

const normalizeDatabaseCourse = (course) => {
  const name = String(course.name || "New Course").trim();

  const existingCourse = defaultCourses.find(
    (item) =>
      item.title.trim().toLowerCase() === name.toLowerCase()
  );

  const feeFallback = existingCourse?.fees || "Contact for Fees";

  return {
    ...(existingCourse || {}),

    id: course._id || existingCourse?.id || name,
    title: name,

    category:
      existingCourse?.category ||
      course.category ||
      "Technology",

    duration:
      course.duration ||
      existingCourse?.duration ||
      "Not specified",

    fees: formatCourseFee(course.fees, feeFallback),

    pdf:
      course.pdfData ||
      existingCourse?.pdf ||
      "",

    pdfName: course.pdfName || "",

    description:
      course.description ||
      existingCourse?.description ||
      "Course details will be updated soon.",

    introduction:
      course.description ||
      existingCourse?.introduction ||
      existingCourse?.description ||
      "Course details will be updated soon.",

    topics: getCourseSkills(
      course.skills,
      existingCourse?.topics || []
    ),

    icon:
      existingCourse?.icon ||
      getCourseIcon(name),
  };
};

// =====================================
// MAIN TECHNOGLOBE PAGE
// =====================================

function Technoglobe() {
  const [courses, setCourses] = useState(defaultCourses);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [popupType, setPopupType] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const SelectedCourseIcon = selectedCourse?.icon;

  // =====================================
  // FETCH COURSES FROM MONGODB
  // =====================================

  useEffect(() => {
    let isMounted = true;

    const fetchCourses = async () => {
      try {
        setCoursesLoading(true);
        setCoursesError("");

        const response = await fetch(`${API_URL}/api/courses`);

        if (!response.ok) {
          throw new Error("Unable to fetch courses.");
        }

        const data = await response.json();

        const databaseCourses = Array.isArray(data)
          ? data
          : Array.isArray(data.courses)
            ? data.courses
            : [];

        const technoglobeCourses = databaseCourses
          .filter(
            (course) =>
              course.active !== false &&
              String(course.category || "").trim().toLowerCase() ===
                "technoglobe"
          )
          .map(normalizeDatabaseCourse);

        if (isMounted) {
          setCourses(technoglobeCourses);
        }
      } catch (error) {
        console.error("Technoglobe Courses Error:", error);

        if (isMounted) {
          setCoursesError(
            "Unable to load updated courses. Showing existing courses."
          );

          setCourses(defaultCourses);
        }
      } finally {
        if (isMounted) {
          setCoursesLoading(false);
        }
      }
    };

    fetchCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  // =====================================
  // PDF ENQUIRY CONDITION
  // =====================================

  const requiresPdfEnquiry = (course) =>
    String(course.duration || "").trim().toLowerCase() ===
    "4 months";

  // =====================================
  // OPEN COURSE POPUP
  // =====================================

  const openCoursePopup = (course) => {
    setSelectedCourse(course);
    setPopupType("details");
    setFormData({ name: "", email: "", mobile: "" });
    setFormMessage("");
    setIsSubmitting(false);
  };

  // =====================================
  // OPEN ENQUIRY
  // =====================================

  const openEnquiryPopup = (type) => {
    setPopupType(type);
    setFormData({ name: "", email: "", mobile: "" });
    setFormMessage("");
    setIsSubmitting(false);
  };

  // =====================================
  // CLOSE ALL POPUPS
  // =====================================

  const closeCoursePopup = () => {
    setSelectedCourse(null);
    setPopupType("");
    setFormMessage("");
    setIsSubmitting(false);
  };

  // =====================================
  // ESCAPE KEY
  // =====================================

  useEffect(() => {
    if (!selectedCourse) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeCoursePopup();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selectedCourse]);

  // =====================================
  // FORM VALIDATION
  // =====================================

  const validateForm = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const mobile = formData.mobile.trim();

    if (!name || !email || !mobile) {
      setFormMessage("Please fill in all the fields.");
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setFormMessage("Please enter a valid 10-digit mobile number.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormMessage("Please enter a valid email address.");
      return false;
    }

    return true;
  };

  // =====================================
  // SEND ENQUIRY TO BACKEND + GOOGLE SHEET
  // =====================================

  const sendEnquiry = async (type) => {
    const isPdfEnquiry = type === "pdf";

    const response = await fetch(`${API_URL}/api/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name.trim(),
        email: formData.email.trim(),

        // Backend expects phone, not mobile.
        phone: formData.mobile.trim(),

        course: selectedCourse.title,
        courseId: selectedCourse.id,
        duration: selectedCourse.duration,

        // Backend enquiry type.
        enquiryType: type,

        // Used by backend to select the correct Google Sheet tab.
        source: isPdfEnquiry ? "pdf" : "course-popup",

        // Exact institute name for Google Sheets.
        institute: "Technoglobe",
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === false) {
      throw new Error(
        data.message || "Unable to submit enquiry."
      );
    }

    return data;
  };

  // =====================================
  // PDF ENQUIRY SUBMIT
  // =====================================

  const handlePdfSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || !selectedCourse) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormMessage("");

    try {
      await sendEnquiry("pdf");

      if (!selectedCourse.pdf) {
        setFormMessage(
          "Your enquiry was submitted, but the course PDF is not available yet. Please contact the centre."
        );
        return;
      }

      const link = document.createElement("a");

      link.href = selectedCourse.pdf;
      link.download =
        selectedCourse.pdfName ||
        `${selectedCourse.id}.pdf`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setFormMessage(
        "Your enquiry has been submitted successfully. Your course PDF download has been requested."
      );
    } catch (error) {
      console.error("PDF Enquiry Error:", error);

      setFormMessage(
        "Enquiry could not be submitted. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // =====================================
  // COURSE POPUP CONTACT SUBMIT
  // =====================================

  const handleContactSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || !selectedCourse) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormMessage("");

    try {
      await sendEnquiry("contact");

      setFormMessage(
        "Your enquiry has been submitted successfully. The centre will contact you."
      );
    } catch (error) {
      console.error("Contact Enquiry Error:", error);

      setFormMessage(
        "Enquiry could not be submitted. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="technoglobe-page">

      {/* HERO */}

      <section className="technoglobe-hero">
        <div className="technoglobe-container">
          <div className="technoglobe-hero-grid">
            <div className="technoglobe-hero-content">
              <span className="technoglobe-eyebrow">
                <span></span>
                TECHNOLOGY · INNOVATION · SKILLS
              </span>

              <h1>
                Empowering Skills.
                <br />
                <span>Shaping Futures.</span>
              </h1>

              <p>
                Discover professional IT and digital skill courses at
                Technoglobe. Gain practical knowledge, explore new
                technologies and take confident steps towards your career.
              </p>

              <div className="technoglobe-hero-actions">
                <a
                  href="#technoglobe-courses"
                  className="technoglobe-btn-primary"
                >
                  Explore Courses
                  <ArrowRight size={18} />
                </a>

                <Link
                  to="/contact"
                  className="technoglobe-btn-outline"
                >
                  Enquire Now
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="technoglobe-hero-points">
                <span>
                  <CheckCircle2 size={16} />
                  Industry-Relevant Skills
                </span>
                <span>
                  <CheckCircle2 size={16} />
                  Practical Learning
                </span>
              </div>
            </div>

            <div className="technoglobe-hero-visual">
              <div className="technoglobe-image-wrapper">
                <img
                  src="/technoglobe-logo.jpeg"
                  alt="Technoglobe"
                  className="technoglobe-hero-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section className="technoglobe-intro section-padding">
        <div className="technoglobe-container">
          <div className="technoglobe-section-heading">
            <span className="technoglobe-eyebrow">
              ABOUT TECHNOGLOBE
            </span>

            <h2>
              Build Your Skills in the
              <span> Digital World</span>
            </h2>

            <p>
              Technoglobe brings together technology and creative learning.
              Explore different areas of the digital world and develop
              practical knowledge through structured courses.
            </p>
          </div>

          <div className="technoglobe-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  className="technoglobe-highlight-card"
                  key={index}
                >
                  <div className="technoglobe-highlight-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATISTICS */}

      <AnimatedStats />

      {/* AFFILIATIONS */}

      <section className="tg-affiliations-section">
        <div className="technoglobe-container">
          <div className="tg-logo-heading">
            <span className="technoglobe-eyebrow">
              RECOGNITION & ASSOCIATIONS
            </span>
            <h2>
              Our <span>Accreditations & Partnerships</span>
            </h2>
          </div>

          <LogoCarousel items={affiliations} />
        </div>
      </section>

      {/* CLIENTS */}

      <section className="tg-clients-section">
        <div className="technoglobe-container">
          <div className="tg-logo-heading">
            <span className="technoglobe-eyebrow">
              INDUSTRY CONNECTIONS
            </span>
            <h2>
              Trusted by <span>Industry Leaders</span>
            </h2>
          </div>

          <LogoCarousel items={clientCompanies} reverse />
        </div>
      </section>

      {/* COURSES TABLE */}

      <section
        className="technoglobe-courses-section section-padding"
        id="technoglobe-courses"
      >
        <div className="technoglobe-container">
          <div className="technoglobe-section-heading">
            <span className="technoglobe-eyebrow">
              OUR PROGRAMS
            </span>

            <h2>
              Explore Our <span>Courses</span>
            </h2>

            <p>
              Choose from technology, development, design and digital
              marketing courses.
            </p>
          </div>

          <div className="technoglobe-course-table-wrap">
            <table className="technoglobe-course-table">
              <thead>
                <tr>
                  <th>Sr. No.</th>
                  <th>Course</th>
                  <th>Duration</th>
                  <th>Fees</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {coursesLoading && (
                  <tr>
                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                        padding: "20px",
                      }}
                    >
                      Loading courses...
                    </td>
                  </tr>
                )}

                {!coursesLoading && coursesError && (
                  <tr>
                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                        padding: "15px",
                      }}
                    >
                      {coursesError}
                    </td>
                  </tr>
                )}

                {!coursesLoading && courses.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                        padding: "20px",
                      }}
                    >
                      No courses available.
                    </td>
                  </tr>
                )}

                {!coursesLoading &&
                  courses.map((course, index) => {
                    const Icon = course.icon || Laptop;

                    return (
                      <tr key={course.id}>
                        <td data-label="Sr. No.">
                          {index + 1}
                        </td>

                        <td data-label="Course">
                          <div className="technoglobe-table-course">
                            <span className="technoglobe-table-course-icon">
                              <Icon size={21} />
                            </span>

                            <div>
                              <strong>{course.title}</strong>
                              <small>{course.category}</small>
                            </div>
                          </div>
                        </td>

                        <td data-label="Duration">
                          {course.duration}
                        </td>

                        <td data-label="Fees">
                          <strong>{course.fees}</strong>
                        </td>

                        <td data-label="Details">
                          <button
                            type="button"
                            className="technoglobe-table-details-btn"
                            onClick={() => openCoursePopup(course)}
                          >
                            View More
                            <ArrowRight size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

          <p className="technoglobe-duration-note">
            Course durations are indicative and should be confirmed
            with the institute.
          </p>
        </div>
      </section>

      {/* ALL COURSE POPUPS */}

      {selectedCourse && (
        <div
          className="technoglobe-modal-overlay"
          onClick={closeCoursePopup}
        >
          <div
            className="technoglobe-course-modal technoglobe-details-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
          >
            <button
              type="button"
              className="technoglobe-modal-close"
              onClick={closeCoursePopup}
              aria-label="Close popup"
            >
              <X size={22} />
            </button>

            {/* COURSE DETAILS */}

            {popupType === "details" && (
              <>
                <div className="technoglobe-modal-header">
                  <div className="technoglobe-modal-icon">
                    {SelectedCourseIcon && (
                      <SelectedCourseIcon size={30} />
                    )}
                  </div>

                  <span className="technoglobe-course-category">
                    {selectedCourse.category}
                  </span>
                </div>

                <h2 id="course-modal-title">
                  {selectedCourse.title}
                </h2>

                <p className="technoglobe-modal-description">
                  {selectedCourse.introduction ||
                    selectedCourse.description}
                </p>

                <div className="technoglobe-details-duration">
                  <div>
                    <span>
                      <Clock size={15} /> Course Duration
                    </span>
                    <strong>{selectedCourse.duration}</strong>
                  </div>

                  <div>
                    <span>Course Fees</span>
                    <strong>{selectedCourse.fees}</strong>
                  </div>
                </div>

                <div className="technoglobe-details-skills">
                  <h3>
                    <CheckCircle2 size={20} />
                    Skills You Will Learn
                  </h3>

                  <div className="technoglobe-details-skill-list">
                    {(selectedCourse.topics || []).map(
                      (topic, index) => (
                        <div
                          className="technoglobe-details-skill"
                          key={`${selectedCourse.id}-${index}`}
                        >
                          <CheckCircle2 size={18} />
                          <span>{topic}</span>
                        </div>
                      )
                    )}

                    {(!selectedCourse.topics ||
                      selectedCourse.topics.length === 0) && (
                      <p>
                        Course topics will be updated soon.
                      </p>
                    )}
                  </div>
                </div>

                <p className="technoglobe-details-note">
                  {requiresPdfEnquiry(selectedCourse)
                    ? "Fill in your details to submit an enquiry and get the course PDF."
                    : "Want to know more about this course? Contact the centre and our team will get in touch with you."}
                </p>

                {requiresPdfEnquiry(selectedCourse) ? (
                  <button
                    type="button"
                    className="technoglobe-course-details-btn technoglobe-details-contact-btn"
                    onClick={() => openEnquiryPopup("pdf-enquiry")}
                  >
                    Get Course PDF
                    <Download size={18} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="technoglobe-course-details-btn technoglobe-details-contact-btn"
                    onClick={() => openEnquiryPopup("contact-enquiry")}
                  >
                    Contact the Centre
                    <ArrowRight size={18} />
                  </button>
                )}
              </>
            )}

            {/* PDF ENQUIRY */}

            {popupType === "pdf-enquiry" && (
              <>
                <div className="technoglobe-modal-header">
                  <div className="technoglobe-modal-icon">
                    <Download size={28} />
                  </div>

                  <span className="technoglobe-course-category">
                    COURSE PDF ENQUIRY
                  </span>
                </div>

                <button
                  type="button"
                  className="technoglobe-back-btn"
                  onClick={() => {
                    setPopupType("details");
                    setFormMessage("");
                  }}
                >
                  ← Back to Course Details
                </button>

                <h2 id="course-modal-title">
                  Get Your Course PDF
                </h2>

                <p className="technoglobe-modal-description">
                  Enter your details to submit your enquiry and download
                  the selected course brochure.
                </p>

                <div className="technoglobe-selected-course">
                  <span>SELECTED COURSE</span>
                  <strong>{selectedCourse.title}</strong>
                  <small>{selectedCourse.duration}</small>
                </div>

                <form
                  className="technoglobe-enquiry-form"
                  onSubmit={handlePdfSubmit}
                >
                  <div className="technoglobe-form-group">
                    <label htmlFor="tg-pdf-name">Full Name</label>
                    <div className="technoglobe-form-input">
                      <User size={17} />
                      <input
                        id="tg-pdf-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            name: event.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="technoglobe-form-group">
                    <label htmlFor="tg-pdf-mobile">
                      Mobile Number
                    </label>
                    <div className="technoglobe-form-input">
                      <Phone size={17} />
                      <input
                        id="tg-pdf-mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter 10-digit mobile number"
                        value={formData.mobile}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            mobile: event.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10),
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="technoglobe-form-group">
                    <label htmlFor="tg-pdf-email">
                      Email Address
                    </label>
                    <div className="technoglobe-form-input">
                      <Mail size={17} />
                      <input
                        id="tg-pdf-email"
                        type="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            email: event.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  {formMessage && (
                    <p
                      className="technoglobe-form-message"
                      role="status"
                    >
                      {formMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="technoglobe-course-details-btn technoglobe-details-contact-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Submitting..."
                      : "Submit & Download PDF"}
                    <Download size={18} />
                  </button>
                </form>
              </>
            )}

            {/* CONTACT ENQUIRY */}

            {popupType === "contact-enquiry" && (
              <>
                <div className="technoglobe-modal-header">
                  <div className="technoglobe-modal-icon">
                    <Mail size={28} />
                  </div>

                  <span className="technoglobe-course-category">
                    CONTACT TECHNO GLOBE
                  </span>
                </div>

                <button
                  type="button"
                  className="technoglobe-back-btn"
                  onClick={() => {
                    setPopupType("details");
                    setFormMessage("");
                  }}
                >
                  ← Back to Course Details
                </button>

                <h2 id="course-modal-title">
                  Request Course Information
                </h2>

                <p className="technoglobe-modal-description">
                  Fill in your details. Our centre will contact you
                  regarding this course.
                </p>

                <div className="technoglobe-selected-course">
                  <span>SELECTED COURSE</span>
                  <strong>{selectedCourse.title}</strong>
                  <small>{selectedCourse.duration}</small>
                </div>

                <form
                  className="technoglobe-enquiry-form"
                  onSubmit={handleContactSubmit}
                >
                  <div className="technoglobe-form-group">
                    <label htmlFor="tg-contact-name">Full Name</label>
                    <div className="technoglobe-form-input">
                      <User size={17} />
                      <input
                        id="tg-contact-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            name: event.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="technoglobe-form-group">
                    <label htmlFor="tg-contact-email">
                      Email Address
                    </label>
                    <div className="technoglobe-form-input">
                      <Mail size={17} />
                      <input
                        id="tg-contact-email"
                        type="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            email: event.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="technoglobe-form-group">
                    <label htmlFor="tg-contact-mobile">
                      Phone Number
                    </label>
                    <div className="technoglobe-form-input">
                      <Phone size={17} />
                      <input
                        id="tg-contact-mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter 10-digit mobile number"
                        value={formData.mobile}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            mobile: event.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10),
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="technoglobe-form-group">
                    <label htmlFor="tg-contact-course">
                      Selected Course
                    </label>
                    <input
                      id="tg-contact-course"
                      type="text"
                      value={selectedCourse.title}
                      readOnly
                    />
                  </div>

                  {formMessage && (
                    <p
                      className="technoglobe-form-message"
                      role="status"
                    >
                      {formMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="technoglobe-course-details-btn technoglobe-details-contact-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Request"}
                    <ArrowRight size={18} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM ENQUIRY SECTION */}

      <section
        className="technoglobe-enquiry-section section-padding"
        id="technoglobe-enquiry"
      >
        <div className="technoglobe-container">
          <div className="technoglobe-enquiry-redirect">
            <span className="technoglobe-eyebrow">
              START YOUR LEARNING JOURNEY
            </span>

            <h2>
              Interested in a Course?
              <br />
              <span>Let's Connect.</span>
            </h2>

            <p>
              Have questions about course details, duration or admission?
              Visit our Contact page and send us your enquiry.
            </p>

            <Link
              to="/contact"
              className="technoglobe-contact-btn"
            >
              Go to Contact Page
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Technoglobe;
