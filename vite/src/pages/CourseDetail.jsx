
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Monitor,
  FileSpreadsheet,
  Calculator,
  ChartNoAxesCombined,
  Code2,
  Globe,
  Megaphone,
  X,
  User,
  Mail,
  Phone,
  Download,
  FileText,
  Palette,
  ShieldCheck,
} from "lucide-react";

// ==========================================
// ALL COURSE DATA
// ==========================================

const courseData = {

  // --------------------------------------
  // HARTRON SKILL CENTRE
  // --------------------------------------

  "/courses/basic-computers": {
    title: "Basic Computer Course",
    subtitle: "Build strong computer fundamentals.",
    description:
      "Start your digital learning journey by understanding computers, operating systems, file management and essential internet skills.",
    category: "HARTRON SKILL CENTRE",
    icon: Monitor,
    level: "Beginner",
    pdf: "/pdfs/basic-computers.pdf",

    topics: [
      "Introduction to Computers",
      "Computer Hardware and Software",
      "Windows and Operating System",
      "File and Folder Management",
      "Internet and Email Basics",
      "Digital Safety and Online Practices",
    ],

    outcomes: [
      "Understand basic computer operations",
      "Manage files and folders confidently",
      "Use the internet and email",
      "Develop essential digital skills",
    ],
  },

  "/courses/ms-word": {
    title: "MS Word",
    subtitle: "Create professional documents with confidence.",
    description:
      "Learn document creation, text formatting, tables, page layouts and essential Microsoft Word features.",
    category: "HARTRON SKILL CENTRE",
    icon: FileSpreadsheet,
    level: "Beginner",
    pdf: "/pdfs/ms-word.pdf",

    topics: [
      "Introduction to MS Word",
      "Document Creation",
      "Text and Paragraph Formatting",
      "Tables and Page Layout",
      "Headers and Footers",
      "Practical Document Projects",
    ],

    outcomes: [
      "Create professional documents",
      "Format text and paragraphs",
      "Use tables and page layouts",
      "Prepare organised documents",
    ],
  },

  "/courses/ms-excel": {
    title: "MS Excel",
    subtitle: "Learn spreadsheets and data management.",
    description:
      "Develop practical spreadsheet skills using formulas, functions, tables, charts and data management tools.",
    category: "HARTRON SKILL CENTRE",
    icon: FileSpreadsheet,
    level: "Beginner",
    pdf: "/pdfs/ms-excel.pdf",

    topics: [
      "Introduction to MS Excel",
      "Worksheets and Workbooks",
      "Formulas and Functions",
      "Data Formatting",
      "Charts and Tables",
      "Practical Excel Projects",
    ],

    outcomes: [
      "Create and manage spreadsheets",
      "Use formulas and functions",
      "Organise data effectively",
      "Create basic charts and reports",
    ],
  },

  "/courses/ms-office-excel": {
    title: "MS Office & Excel",
    subtitle: "Learn documents, spreadsheets and presentations.",
    description:
      "Develop practical office productivity skills using Microsoft Word, Excel and PowerPoint for academic and professional work.",
    category: "HARTRON SKILL CENTRE",
    icon: FileSpreadsheet,
    level: "Beginner to Intermediate",
    pdf: "/pdfs/ms-office-excel.pdf",

    topics: [
      "MS Word: Documents and Formatting",
      "MS Excel: Worksheets and Formulas",
      "Excel: Functions and Data Management",
      "Charts and Tables",
      "MS PowerPoint: Presentations",
      "Practical Office Assignments",
    ],

    outcomes: [
      "Create professional documents",
      "Work with spreadsheets and formulas",
      "Organise and analyse basic data",
      "Prepare effective presentations",
    ],
  },

  "/courses/tally-accounting": {
    title: "Tally & Accounting",
    subtitle: "Understand accounting and business records.",
    description:
      "Learn accounting fundamentals and understand how business transactions, ledgers and financial records are managed.",
    category: "HARTRON SKILL CENTRE",
    icon: Calculator,
    level: "Beginner to Intermediate",
    pdf: "/pdfs/tally-accounting.pdf",

    topics: [
      "Introduction to Accounting",
      "Accounting Principles",
      "Company Creation",
      "Ledger and Group Management",
      "Voucher Entries",
      "Financial Reports",
    ],

    outcomes: [
      "Understand accounting fundamentals",
      "Record basic business transactions",
      "Work with ledgers and vouchers",
      "Understand financial reports",
    ],
  },

  // --------------------------------------
  // TECHNOGLOBE
  // --------------------------------------

  "/courses/web-development": {
    title: "Web Development",
    subtitle: "Learn to create modern websites.",
    description:
      "Explore the building blocks of websites and learn how structure, styling and interactivity work together.",
    category: "TECHNOGLOBE",
    icon: Globe,
    level: "Beginner",
    pdf: "/pdfs/web-development.pdf",

    topics: [
      "Introduction to Web Development",
      "HTML: Website Structure",
      "CSS: Styling and Layouts",
      "JavaScript Fundamentals",
      "Responsive Web Design",
      "Practical Website Projects",
    ],

    outcomes: [
      "Understand how websites work",
      "Build web pages using HTML",
      "Style layouts using CSS",
      "Add basic interactions with JavaScript",
    ],
  },

  "/courses/web-designing": {
    title: "Web Designing",
    subtitle: "Design attractive and user-friendly websites.",
    description:
      "Explore website layouts, visual design, HTML, CSS and responsive design fundamentals.",
    category: "TECHNOGLOBE",
    icon: Monitor,
    level: "Beginner",
    pdf: "/pdfs/web-designing.pdf",

    topics: [
      "Introduction to Web Designing",
      "Website Design Principles",
      "HTML Fundamentals",
      "CSS Styling",
      "Website Layouts",
      "Responsive Web Design",
    ],

    outcomes: [
      "Understand website design principles",
      "Create structured web pages",
      "Design attractive layouts",
      "Build responsive website interfaces",
    ],
  },

  "/courses/data-analytics": {
    title: "Data Analytics",
    subtitle: "Turn information into useful insights.",
    description:
      "Explore data handling, spreadsheet analysis, data visualisation and the basics of making informed decisions using data.",
    category: "TECHNOGLOBE",
    icon: ChartNoAxesCombined,
    level: "Beginner",
    pdf: "/pdfs/data-analytics.pdf",

    topics: [
      "Introduction to Data Analytics",
      "Data Collection and Organisation",
      "Spreadsheet-Based Data Cleaning",
      "Excel Formulas and Functions",
      "Charts and Data Visualisation",
      "Basic Data Interpretation",
    ],

    outcomes: [
      "Organise and understand datasets",
      "Perform basic data analysis",
      "Create charts and visual reports",
      "Interpret information effectively",
    ],
  },

  "/courses/data-science": {
    title: "Data Science",
    subtitle: "Explore data and intelligent technologies.",
    description:
      "Understand data science fundamentals, data preparation, statistics and introductory Python concepts.",
    category: "TECHNOGLOBE",
    icon: ChartNoAxesCombined,
    level: "Beginner",
    pdf: "/pdfs/data-science.pdf",

    topics: [
      "Introduction to Data Science",
      "Data Collection",
      "Data Cleaning",
      "Python Fundamentals",
      "Statistics Basics",
      "Data Visualisation",
    ],

    outcomes: [
      "Understand data science concepts",
      "Explore basic data preparation",
      "Learn introductory Python",
      "Interpret and visualise data",
    ],
  },

  "/courses/digital-marketing": {
    title: "Digital Marketing",
    subtitle: "Build skills for the digital world.",
    description:
      "Learn the fundamentals of online marketing, search engines, social media and digital advertising through practical learning.",
    category: "TECHNOGLOBE",
    icon: Megaphone,
    level: "Beginner to Intermediate",
    pdf: "/pdfs/digital-marketing.pdf",

    topics: [
      "Introduction to Digital Marketing",
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Content Marketing",
      "Google Ads Fundamentals",
      "Email Marketing",
      "Digital Marketing Analytics",
    ],

    outcomes: [
      "Understand digital marketing concepts",
      "Learn basic SEO techniques",
      "Explore social media promotion",
      "Understand online advertising",
      "Learn to measure marketing performance",
    ],
  },

  "/courses/graphic-designing": {
    title: "Graphic Designing",
    subtitle: "Turn creative ideas into visual designs.",
    description:
      "Explore graphic design principles, colour combinations, typography and digital design tools.",
    category: "TECHNOGLOBE",
    icon: Palette,
    level: "Beginner",
    pdf: "/pdfs/graphic-designing.pdf",

    topics: [
      "Introduction to Graphic Designing",
      "Design Principles",
      "Colour Theory",
      "Typography",
      "Image Editing",
      "Digital Design Projects",
    ],

    outcomes: [
      "Understand visual design principles",
      "Create attractive graphics",
      "Work with colours and typography",
      "Develop creative design projects",
    ],
  },

  "/courses/cyber-security": {
    title: "Cyber Security",
    subtitle: "Understand digital safety and security.",
    description:
      "Explore cybersecurity fundamentals, online safety, common digital threats and security awareness.",
    category: "TECHNOGLOBE",
    icon: ShieldCheck,
    level: "Beginner",
    pdf: "/pdfs/cyber-security.pdf",

    topics: [
      "Introduction to Cyber Security",
      "Digital Threat Awareness",
      "Internet Safety",
      "Password Security",
      "Data Protection",
      "Cybersecurity Best Practices",
    ],

    outcomes: [
      "Understand cybersecurity fundamentals",
      "Recognise common digital threats",
      "Follow safe online practices",
      "Understand basic data protection",
    ],
  },

  // --------------------------------------
  // OTHER COURSE
  // --------------------------------------

  "/courses/programming": {
    title: "Programming",
    subtitle: "Learn logic and coding fundamentals.",
    description:
      "Build a foundation in programming by learning logical thinking, problem-solving and the core concepts behind writing code.",
    category: "PROGRAMMING",
    icon: Code2,
    level: "Beginner",
    pdf: "/pdfs/programming.pdf",

    topics: [
      "Introduction to Programming",
      "Programming Logic",
      "Variables and Data Types",
      "Conditional Statements",
      "Loops and Functions",
      "Problem-Solving Exercises",
    ],

    outcomes: [
      "Understand programming concepts",
      "Develop logical thinking",
      "Write basic programs",
      "Solve simple coding problems",
    ],
  },
};

// ==========================================
// COURSE DETAIL COMPONENT
// ==========================================

function CourseDetail() {
  const location = useLocation();

  // POPUP STATES
  const [showPopup, setShowPopup] = useState(false);
  const [pdfUnlocked, setPdfUnlocked] = useState(false);

  // FORM DATA
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // GET CURRENT COURSE
  const course = courseData[location.pathname];

  const CourseIcon = course?.icon || GraduationCap;

  // CLOSE POPUP WITH ESCAPE
  useEffect(() => {
    if (!showPopup) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowPopup(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showPopup]);

  // OPEN POPUP
  const openPopup = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
    });

    setPdfUnlocked(false);
    setShowPopup(true);
  };

  // CLOSE POPUP
  const closePopup = () => {
    setShowPopup(false);
    setPdfUnlocked(false);
  };

  // HANDLE FORM INPUT
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // SUBMIT FORM
  const handleSubmit = (event) => {
    event.preventDefault();
    setPdfUnlocked(true);
  };

  // COURSE NOT FOUND
  if (!course) {
    return (
      <div className="srcs-course-not-found">
        <h1>Course Not Found</h1>

        <Link to="/courses">
          Explore All Courses
        </Link>
      </div>
    );
  }

  return (
    <main className="srcs-course-detail">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="srcs-course-hero">
        <div className="srcs-course-container">

          {/* BREADCRUMB */}
          <div className="srcs-course-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/courses">Courses</Link>
            <span>/</span>
            <span>{course.title}</span>
          </div>

          <div className="srcs-course-hero-content">

            {/* LEFT CONTENT */}
            <div className="srcs-course-hero-text">

              <span className="srcs-course-eyebrow">
                <GraduationCap size={17} />
                {course.category}
              </span>

              <h1>{course.title}</h1>

              <h2>{course.subtitle}</h2>

              <p>{course.description}</p>

              {/* COURSE INFORMATION */}
              <div className="srcs-course-meta">
                <span>
                  <BookOpen size={16} />
                  Practical Learning
                </span>
              </div>

              {/* VIEW MORE BUTTON */}
              <button
                type="button"
                className="srcs-course-primary-btn srcs-course-view-more"
                onClick={openPopup}
              >
                View More
                <ArrowRight size={18} />
              </button>

            </div>

            {/* RIGHT VISUAL */}
            <div className="srcs-course-hero-visual">

              <div className="srcs-course-icon">
                <CourseIcon
                  size={66}
                  strokeWidth={1.4}
                />
              </div>

              <span className="srcs-course-level">
                {course.level}
              </span>

              <h3>Learn. Practise. Grow.</h3>

              <p>
                Build knowledge through structured learning
                and practical activities.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          COURSE OVERVIEW
      ===================================== */}

      <section className="srcs-course-overview">
        <div className="srcs-course-container">

          <div className="srcs-course-section-heading">
            <span>COURSE OVERVIEW</span>

            <h2>What You Will Learn</h2>

            <p>
              Explore the key topics covered in this learning program.
            </p>
          </div>

          <div className="srcs-course-topics">

            {course.topics.map((topic, index) => (
              <div
                className="srcs-course-topic"
                key={topic}
              >

                <span className="srcs-course-topic-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <CheckCircle2 size={19} />
                  <h3>{topic}</h3>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          LEARNING OUTCOMES
      ===================================== */}

      <section className="srcs-course-outcomes">
        <div className="srcs-course-container">

          <div className="srcs-course-outcomes-grid">

            <div>
              <span className="srcs-course-eyebrow">
                YOUR LEARNING JOURNEY
              </span>

              <h2>Skills You Can Build</h2>

              <p>
                Develop useful knowledge through guided learning,
                practice and course-related activities.
              </p>
            </div>

            <div className="srcs-course-outcome-list">

              {course.outcomes.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={20} />
                  <span>{item}</span>
                </div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          ENQUIRY SECTION
      ===================================== */}

      <section
        className="srcs-course-enquiry"
        id="course-enquiry"
      >
        <div className="srcs-course-container">

          <div className="srcs-course-enquiry-content">

            <span>START YOUR LEARNING JOURNEY</span>

            <h2>
              Interested in {course.title}?
            </h2>

            <p>
              Contact SRCS Infotech to learn more about
              course details and admission.
            </p>

            <Link
              to="/contact"
              className="srcs-course-primary-btn"
            >
              Enquire About This Course
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>

      {/* =====================================
          COURSE VIEW MORE POPUP
      ===================================== */}

      {showPopup && (
        <div
          className="srcs-detail-popup-overlay"
          onClick={closePopup}
        >

          <div
            className="srcs-detail-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="srcs-detail-popup-title"
            onClick={(event) => event.stopPropagation()}
          >

            {/* POPUP HEADER */}
            <div className="srcs-detail-popup-header">

              <div className="srcs-detail-popup-heading">

                <span className="srcs-detail-popup-icon">
                  <FileText size={23} />
                </span>

                <div>
                  <span>COURSE INFORMATION</span>

                  <h2 id="srcs-detail-popup-title">
                    Explore Your Course
                  </h2>
                </div>

              </div>

              <button
                type="button"
                onClick={closePopup}
                aria-label="Close popup"
                className="srcs-detail-popup-close"
              >
                <X size={21} />
              </button>

            </div>

            {/* SELECTED COURSE */}
            <div className="srcs-detail-selected-course">
              <span>SELECTED COURSE</span>
              <strong>{course.title}</strong>
            </div>

            {!pdfUnlocked ? (
              <>
                <p className="srcs-detail-popup-description">
                  Please fill in your details to access the course brochure.
                </p>

                {/* FORM */}
                <form
                  className="srcs-detail-popup-form"
                  onSubmit={handleSubmit}
                >

                  {/* NAME */}
                  <div className="srcs-detail-form-group">
                    <label htmlFor="detail-name">
                      Full Name
                    </label>

                    <div className="srcs-detail-input">
                      <User size={18} />

                      <input
                        id="detail-name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        minLength={2}
                        required
                      />
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div className="srcs-detail-form-group">
                    <label htmlFor="detail-email">
                      Email Address
                    </label>

                    <div className="srcs-detail-input">
                      <Mail size={18} />

                      <input
                        id="detail-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>

                  {/* PHONE */}
                  <div className="srcs-detail-form-group">
                    <label htmlFor="detail-phone">
                      Phone Number
                    </label>

                    <div className="srcs-detail-input">
                      <Phone size={18} />

                      <input
                        id="detail-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        title="Enter a valid 10-digit phone number"
                        required
                      />
                    </div>
                  </div>

                  {/* COURSE NAME */}
                  <div className="srcs-detail-form-group">
                    <label htmlFor="detail-course">
                      Course Name
                    </label>

                    <input
                      id="detail-course"
                      className="srcs-detail-course-readonly"
                      type="text"
                      value={course.title}
                      readOnly
                    />
                  </div>

                  <p className="srcs-detail-privacy-note">
                    Your details are not stored or sent to a server.
                    They are used only to unlock the brochure in this session.
                  </p>

                  <button
                    type="submit"
                    className="srcs-detail-submit"
                  >
                    Get Course PDF
                    <ArrowRight size={18} />
                  </button>

                </form>
              </>
            ) : (
              /* PDF DOWNLOAD SUCCESS */
              <div className="srcs-detail-pdf-success">

                <span className="srcs-detail-success-icon">
                  <CheckCircle2 size={38} />
                </span>

                <h3>Your Course PDF Is Ready!</h3>

                <p>
                  Your brochure for <strong>{course.title}</strong> is ready.
                </p>

                <a
                  href={course.pdf}
                  download
                  className="srcs-detail-download"
                >
                  <Download size={19} />
                  Download Course PDF
                </a>

                <button
                  type="button"
                  className="srcs-detail-back"
                  onClick={closePopup}
                >
                  Back to Course
                </button>

              </div>
            )}

          </div>
        </div>
      )}

    </main>
  );
}

export default CourseDetail;
