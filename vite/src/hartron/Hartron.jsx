
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Monitor,
  Calculator,
  GraduationCap,
  Laptop,
  Users,
  BookOpen,
  ShieldCheck,
  Clock,
  CheckCircle2,
  X,
  Download,
  IndianRupee,
  Mail,
  Phone,
  User,
} from "lucide-react";

// =====================================
// API CONFIGURATION
// =====================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// =====================================
// ORIGINAL HARTRON COURSES
// DO NOT CHANGE ORIGINAL DETAILS
// =====================================

const defaultCourses = [
  {
    id: "advanced-computer-application",
    title: "Advanced Course in Computer Application",
    duration: "1 Year",
    level: "5",
    fee: 20000,
    pdf: "/pdf/advanced-computer-application.pdf",
    description:
      "Develop advanced computer application skills for academic and professional work.",
    introduction:
      "This course helps students develop advanced computer application knowledge, office productivity skills and programming fundamentals for professional and academic work.",
    topics: [
      "Advanced MS Word, Excel & PowerPoint",
      "Database Management",
      "Programming Fundamentals",
      "Web Technology Basics",
      "Practical Computer Projects",
    ],
    icon: GraduationCap,
  },
  {
    id: "computer-application",
    title: "Course in Computer Application",
    duration: "1 Year",
    level: "4",
    fee: 20000,
    pdf: "/pdf/computer-application.pdf",
    description:
      "Build essential computer application skills for everyday and office-related tasks.",
    introduction:
      "Learn computer fundamentals, operating systems and office applications. Develop the skills required to work confidently with computers.",
    topics: [
      "Computer Fundamentals",
      "Windows & File Management",
      "MS Word",
      "MS Excel & PowerPoint",
      "Internet & Email",
    ],
    icon: Monitor,
  },
  {
    id: "fundamentals-of-computer",
    title: "Fundamentals of Computer",
    duration: "3 Months",
    level: "3",
    fee: null,
    pdf: "/pdf/fundamentals-of-computer.pdf",
    description:
      "Build a foundation in computer knowledge and essential digital skills.",
    introduction:
      "Learn basic computer operations, essential applications and internet usage through practical learning.",
    topics: [
      "Introduction to Computers",
      "Computer Hardware & Software Basics",
      "Windows & File Management",
      "MS Office Fundamentals",
      "Internet & Email",
    ],
    icon: Laptop,
  },
  {
    id: "computer-basics-accounting",
    title: "Certificate Course in Computer Basics and Accounting",
    duration: "6 Months",
    level: "3",
    fee: 10000,
    pdf: "/pdf/computer-basics-accounting.pdf",
    description:
      "Learn basic computer operations along with essential accounting and business skills.",
    introduction:
      "This certificate course combines computer fundamentals with basic accounting concepts and practical business record management.",
    topics: [
      "Computer Fundamentals",
      "MS Word & Excel",
      "Accounting Principles",
      "Tally Fundamentals",
      "Basic Billing & Financial Records",
    ],
    icon: Calculator,
  },
];

// =====================================
// FACILITIES
// =====================================

const facilities = [
  {
    icon: Laptop,
    title: "Practical Computer Lab",
    description:
      "Learn through hands-on computer practice and practical assignments.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description:
      "Get guidance and support throughout your learning journey.",
  },
  {
    icon: BookOpen,
    title: "Skill-Based Learning",
    description:
      "Focus on useful computer and office skills for real-world tasks.",
  },
  {
    icon: ShieldCheck,
    title: "Learning Support",
    description:
      "Build confidence with structured lessons and regular practice.",
  },
];

// =====================================
// COURSE ICON HELPER
// =====================================

const getCourseIcon = (name = "") => {
  const value = name.toLowerCase();

  if (value.includes("account") || value.includes("tally")) {
    return Calculator;
  }

  if (value.includes("advanced")) {
    return GraduationCap;
  }

  if (value.includes("computer")) {
    return Monitor;
  }

  return Laptop;
};

// =====================================
// COURSE FEES HELPER
// =====================================

const getCourseFee = (duration = "") => {
  const value = duration.trim().toLowerCase();

  if (value === "1 year" || value === "1 years") {
    return 20000;
  }

  if (value === "6 months") {
    return 10000;
  }

  if (value === "4 months") {
    return 6000;
  }

  return null;
};

const formatCourseFee = (fee) => {
  if (fee === null || fee === undefined || fee === "") {
    return "Contact";
  }

  return `₹${Number(fee).toLocaleString("en-IN")}`;
};

// =====================================
// MAIN COMPONENT
// =====================================

export default function Hartron() {
  const [courses, setCourses] = useState(defaultCourses);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [popupType, setPopupType] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
  });

  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const SelectedCourseIcon = selectedCourse?.icon;

  // =====================================
  // FETCH COURSES FROM MONGODB
  // KEEP ORIGINAL COURSES UNCHANGED
  // =====================================

  useEffect(() => {
    let isMounted = true;

    const fetchCourses = async () => {
      try {
        setCoursesLoading(true);
        setCoursesError("");

        const response = await fetch(`${API_URL}/api/courses`);

        if (!response.ok) {
          throw new Error("Unable to fetch courses");
        }

        const data = await response.json();

        const databaseCourses = Array.isArray(data)
          ? data
          : Array.isArray(data.courses)
            ? data.courses
            : [];

        // Only active Hartron courses
        const hartronCourses = databaseCourses.filter(
          (course) =>
            course.active !== false &&
            course.category === "Hartron Skill Centre"
        );

        // Find only new courses.
        // Existing original courses will not be overwritten.
        const additionalCourses = hartronCourses
          .filter((course) => {
            const name = (course.name || "")
              .trim()
              .toLowerCase();

            return !defaultCourses.some(
              (oldCourse) =>
                oldCourse.title.trim().toLowerCase() === name
            );
          })
          .map((course) => {
            const name = course.name || "Hartron Course";

            return {
              id: course._id || `hartron-${name}`,
              title: name,
              duration: course.duration || "Not specified",

              level: course.level || "—",

              // New courses use database fees.
              fee: course.fees ?? null,

              // New courses use database PDF.
              pdf: course.pdfData || "",
              pdfName: course.pdfName || "",

              description: course.description || "",

              introduction:
                course.description ||
                "Course details will be updated soon.",

              topics: Array.isArray(course.skills)
                ? course.skills
                : [],

              icon: getCourseIcon(name),
            };
          });

        if (isMounted) {
          setCourses([
            ...defaultCourses,
            ...additionalCourses,
          ]);
        }
      } catch (error) {
        console.error("Hartron Courses Error:", error);

        if (isMounted) {
          setCoursesError(
            "Unable to load new courses. Showing saved courses."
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
  // CHECK COURSE TYPE
  // =====================================

  const requiresPdfEnquiry = (course) => {
    return [
      "1 Year",
      "4 Months",
      "6 Months",
      "1 year",
      "4 months",
      "6 months",
    ].includes(course.duration);
  };

  // =====================================
  // OPEN COURSE DETAILS
  // =====================================

  const openCoursePopup = (course) => {
    setSelectedCourse(course);
    setPopupType("details");

    setFormData({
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

    setFormData({
      name: "",
      mobile: "",
      email: "",
    });

    setFormMessage("");
    setIsSubmitting(false);
  };

  // =====================================
  // CLOSE POPUP
  // =====================================

  const closePopup = () => {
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
        setSelectedCourse(null);
        setPopupType("");
        setFormMessage("");
        setIsSubmitting(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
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
    const name = formData.name.trim();
    const mobile = formData.mobile.trim();
    const email = formData.email.trim();

    if (!name || !mobile || !email) {
      setFormMessage("Please fill in all the fields.");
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
  // SUBMIT ENQUIRY TO BACKEND
  // =====================================

  const sendEnquiry = async (type) => {
    const response = await fetch(
      `${API_URL}/api/enquiries`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          mobile: formData.mobile.trim(),
          email: formData.email.trim(),

          course: selectedCourse.title,
          courseId: selectedCourse.id,
          duration: selectedCourse.duration,

          // Institute identification
          institute: "Hartron Skill Centre",

          // contact or pdf
          enquiryType: type,
        }),
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        result.message || "Unable to submit enquiry."
      );
    }

    return result;
  };

  // =====================================
  // SHORT COURSE CONTACT FORM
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
      console.error("Hartron contact enquiry error:", error);

      setFormMessage(
        error.message ||
          "Enquiry could not be submitted. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // =====================================
  // PDF ENQUIRY FORM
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
          "Your enquiry was submitted, but this course PDF is not available yet. Please contact the centre."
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
        "Your enquiry has been submitted and PDF download has been requested."
      );
    } catch (error) {
      console.error("Hartron PDF enquiry error:", error);

      setFormMessage(
        error.message ||
          "Enquiry could not be submitted. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // =====================================
  // RENDER
  // =====================================

  return (
    <main className="hartron-page">

      {/* HERO */}

      <section className="hartron-intro">
        <div className="hartron-intro-content">

          <span className="hartron-eyebrow">
            <GraduationCap size={17} />
            HARTRON SKILL CENTRE
          </span>

          <h1>
            Build Your Digital Skills.
            <span> Shape Your Future.</span>
          </h1>

          <p>
            Welcome to Hartron Skill Centre, Rewari. Learn essential
            computer skills through practical training, expert guidance
            and a learning environment designed to help you grow.
          </p>

          <div className="hartron-intro-actions">

            <a
              href="#hartron-courses"
              className="hartron-primary-btn"
            >
              Explore Courses
              <ArrowRight size={18} />
            </a>

            <Link
              to="/contact"
              className="hartron-secondary-btn"
            >
              Enquire Now
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="hartron-intro-points">

            <span>
              <CheckCircle2 size={17} />
              Practical Learning
            </span>

            <span>
              <CheckCircle2 size={17} />
              Expert Guidance
            </span>

            <span>
              <CheckCircle2 size={17} />
              Skill Development
            </span>

          </div>

        </div>

        <div className="hartron-hero-visual">
          <div className="hartron-image-wrapper">
            <img
              src="/hartron-logo.jpeg"
              alt="Hartron Skill Centre"
              className="hartron-hero-image"
            />
          </div>
        </div>
      </section>

      {/* FACILITIES */}

      <section className="hartron-facilities">

        <div className="hartron-section-heading">
          <span>WHY LEARN WITH US</span>

          <h2>A Better Learning Experience</h2>

          <p>
            Learn with practical training, supportive guidance and
            skill-focused education.
          </p>
        </div>

        <div className="hartron-facilities-grid">

          {facilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="hartron-facility-card"
                key={index}
              >

                <div className="hartron-facility-icon">
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>
            );
          })}

        </div>
      </section>

      {/* COURSE TABLE */}

      <section
        className="hartron-courses-section"
        id="hartron-courses"
      >

        <div className="hartron-section-heading">
          <span>NSQF ALIGNED COURSES</span>

          <h2>Explore Hartron Courses</h2>

          <p>
            Find course duration, fees and detailed information
            in one place.
          </p>
        </div>

        <div className="hartron-table-wrapper">

          <table className="hartron-course-table">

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

              {coursesError && (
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

              {courses.map((course, index) => {
                const Icon = course.icon || Laptop;

                return (
                  <tr key={course.id}>

                    <td className="hartron-sr">
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    <td>
                      <div className="hartron-table-course">

                        <div className="hartron-table-icon">
                          <Icon size={21} />
                        </div>

                        <div>
                          <strong>
                            {course.title}
                          </strong>

                          <span>
                            {course.level &&
                            course.level !== "—"
                              ? `NSQF Level ${course.level}`
                              : "Hartron Skill Centre"}
                          </span>
                        </div>

                      </div>
                    </td>

                    <td>
                      <span className="hartron-duration">
                        <Clock size={15} />
                        {course.duration}
                      </span>
                    </td>

                    <td>
                      <strong className="hartron-fee">
                        {formatCourseFee(course.fee)}
                      </strong>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="hartron-view-btn"
                        onClick={() =>
                          openCoursePopup(course)
                        }
                      >
                        View More
                        <ArrowRight size={15} />
                      </button>
                    </td>

                  </tr>
                );
              })}

            </tbody>
          </table>
        </div>

        <p className="hartron-fee-note">
          * Course fees are subject to institute confirmation.
        </p>

      </section>

      {/* ALL COURSE POPUPS */}

      {selectedCourse && (

        <div
          className="hartron-modal-overlay"
          onClick={closePopup}
        >

          <div
            className="hartron-course-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
            role="dialog"
            aria-modal="true"
            aria-labelledby="hartron-popup-title"
          >

            <button
              type="button"
              className="hartron-modal-close"
              onClick={closePopup}
              aria-label="Close popup"
            >
              <X size={22} />
            </button>

            {/* COURSE DETAILS POPUP */}

            {popupType === "details" && (

              <>

                <div className="hartron-modal-header">

                  <div className="hartron-modal-icon">
                    {SelectedCourseIcon && (
                      <SelectedCourseIcon size={28} />
                    )}
                  </div>

                  <span>
                    HARTRON COURSE DETAILS
                  </span>

                </div>

                <h2 id="hartron-popup-title">
                  {selectedCourse.title}
                </h2>

                <div className="hartron-popup-meta">

                  <span>
                    <Clock size={16} />
                    {selectedCourse.duration}
                  </span>

                  <span>
                    {selectedCourse.fee !== null &&
                    selectedCourse.fee !== undefined ? (
                      <>
                        <IndianRupee size={16} />
                        {Number(
                          selectedCourse.fee
                        ).toLocaleString("en-IN")}
                      </>
                    ) : (
                      "Fees: Contact"
                    )}
                  </span>

                </div>

                <h3 className="hartron-popup-subheading">
                  Course Introduction
                </h3>

                <p className="hartron-popup-description">
                  {selectedCourse.introduction}
                </p>

                {selectedCourse.topics?.length > 0 && (
                  <>
                    <h3 className="hartron-popup-subheading">
                      Skills You'll Learn
                    </h3>

                    <div className="hartron-popup-skills">

                      {selectedCourse.topics.map(
                        (topic, index) => (
                          <div key={index}>
                            <CheckCircle2 size={17} />
                            {topic}
                          </div>
                        )
                      )}

                    </div>
                  </>
                )}

                {requiresPdfEnquiry(selectedCourse) ? (

                  <button
                    type="button"
                    className="hartron-popup-contact"
                    onClick={() =>
                      openEnquiryPopup("pdf-enquiry")
                    }
                  >
                    Get Course PDF
                    <Download size={17} />
                  </button>

                ) : (

                  <button
                    type="button"
                    className="hartron-popup-contact"
                    onClick={() =>
                      openEnquiryPopup("contact-enquiry")
                    }
                  >
                    Contact the Centre
                    <ArrowRight size={17} />
                  </button>

                )}

              </>
            )}

            {/* LONG COURSE PDF ENQUIRY */}

            {popupType === "pdf-enquiry" && (

              <>

                <div className="hartron-modal-header">

                  <div className="hartron-modal-icon">
                    {SelectedCourseIcon && (
                      <SelectedCourseIcon size={28} />
                    )}
                  </div>

                  <span>
                    HARTRON COURSE ENQUIRY
                  </span>

                </div>

                <button
                  type="button"
                  className="hartron-back-btn"
                  onClick={() => {
                    setPopupType("details");
                    setFormMessage("");
                  }}
                >
                  ← Back to Course Details
                </button>

                <h2 id="hartron-popup-title">
                  Get Your Course PDF
                </h2>

                <p className="hartron-enquiry-subtitle">
                  Fill in your details to receive the selected course brochure.
                </p>

                <div className="hartron-selected-course">
                  <span>SELECTED COURSE</span>
                  <strong>
                    {selectedCourse.title}
                  </strong>
                  <span>
                    {selectedCourse.duration}
                  </span>
                </div>

                <form
                  className="hartron-enquiry-form"
                  onSubmit={handlePdfSubmit}
                >

                  <div className="hartron-form-group">
                    <label htmlFor="hartron-pdf-name">
                      Full Name
                    </label>

                    <input
                      id="hartron-pdf-name"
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

                  <div className="hartron-form-group">
                    <label htmlFor="hartron-pdf-mobile">
                      Mobile Number
                    </label>

                    <input
                      id="hartron-pdf-mobile"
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

                  <div className="hartron-form-group">
                    <label htmlFor="hartron-pdf-email">
                      Email Address
                    </label>

                    <input
                      id="hartron-pdf-email"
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

                  {formMessage && (
                    <p
                      className="hartron-form-message"
                      role="status"
                    >
                      {formMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="hartron-modal-enquire-btn"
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

            {/* SHORT COURSE CONTACT ENQUIRY */}

            {popupType === "contact-enquiry" && (

              <>

                <div className="hartron-modal-header">

                  <div className="hartron-modal-icon">
                    <Mail size={28} />
                  </div>

                  <span>
                    CONTACT HARTRON CENTRE
                  </span>

                </div>

                <button
                  type="button"
                  className="hartron-back-btn"
                  onClick={() => {
                    setPopupType("details");
                    setFormMessage("");
                  }}
                >
                  ← Back to Course Details
                </button>

                <h2 id="hartron-popup-title">
                  Request Course Information
                </h2>

                <p className="hartron-enquiry-subtitle">
                  Share your details and our centre will contact you
                  about this course.
                </p>

                <div className="hartron-selected-course">
                  <span>SELECTED COURSE</span>
                  <strong>
                    {selectedCourse.title}
                  </strong>
                  <span>
                    {selectedCourse.duration}
                  </span>
                </div>

                <form
                  className="hartron-enquiry-form"
                  onSubmit={handleContactSubmit}
                >

                  <div className="hartron-form-group">
                    <label htmlFor="hartron-contact-name">
                      Full Name
                    </label>

                    <div className="hartron-contact-input">
                      <User size={17} />

                      <input
                        id="hartron-contact-name"
                        type="text"
                        placeholder="Enter your name"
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

                  <div className="hartron-form-group">
                    <label htmlFor="hartron-contact-email">
                      Email Address
                    </label>

                    <div className="hartron-contact-input">
                      <Mail size={17} />

                      <input
                        id="hartron-contact-email"
                        type="email"
                        placeholder="Enter your email"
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

                  <div className="hartron-form-group">
                    <label htmlFor="hartron-contact-mobile">
                      Phone Number
                    </label>

                    <div className="hartron-contact-input">
                      <Phone size={17} />

                      <input
                        id="hartron-contact-mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter 10-digit phone number"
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

                  <div className="hartron-form-group">
                    <label>
                      Selected Course
                    </label>

                    <input
                      type="text"
                      value={selectedCourse.title}
                      readOnly
                    />
                  </div>

                  {formMessage && (
                    <p
                      className="hartron-form-message"
                      role="status"
                    >
                      {formMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="hartron-modal-enquire-btn"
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

      {/* BOTTOM CONTACT */}

      <section className="hartron-enquiry-section">

        <div className="hartron-enquiry-redirect">

          <span className="hartron-eyebrow">
            START YOUR LEARNING JOURNEY
          </span>

          <h2>
            Interested in a Hartron Course?
            <br />
            <span>Let's Connect.</span>
          </h2>

          <p>
            Have questions about course details, duration or admission?
            Visit our Contact page and send us your enquiry.
          </p>

          <Link
            to="/contact"
            className="hartron-contact-btn"
          >
            Go to Contact Page
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}
