
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  BarChart3,
  Clock3,
  GraduationCap,
  X,
  Calculator,
  Laptop,
  Target,
  Award,
  CheckCircle2,
  User,
  Mail,
  Phone,
  Download,
  BookOpen,
  FileSpreadsheet,
} from "lucide-react";

// =====================================
// API CONFIGURATION
// =====================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// =====================================
// TEMPORARY FRONTEND STORAGE
// =====================================

const STORAGE_KEY = "srcs_enquiries";

// =====================================
// ORIGINAL COURSES
// KEEP EXISTING COURSES
// =====================================

const defaultCourses = [
  {
    id: "data-analytics",
    title: "Data Analytics",
    subtitle: "Data Analysis & Visualization",
    description:
      "Learn to organize, analyze and visualize data to understand business information and make better decisions.",
    duration: "4 Months",
    fees: "₹6,000",
    level: "Beginner to Advanced",
    icon: BarChart3,
    pdf: "/pdf/data-analytics.pdf",
    topics: [
      "Introduction to Data Analytics",
      "MS Excel & Data Management",
      "Data Cleaning and Analysis",
      "Data Visualization",
      "Reports and Dashboards",
    ],
  },
  {
    id: "tally-prime",
    title: "Tally Prime",
    subtitle: "Accounting & Business Management",
    description:
      "Learn accounting, GST, inventory and business management using Tally Prime.",
    duration: "2 Months",
    fees: "contact",
    level: "Beginner to Advanced",
    icon: Calculator,
    topics: [
      "Introduction to Accounting",
      "Company Creation & Configuration",
      "Voucher Entry & Ledger Management",
      "GST and Taxation",
      "Inventory Management & Reports",
    ],
  },
  {
    id: "advanced-excel",
    title: "Advanced Excel",
    subtitle: "Advanced Spreadsheet Skills",
    description:
      "Develop advanced spreadsheet skills to organize information, perform calculations and prepare professional reports.",
    duration: "2 Months",
    fees: "contact",
    level: "Beginner to Advanced",
    icon: FileSpreadsheet,
    topics: [
      "Advanced Excel Functions",
      "Logical and Lookup Functions",
      "Data Sorting and Filtering",
      "Pivot Tables and Charts",
      "Data Analysis and Reports",
    ],
  },
  {
    id: "computer-basic",
    title: "Computer Basic",
    subtitle: "Fundamentals of Computers",
    description:
      "Build a strong foundation in computer knowledge, office applications and everyday digital skills.",
    duration: "2 Months",
    fees: "contact",
    level: "Beginner",
    icon: Laptop,
    topics: [
      "Introduction to Computers",
      "Windows Operating System",
      "MS Word Basics",
      "Internet and Email",
      "Basic Computer Applications",
    ],
  },
  {
    id: "industrial-accounting",
    title: "Industrial Accounting",
    subtitle: "Accounting & Financial Management",
    description:
      "Understand practical accounting concepts and financial management used in business operations.",
    duration: "3 Months",
    fees: "contact",
    level: "Beginner to Advanced",
    icon: BookOpen,
    topics: [
      "Accounting Fundamentals",
      "Financial Transactions",
      "Ledger and Journal Entries",
      "GST and Taxation Basics",
      "Financial Statements",
    ],
  },
];

// =====================================
// FACILITIES
// =====================================

const facilities = [
  {
    icon: Laptop,
    title: "Practical Learning",
    description: "Understand concepts through practical learning.",
  },
  {
    icon: Target,
    title: "Skill Development",
    description: "Improve your knowledge and professional skills.",
  },
  {
    icon: Award,
    title: "Career Preparation",
    description: "Prepare for learning and future opportunities.",
  },
];

// =====================================
// COURSE ICON HELPER
// =====================================

const getCourseIcon = (name = "") => {
  const value = name.toLowerCase();

  if (
    value.includes("analytics") ||
    value.includes("data")
  ) {
    return BarChart3;
  }

  if (
    value.includes("tally") ||
    value.includes("account")
  ) {
    return Calculator;
  }

  if (value.includes("excel")) {
    return FileSpreadsheet;
  }

  if (value.includes("computer")) {
    return Laptop;
  }

  return BookOpen;
};

// =====================================
// COURSE FEES FORMATTER
// =====================================

const formatCourseFees = (fee) => {
  if (
    fee === null ||
    fee === undefined ||
    fee === ""
  ) {
    return "Contact";
  }

  const numericFee = Number(fee);

  if (Number.isFinite(numericFee)) {
    return `₹${numericFee.toLocaleString("en-IN")}`;
  }

  return String(fee);
};

// =====================================
// NORMALIZE COURSE TOPICS
// =====================================

const getCourseTopics = (skills, fallback = []) => {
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
// MAP DATABASE COURSE
// =====================================

const mapDatabaseCourse = (course) => {
  const name = course.name || "SRCS Course";

  const existingCourse = defaultCourses.find(
    (item) =>
      item.title.trim().toLowerCase() ===
      name.trim().toLowerCase()
  );

  return {
    // Keep original presentation details where available.
    ...(existingCourse || {}),

    // Database controls course identity and information.
    id: course._id || existingCourse?.id || name,

    title: name,

    subtitle:
      existingCourse?.subtitle ||
      "Professional Skill Development",

    description:
      course.description !== undefined &&
      course.description !== null
        ? course.description
        : existingCourse?.description ||
          "Course details will be updated soon.",

    duration:
      course.duration ||
      existingCourse?.duration ||
      "Not specified",

    // Database fees take priority over frontend defaults.
    fees: formatCourseFees(course.fees),

    level:
      course.level ||
      existingCourse?.level ||
      "Beginner to Advanced",

    // Use database PDF when available.
    // Otherwise retain the original PDF for existing courses.
    pdf:
      course.pdfData ||
      existingCourse?.pdf ||
      "",

    pdfName: course.pdfName || "",

    // Database skills take priority over original topics.
    topics: getCourseTopics(
      course.skills,
      existingCourse?.topics || []
    ),

    icon:
      existingCourse?.icon ||
      getCourseIcon(name),
  };
};

// =====================================
// MAIN COMPONENT
// =====================================

function SRCS() {
  const [courses, setCourses] = useState(defaultCourses);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [popupType, setPopupType] = useState("details");

  const [enquiry, setEnquiry] = useState({
    name: "",
    mobile: "",
    email: "",
  });

  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const SelectedCourseIcon =
    selectedCourse?.icon || BookOpen;

  // =====================================
  // FETCH SRCS COURSES FROM MONGODB
  // DATABASE IS THE PRIMARY SOURCE
  // =====================================

  useEffect(() => {
    let isMounted = true;

    const fetchCourses = async () => {
      try {
        setCoursesLoading(true);
        setCoursesError("");

        const response = await fetch(
          `${API_URL}/api/courses`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch courses");
        }

        const data = await response.json();

        const databaseCourses = Array.isArray(data)
          ? data
          : Array.isArray(data.courses)
            ? data.courses
            : [];

        // Only active SRCS courses are displayed.
        const srcsCourses = databaseCourses
          .filter(
            (course) =>
              course.active !== false &&
              String(course.category || "")
                .trim()
                .toLowerCase() === "srcs"
          )
          .map(mapDatabaseCourse);

        // Do not merge the entire default list here.
        // This ensures deleted/inactive courses do not reappear.
        if (isMounted) {
          setCourses(srcsCourses);
        }
      } catch (error) {
        console.error("SRCS Courses Error:", error);

        if (isMounted) {
          setCoursesError(
            "Unable to connect to the server. Showing saved courses."
          );

          // Fallback only when API is unavailable.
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
  // COURSE TYPE CHECK
  // =====================================

  const requiresPdfEnquiry = (course) => {
    const duration = String(
      course.duration || ""
    )
      .trim()
      .toLowerCase();

    return [
      "1 year",
      "6 months",
      "4 months",
    ].includes(duration);
  };

  // =====================================
  // OPEN COURSE POPUP
  // =====================================

  const openCoursePopup = (course) => {
    setSelectedCourse(course);
    setPopupType("details");

    setEnquiry({
      name: "",
      mobile: "",
      email: "",
    });

    setFormMessage("");
    setIsSubmitting(false);
  };

  // =====================================
  // OPEN ENQUIRY POPUP
  // =====================================

  const openEnquiryPopup = (type) => {
    setPopupType(type);

    setEnquiry({
      name: "",
      mobile: "",
      email: "",
    });

    setFormMessage("");
  };

  // =====================================
  // CLOSE POPUP
  // =====================================

  const closeCoursePopup = () => {
    setSelectedCourse(null);
    setPopupType("details");

    setEnquiry({
      name: "",
      mobile: "",
      email: "",
    });

    setFormMessage("");
    setIsSubmitting(false);
  };

  // =====================================
  // ESCAPE KEY & BODY SCROLL
  // =====================================

  useEffect(() => {
    if (!selectedCourse) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeCoursePopup();
      }
    };

    document.body.style.overflow = "hidden";

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.body.style.overflow = "";

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [selectedCourse]);

  // =====================================
  // FORM VALIDATION
  // =====================================

  const validateForm = () => {
    const name = enquiry.name.trim();
    const mobile = enquiry.mobile.trim();
    const email = enquiry.email.trim();

    if (!name || !mobile || !email) {
      setFormMessage(
        "Please fill in all the fields."
      );

      return false;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setFormMessage(
        "Please enter a valid 10-digit mobile number."
      );

      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormMessage(
        "Please enter a valid email address."
      );

      return false;
    }

    return true;
  };

  // =====================================
  // SAVE ENQUIRY TEMPORARILY
  // =====================================

  const saveEnquiry = (type) => {
    const newEnquiry = {
      id: Date.now(),
      name: enquiry.name.trim(),
      mobile: enquiry.mobile.trim(),
      email: enquiry.email.trim(),
      course: selectedCourse.title,
      courseId: selectedCourse.id,
      duration: selectedCourse.duration,
      enquiryType: type,
      institute: "SRCS Infotech",
      createdAt: new Date().toISOString(),
    };

    const existingEnquiries = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        ...existingEnquiries,
        newEnquiry,
      ])
    );

    return newEnquiry;
  };

  // =====================================
  // PDF ENQUIRY SUBMIT
  // =====================================

  const handlePdfSubmit = (event) => {
    event.preventDefault();

    if (isSubmitting || !selectedCourse) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormMessage("");

    try {
      saveEnquiry("pdf");

      if (!selectedCourse.pdf) {
        setFormMessage(
          "Your enquiry has been saved, but the PDF is not assigned yet."
        );

        return;
      }

      const link = document.createElement("a");

      link.href = selectedCourse.pdf;

      link.download =
        selectedCourse.pdfName ||
        `${selectedCourse.title
          .toLowerCase()
          .replace(/\s+/g, "-")}.pdf`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setFormMessage(
        "Your enquiry has been saved. Your PDF download has been requested."
      );
    } catch (error) {
      console.error("Enquiry save error:", error);

      setFormMessage(
        "Unable to save your enquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // =====================================
  // CONTACT CENTRE FORM SUBMIT
  // =====================================

  const handleContactSubmit = (event) => {
    event.preventDefault();

    if (isSubmitting || !selectedCourse) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormMessage("");

    try {
      saveEnquiry("contact");

      setFormMessage(
        "Your request has been saved successfully. The centre will contact you."
      );
    } catch (error) {
      console.error(
        "Contact enquiry save error:",
        error
      );

      setFormMessage(
        "Your request could not be saved. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // =====================================
  // REUSABLE FORM INPUT HANDLER
  // =====================================

  const updateEnquiry = (field, value) => {
    setEnquiry((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // =====================================
  // RENDER
  // =====================================

  return (
    <main className="srcs-page">

      {/* HERO SECTION */}

      <section className="srcs-hero">
        <div className="srcs-hero-container">

          <div className="srcs-hero-content">

            <span className="srcs-eyebrow">
              <GraduationCap size={18} />
              WELCOME TO SRCS INFOTECH
            </span>

            <h1>
              Learn New Skills.
              <span> Create New Possibilities.</span>
            </h1>

            <p>
              Build your professional skills with practical training,
              industry-relevant knowledge and expert guidance at
              SRCS Infotech.
            </p>

            <div className="srcs-hero-buttons">

              <a
                href="#srcs-courses"
                className="srcs-primary-btn"
              >
                Explore Courses
                <ArrowRight size={18} />
              </a>

              <Link
                to="/contact"
                className="srcs-secondary-btn"
              >
                Enquire Now
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="srcs-hero-trust">

              <div>
                <CheckCircle2 size={17} />
                Practical Learning
              </div>

              <div>
                <CheckCircle2 size={17} />
                Expert Guidance
              </div>

              <div>
                <CheckCircle2 size={17} />
                Skill Development
              </div>

            </div>

          </div>

          <div className="srcs-hero-visual">

            <div className="srcs-dashboard">

              <div className="srcs-dashboard-top">
                <div>
                  <span className="srcs-dashboard-label">
                    LEARNING AT SRCS
                  </span>

                  <h3>Explore Your Potential</h3>
                </div>

                <div className="srcs-dashboard-main-icon">
                  <GraduationCap size={25} />
                </div>
              </div>

              <div className="srcs-dashboard-banner">

                <div className="srcs-banner-icon">
                  <Laptop size={27} />
                </div>

                <div>
                  <strong>Learn. Practice. Grow.</strong>
                  <p>Build skills for tomorrow</p>
                </div>

              </div>

              <div className="srcs-dashboard-heading">
                <span>POPULAR PROGRAMS</span>
                <span>Explore</span>
              </div>

              <div className="srcs-dashboard-course">

                <div className="srcs-mini-icon tally">
                  <Calculator size={21} />
                </div>

                <div className="srcs-mini-content">
                  <strong>Tally Prime</strong>
                  <span>Accounting & GST</span>
                </div>

                <ArrowRight size={17} />

              </div>

              <div className="srcs-dashboard-course">

                <div className="srcs-mini-icon analytics">
                  <BarChart3 size={21} />
                </div>

                <div className="srcs-mini-content">
                  <strong>Data Analytics</strong>
                  <span>Data & Visualization</span>
                </div>

                <ArrowRight size={17} />

              </div>

              <div className="srcs-dashboard-bottom">

                <div>
                  <Target size={19} />
                  <span>Focus on practical skills</span>
                </div>

                <CheckCircle2 size={19} />

              </div>

            </div>

            <div className="srcs-visual-decoration srcs-decoration-one"></div>
            <div className="srcs-visual-decoration srcs-decoration-two"></div>

          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}

      <section className="srcs-intro">

        <div className="srcs-section-heading">

          <span className="srcs-section-label">
            ABOUT OUR INSTITUTE
          </span>

          <h2>
            Welcome to <span>SRCS Infotech</span>
          </h2>

          <p>
            SRCS Infotech focuses on practical education and
            professional skill development. Our programs help
            students improve their knowledge and prepare for
            future career opportunities.
          </p>

        </div>

        <div className="srcs-feature-grid">

          {facilities.map((item, index) => {
            const Icon = item.icon || BookOpen;

            return (
              <div
                className="srcs-feature"
                key={index}
              >
                <div className="srcs-feature-icon">
                  <Icon size={22} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            );
          })}

        </div>

      </section>

      {/* COURSES TABLE */}

      <section
        className="srcs-courses-section"
        id="srcs-courses"
      >

        <div className="srcs-section-heading">

          <span className="srcs-section-label">
            OUR LEARNING PROGRAMS
          </span>

          <h2>
            Explore Our <span>Courses</span>
          </h2>

          <p>
            Choose a course to begin developing your skills.
          </p>

        </div>

        <div className="srcs-course-table-wrap">

          <table className="srcs-course-table">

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
                  <td colSpan="5">
                    Loading courses...
                  </td>
                </tr>
              )}

              {!coursesLoading && coursesError && (
                <tr>
                  <td colSpan="5">
                    {coursesError}
                  </td>
                </tr>
              )}

              {!coursesLoading &&
                courses.length === 0 && (
                  <tr>
                    <td colSpan="5">
                      No courses available.
                    </td>
                  </tr>
                )}

              {!coursesLoading &&
                courses.map((course, index) => {
                  const CourseIcon =
                    course.icon || BookOpen;

                  return (
                    <tr key={course.id}>

                      <td data-label="Sr. No.">
                        {index + 1}
                      </td>

                      <td data-label="Course">

                        <div className="srcs-table-course">

                          <span className="srcs-table-course-icon">
                            <CourseIcon size={21} />
                          </span>

                          <div>
                            <strong>{course.title}</strong>
                            <small>{course.subtitle}</small>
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
                          className="srcs-table-details-btn"
                          onClick={() =>
                            openCoursePopup(course)
                          }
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

      </section>

      {/* CALL TO ACTION */}

      <section className="srcs-cta-section">

        <div className="srcs-cta-icon">
          <GraduationCap size={30} />
        </div>

        <div className="srcs-cta-content">

          <h2>
            Ready to Build Your <span>Future?</span>
          </h2>

          <p>
            Contact us to know more about our courses and programs.
          </p>

        </div>

        <Link
          to="/contact"
          className="srcs-cta-btn"
        >
          Contact Us
          <ArrowRight size={17} />
        </Link>

      </section>

      {/* COURSE POPUPS */}

      {selectedCourse && (

        <div
          className="srcs-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCoursePopup();
            }
          }}
        >

          <div
            className="srcs-enquiry-modal srcs-course-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="srcs-modal-title"
          >

            <button
              type="button"
              className="srcs-modal-close"
              onClick={closeCoursePopup}
              aria-label="Close popup"
            >
              <X size={21} />
            </button>

            {/* COURSE DETAILS POPUP */}

            {popupType === "details" && (

              <>

                <div className="srcs-modal-heading">

                  <div className="srcs-modal-icon">
                    <SelectedCourseIcon size={27} />
                  </div>

                  <span>COURSE DETAILS</span>

                  <h2 id="srcs-modal-title">
                    {selectedCourse.title}
                  </h2>

                  <p>{selectedCourse.description}</p>

                </div>

                <div className="srcs-modal-course-summary">

                  <div>
                    <Clock3 size={18} />
                    <span>Course Duration</span>
                    <strong>{selectedCourse.duration}</strong>
                  </div>

                  <div>
                    <GraduationCap size={18} />
                    <span>Course Fees</span>
                    <strong>{selectedCourse.fees}</strong>
                  </div>

                </div>

                <div className="srcs-modal-course-info">

                  <h4>
                    <CheckCircle2 size={19} />
                    Skills You Will Learn
                  </h4>

                  <ul>
                    {(selectedCourse.topics || []).map(
                      (topic, index) => (
                        <li key={index}>
                          <CheckCircle2 size={16} />
                          <span>{topic}</span>
                        </li>
                      )
                    )}
                  </ul>

                </div>

                <p className="srcs-course-details-note">
                  For admission details, course fees and further information,
                  please contact the institute.
                </p>

                {requiresPdfEnquiry(selectedCourse) ? (

                  <button
                    type="button"
                    className="srcs-modal-submit srcs-pdf-download-btn"
                    onClick={() =>
                      openEnquiryPopup("pdf")
                    }
                  >
                    Get Course PDF
                    <Download size={18} />
                  </button>

                ) : (

                  <button
                    type="button"
                    className="srcs-modal-submit srcs-details-contact-btn"
                    onClick={() =>
                      openEnquiryPopup("contact")
                    }
                  >
                    Contact the Centre
                    <ArrowRight size={18} />
                  </button>

                )}

              </>
            )}

            {/* PDF ENQUIRY POPUP */}

            {popupType === "pdf" && (

              <>

                <div className="srcs-modal-heading">

                  <div className="srcs-modal-icon">
                    <Download size={27} />
                  </div>

                  <span>COURSE PDF ENQUIRY</span>

                  <h2 id="srcs-modal-title">
                    Get Your Course PDF
                  </h2>

                  <p>
                    Fill in your details to submit your enquiry
                    and download the course PDF.
                  </p>

                </div>

                <button
                  type="button"
                  className="srcs-back-btn"
                  onClick={() => {
                    setPopupType("details");
                    setFormMessage("");
                  }}
                >
                  ← Back to Course Details
                </button>

                <div className="srcs-selected-course">
                  <span>SELECTED COURSE</span>
                  <strong>{selectedCourse.title}</strong>
                  <small>{selectedCourse.duration}</small>
                </div>

                <form
                  className="srcs-pdf-enquiry-form"
                  onSubmit={handlePdfSubmit}
                >

                  <h4>Fill Your Enquiry Details</h4>

                  <div className="srcs-form-field">

                    <label htmlFor="srcs-pdf-name">
                      Full Name
                    </label>

                    <div className="srcs-form-input-wrap">
                      <User size={18} />

                      <input
                        id="srcs-pdf-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={enquiry.name}
                        onChange={(event) =>
                          updateEnquiry(
                            "name",
                            event.target.value
                          )
                        }
                        required
                      />
                    </div>

                  </div>

                  <div className="srcs-form-field">

                    <label htmlFor="srcs-pdf-mobile">
                      Mobile Number
                    </label>

                    <div className="srcs-form-input-wrap">
                      <Phone size={18} />

                      <input
                        id="srcs-pdf-mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter 10 digit mobile number"
                        value={enquiry.mobile}
                        onChange={(event) =>
                          updateEnquiry(
                            "mobile",
                            event.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10)
                          )
                        }
                        required
                      />
                    </div>

                  </div>

                  <div className="srcs-form-field">

                    <label htmlFor="srcs-pdf-email">
                      Email Address
                    </label>

                    <div className="srcs-form-input-wrap">
                      <Mail size={18} />

                      <input
                        id="srcs-pdf-email"
                        type="email"
                        placeholder="Enter your email address"
                        value={enquiry.email}
                        onChange={(event) =>
                          updateEnquiry(
                            "email",
                            event.target.value
                          )
                        }
                        required
                      />
                    </div>

                  </div>

                  {formMessage && (
                    <p
                      className="srcs-form-message"
                      role="status"
                    >
                      {formMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="srcs-modal-submit srcs-pdf-download-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Please Wait..."
                      : "Submit & Download PDF"}

                    <Download size={18} />
                  </button>

                </form>

              </>
            )}

            {/* CONTACT CENTRE POPUP */}

            {popupType === "contact" && (

              <>

                <div className="srcs-modal-heading">

                  <div className="srcs-modal-icon">
                    <Mail size={27} />
                  </div>

                  <span>CONTACT SRCS CENTRE</span>

                  <h2 id="srcs-modal-title">
                    Request Course Information
                  </h2>

                  <p>
                    Share your details and our centre will contact
                    you about this course.
                  </p>

                </div>

                <button
                  type="button"
                  className="srcs-back-btn"
                  onClick={() => {
                    setPopupType("details");
                    setFormMessage("");
                  }}
                >
                  ← Back to Course Details
                </button>

                <div className="srcs-selected-course">
                  <span>SELECTED COURSE</span>
                  <strong>{selectedCourse.title}</strong>
                  <small>{selectedCourse.duration}</small>
                </div>

                <form
                  className="srcs-pdf-enquiry-form"
                  onSubmit={handleContactSubmit}
                >

                  <h4>Contact Details</h4>

                  <div className="srcs-form-field">

                    <label htmlFor="srcs-contact-name">
                      Full Name
                    </label>

                    <div className="srcs-form-input-wrap">
                      <User size={18} />

                      <input
                        id="srcs-contact-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={enquiry.name}
                        onChange={(event) =>
                          updateEnquiry(
                            "name",
                            event.target.value
                          )
                        }
                        required
                      />
                    </div>

                  </div>

                  <div className="srcs-form-field">

                    <label htmlFor="srcs-contact-email">
                      Email Address
                    </label>

                    <div className="srcs-form-input-wrap">
                      <Mail size={18} />

                      <input
                        id="srcs-contact-email"
                        type="email"
                        placeholder="Enter your email address"
                        value={enquiry.email}
                        onChange={(event) =>
                          updateEnquiry(
                            "email",
                            event.target.value
                          )
                        }
                        required
                      />
                    </div>

                  </div>

                  <div className="srcs-form-field">

                    <label htmlFor="srcs-contact-mobile">
                      Phone Number
                    </label>

                    <div className="srcs-form-input-wrap">
                      <Phone size={18} />

                      <input
                        id="srcs-contact-mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter 10 digit mobile number"
                        value={enquiry.mobile}
                        onChange={(event) =>
                          updateEnquiry(
                            "mobile",
                            event.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10)
                          )
                        }
                        required
                      />
                    </div>

                  </div>

                  <div className="srcs-form-field">

                    <label htmlFor="srcs-contact-course">
                      Selected Course
                    </label>

                    <input
                      id="srcs-contact-course"
                      type="text"
                      value={selectedCourse.title}
                      readOnly
                    />

                  </div>

                  {formMessage && (
                    <p
                      className="srcs-form-message"
                      role="status"
                    >
                      {formMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="srcs-modal-submit srcs-details-contact-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Submitting..."
                      : "Submit Request"}

                    <ArrowRight size={18} />
                  </button>

                </form>

              </>
            )}

          </div>

        </div>
      )}

    </main>
  );
}

export default SRCS;
