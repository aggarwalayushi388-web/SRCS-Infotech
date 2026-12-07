import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Monitor,
  FileSpreadsheet,
  Calculator,
  ChartNoAxesCombined,
  Code2,
  Globe,
  Images,
  Users,
  GraduationCap,
  BriefcaseBusiness,
  ShieldCheck,
  Laptop,
  UserRoundCheck,
  Star,
  Sparkles,
  X,
  Clock,
} from "lucide-react";

// ==========================================
// SRCS INFOTECH POPULAR COURSES
// ==========================================

const srcsCourses = [
  {
    slug: "tally-prime",
    institute: "SRCS INFOTECH · REWARI",
    title: "Tally Prime",
    category: "ACCOUNTING SOFTWARE",
    description:
      "Learn practical accounting, voucher entries, inventory management and GST using Tally Prime.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85",
    icon: Calculator,
    topics: [
      "Company creation and configuration",
      "Ledger and voucher entries",
      "Inventory management",
      "GST and taxation basics",
      "Financial reports",
    ],
  },
  {
    slug: "industrial-accounting",
    institute: "SRCS INFOTECH · REWARI",
    title: "Industrial Accounting",
    category: "PROFESSIONAL ACCOUNTING",
    description:
      "Understand practical accounting procedures, financial records and business transactions.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
    icon: BriefcaseBusiness,
    topics: [
      "Accounting fundamentals",
      "Purchase and sales accounting",
      "GST and taxation",
      "Bank reconciliation",
      "Financial statements",
    ],
  },
  {
    slug: "advanced-excel",
    institute: "SRCS INFOTECH · REWARI",
    title: "Advanced Excel",
    category: "ADVANCED OFFICE SKILLS",
    description:
      "Develop spreadsheet skills with advanced formulas, data analysis and professional reporting.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    icon: FileSpreadsheet,
    topics: [
      "Advanced Excel formulas",
      "IF, VLOOKUP and XLOOKUP",
      "Pivot Tables",
      "Charts and dashboards",
      "Data analysis",
    ],
  },
];

// ==========================================
// POPULAR SKILLS
// ==========================================

const skills = [
  {
    title: "Fundamentals of Computers",
    icon: Monitor,
    text: "Build a strong foundation in computer basics.",
    path: "/hartron",
  },
  {
    title: "Course in Computer Application",
    icon: FileSpreadsheet,
    text: "Learn essential computer applications and office tools.",
    path: "/hartron",
  },
  {
    title: "Advanced Course in Computer Application",
    icon: Laptop,
    text: "Develop advanced computer application skills.",
    path: "/hartron",
  },
  {
    title: "Data Analytics",
    icon: ChartNoAxesCombined,
    text: "Turn data into useful insights.",
    path: "/technoglobe",
  },
  {
    title: "Programming",
    icon: Code2,
    text: "Learn logic and coding basics.",
    path: "/technoglobe",
  },
  {
    title: "Web Development",
    icon: Globe,
    text: "Create modern websites.",
    path: "/technoglobe",
  },
  {
    title: "Gallery",
    icon: Images,
    text: "Explore moments from our learning community.",
    path: "/Gallery",
  },
  {
    title: "Expert Faculty",
    icon: Users,
    text: "Learn with guided support.",
    path: "/about",
  },
];

// ==========================================
// HARTRON POPULAR COURSES
// ==========================================

const hartronCourses = [
  {
    slug: "fundamentals-of-computers",
    institute: "HARTRON SKILL CENTRE · REWARI",
    title: "Fundamentals of Computers",
    category: "COMPUTER FUNDAMENTALS",
    description:
      "Build a strong foundation in computer knowledge, understand computer operations and develop essential digital skills.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    icon: Monitor,
    topics: [
      "Introduction to computers",
      "Computer hardware and software",
      "Operating system fundamentals",
      "Windows and file management",
      "Internet and email basics",
    ],
  },
  {
    slug: "course-in-computer-application",
    institute: "HARTRON SKILL CENTRE · REWARI",
    title: "Course in Computer Application",
    category: "COMPUTER APPLICATIONS",
    description:
      "Learn commonly used computer applications and develop practical skills for office work, documentation and everyday computer tasks.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
    icon: FileSpreadsheet,
    topics: [
      "Computer fundamentals",
      "MS Word and document formatting",
      "MS Excel and spreadsheet management",
      "MS PowerPoint presentations",
      "Internet and digital applications",
    ],
  },
  {
    slug: "advanced-course-in-computer-application",
    institute: "HARTRON SKILL CENTRE · REWARI",
    title: "Advanced Course in Computer Application",
    category: "ADVANCED COMPUTER APPLICATIONS",
    description:
      "Enhance your computer knowledge with advanced applications, data management and practical office productivity skills.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    icon: Laptop,
    topics: [
      "Advanced MS Office applications",
      "Advanced Excel formulas and functions",
      "Data management and analysis",
      "Professional document preparation",
      "Advanced presentation skills",
    ],
  },
];

// ==========================================
// TECHNOGLOBE POPULAR COURSES
// ==========================================

const technoglobeCourses = [
  {
    slug: "technoglobe-web-development",
    institute: "TECHNOGLOBE",
    title: "Web Development",
    category: "WEBSITE DEVELOPMENT",
    duration: "4 Months",
    description:
      "Learn to design and develop modern, responsive websites using practical web technologies.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=85",
    icon: Globe,
    topics: [
      "HTML and website structure",
      "CSS and responsive design",
      "JavaScript fundamentals",
      "React basics",
      "Website development projects",
    ],
  },
  {
    slug: "technoglobe-digital-marketing",
    institute: "TECHNOGLOBE",
    title: "Digital Marketing",
    category: "DIGITAL MARKETING",
    duration: "3 Months",
    description:
      "Explore SEO, social media marketing, online advertising and digital promotion.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    icon: Sparkles,
    topics: [
      "Digital marketing fundamentals",
      "Search Engine Optimization (SEO)",
      "Social media marketing",
      "Content creation",
      "Online advertising basics",
    ],
  },
  {
    slug: "technoglobe-data-analytics",
    institute: "TECHNOGLOBE",
    title: "Data Analytics",
    category: "DATA & ANALYTICS",
    description:
      "Learn to analyse data, create reports and understand insights using digital tools.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
    icon: ChartNoAxesCombined,
    topics: [
      "Introduction to data analytics",
      "Data cleaning and organisation",
      "Excel for data analysis",
      "Data visualisation and charts",
      "Reports and insights",
    ],
  },
];

// ==========================================
// WHY CHOOSE SRCS
// ==========================================

const benefits = [
  {
    icon: Laptop,
    title: "Practical Learning",
    text: "Learn by practising real digital tasks.",
  },
  {
    icon: UserRoundCheck,
    title: "Guided Support",
    text: "Get guidance as you build your skills.",
  },
  {
    icon: Monitor,
    title: "Computer-Based Training",
    text: "Develop confidence with digital tools.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career-Focused Skills",
    text: "Prepare for learning and work opportunities.",
  },
];

// ==========================================
// TESTIMONIALS
// ==========================================

const testimonials = [
  {
    name: "Diya Goyal",
    course: "Data Analytics",
    quote:
      "The training was practical and easy to understand. I feel more confident using computer applications.",
    initials: "DG",
  },
  {
    name: "Nancy Yadav",
    course: "Basic Computer",
    quote:
      "The classes helped me understand computer fundamentals and improve my confidence in using computers.",
    initials: "NY",
  },
  {
    name: "Mahak",
    course: "MS Word & Excel",
    quote:
      "Learning MS Word and Excel helped me understand documents, spreadsheets and everyday office tasks.",
    initials: "M",
  },
  {
    name: "Kajal Sharma",
    course: "Tally & Accounting",
    quote:
      "The course helped me understand basic accounting concepts and learn about Tally.",
    initials: "KS",
  },
  {
    name: "Riya Yadav",
    course: "Programming",
    quote:
      "The step-by-step learning approach made programming concepts easier to understand.",
    initials: "RY",
  },
  {
    name: "Ayushi Aggarwal",
    course: "Web Development",
    quote:
      "I enjoyed learning HTML, CSS and the basics of website development.",
    initials: "AA",
  },
];

// ==========================================
// REVEAL ANIMATION
// ==========================================

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <div
      className={`srcs-reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ==========================================
// REUSABLE COURSE CARDS
// ==========================================

function CourseCards({ courses, onSelect }) {
  return (
    <div className="srcs-course-grid">
      {courses.map((course, index) => {
        const Icon = course.icon;

        return (
          <button
            type="button"
            className="srcs-course-card srcs-course-card-button"
            key={course.slug}
            aria-label={`View ${course.title} details`}
            onClick={() => onSelect(course)}
            style={{
              "--card-delay": `${index * 100}ms`,
            }}
          >
            <div className="srcs-course-image-wrap">
              <img
                src={course.image}
                alt={course.title}
                loading="lazy"
              />

              <span className="srcs-course-image-icon">
                <Icon size={19} />
              </span>
            </div>

            <div className="srcs-course-body">
              <p className="srcs-course-category">
                {course.category}
              </p>

              <h3>{course.title}</h3>

              <p className="srcs-course-description">
                {course.description}
              </p>

              <span className="srcs-course-link">
                Learn More
                <ArrowRight size={15} />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ==========================================
// HOME COMPONENT
// ==========================================

function Home() {
  const [activeCourse, setActiveCourse] = useState(null);

  const closeCoursePopup = () => {
    setActiveCourse(null);
  };

  // SCROLL REVEAL
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".srcs-home-v2 .srcs-reveal"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // POPUP SCROLL LOCK + ESCAPE KEY
  useEffect(() => {
    if (!activeCourse) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveCourse(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeCourse]);

  return (
    <main className="srcs-home-v2">

      {/* HERO SECTION */}

      <section className="srcs-hero-v2" id="home">
        <div className="srcs-hero-background"></div>
        <div className="srcs-hero-overlay"></div>

        <div className="srcs-hero-glow srcs-glow-one"></div>
        <div className="srcs-hero-glow srcs-glow-two"></div>

        <div className="srcs-hero-inner">
          <div className="srcs-hero-copy">
            <Reveal>
              <p className="srcs-eyebrow srcs-eyebrow-light">
                <span className="srcs-eyebrow-dot"></span>
                LEARN · PRACTICE · GROW
              </p>
            </Reveal>

            <Reveal delay={100}>
              <h1>
                Learn Digital Skills.
                <span>Build Your Future.</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="srcs-hero-description">
                From basic computer knowledge to advanced digital skills,
                learn practical tools like MS Office, Excel, Tally,
                Data Analytics, Programming and Web Development.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="srcs-hero-actions">
                <a
                  href="#courses"
                  className="srcs-btn srcs-btn-orange"
                >
                  Explore Courses
                  <ArrowRight size={18} />
                </a>

                <Link
                  to="/about"
                  className="srcs-btn srcs-btn-outline"
                >
                  About SRCS
                  <ArrowRight size={17} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="srcs-hero-points">
                <div>
                  <GraduationCap />
                  <span>
                    Practical
                    <br />
                    Learning
                  </span>
                </div>

                <div>
                  <Users />
                  <span>
                    Expert
                    <br />
                    Guidance
                  </span>
                </div>

                <div>
                  <ShieldCheck />
                  <span>
                    Skill-Focused
                    <br />
                    Training
                  </span>
                </div>

                <div>
                  <Sparkles />
                  <span>
                    Learn at
                    <br />
                    Your Pace
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="srcs-hero-bottom-label">
          <span className="srcs-live-dot"></span>
          Your journey to digital skills starts here.
        </div>
      </section>

      {/* POPULAR SKILLS */}

      <section
        className="srcs-skills-section srcs-section"
        id="skills"
      >
        <div className="srcs-container">
          <Reveal>
            <div className="srcs-section-heading">
              <p className="srcs-eyebrow">
                <span className="srcs-eyebrow-dot" />
                POPULAR SKILLS
              </p>

              <h2>Start Learning Today</h2>

              <p>
                Build in-demand skills that support your learning and
                career journey.
              </p>
            </div>
          </Reveal>

          <div className="srcs-skills-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <Reveal
                  key={skill.title}
                  delay={(index % 4) * 70}
                >
                  <Link
                    to={skill.path}
                    className="srcs-skill-card"
                    aria-label={`Explore ${skill.title}`}
                  >
                    <span className="srcs-skill-icon">
                      <Icon size={27} strokeWidth={1.8} />
                    </span>

                    <h3>{skill.title}</h3>

                    <p>{skill.text}</p>

                    <span className="srcs-skill-arrow">
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}

      <section
        className="srcs-courses-section srcs-section"
        id="courses"
      >
        <div className="srcs-container">

          {/* SRCS INFOTECH COURSES */}

          <div className="srcs-courses-layout srcs-main-courses">
            <Reveal className="srcs-courses-intro">
              <p className="srcs-eyebrow">
                <span className="srcs-eyebrow-dot" />
                SRCS INFOTECH · REWARI
              </p>

              <h2>
                SRCS <span>Courses</span>
              </h2>

              <p>
                Develop professional accounting, financial and
                advanced computer skills with practical training
                at SRCS Infotech.
              </p>

              <Link
                to="/courses"
                className="srcs-btn srcs-btn-orange"
              >
                View All SRCS Courses
                <ArrowRight size={17} />
              </Link>
            </Reveal>

            <div className="srcs-course-grid">
              {srcsCourses.map((course, index) => {
                const Icon = course.icon;

                return (
                  <button
                    type="button"
                    className="srcs-course-card srcs-course-card-button"
                    key={course.slug}
                    aria-label={`View ${course.title} details`}
                    onClick={() => setActiveCourse(course)}
                    style={{
                      "--card-delay": `${index * 100}ms`,
                    }}
                  >
                    <div className="srcs-course-image-wrap">
                      <img
                        src={course.image}
                        alt={course.title}
                        loading="lazy"
                      />

                      <span className="srcs-course-image-icon">
                        <Icon size={19} />
                      </span>
                    </div>

                    <div className="srcs-course-body">
                      <p className="srcs-course-category">
                        {course.category}
                      </p>

                      <h3>{course.title}</h3>

                      <p className="srcs-course-description">
                        {course.description}
                      </p>

                      <span className="srcs-course-link">
                        Learn More
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* HARTRON SKILL CENTRE */}

          <div className="srcs-courses-layout">
            <Reveal className="srcs-courses-intro">
              <p className="srcs-eyebrow">
                <span className="srcs-eyebrow-dot" />
                HARTRON SKILL CENTRE · REWARI
              </p>

              <h2>
                Hartron <span>Courses</span>
              </h2>

              <p>
                Develop essential computer and professional skills
                with practical training at Hartron Skill Centre.
              </p>

              <Link
                to="/hartron"
                className="srcs-btn srcs-btn-orange"
              >
                View All Hartron Courses
                <ArrowRight size={17} />
              </Link>
            </Reveal>

            <CourseCards
              courses={hartronCourses}
              onSelect={setActiveCourse}
            />
          </div>

          {/* TECHNOGLOBE */}

          <div className="srcs-courses-layout srcs-technoglobe-courses">
            <Reveal className="srcs-courses-intro">
              <p className="srcs-eyebrow">
                <span className="srcs-eyebrow-dot" />
                TECHNOGLOBE
              </p>

              <h2>
                Technoglobe <span>Courses</span>
              </h2>

              <p>
                Explore technology-focused professional courses
                and develop practical skills for the digital world.
              </p>

              <Link
                to="/technoglobe"
                className="srcs-btn srcs-btn-orange"
              >
                View All Technoglobe Courses
                <ArrowRight size={17} />
              </Link>
            </Reveal>

            <CourseCards
              courses={technoglobeCourses}
              onSelect={setActiveCourse}
            />
          </div>

        </div>
      </section>

      {/* WHY CHOOSE SRCS */}

      <section
        className="srcs-why-section srcs-section"
        id="why-srcs"
      >
        <div className="srcs-container srcs-why-layout">
          <Reveal className="srcs-why-image-wrap">
            <img
              src="/study.jpeg"
              alt="Students learning at SRCS"
              loading="lazy"
            />

            <div className="srcs-photo-note">
              <Sparkles size={19} />
              <span>Learn. Practise. Grow.</span>
            </div>
          </Reveal>

          <Reveal className="srcs-why-copy" delay={100}>
            <p className="srcs-eyebrow">
              <span className="srcs-eyebrow-dot" />
              WHY CHOOSE SRCS
            </p>

            <h2>
              More than learning.
              <span>Skills you can use.</span>
            </h2>

            <p className="srcs-why-description">
              Build your digital confidence with practical learning,
              guided support and skills designed for everyday life
              and work.
            </p>

            <Link
              to="/about"
              className="srcs-btn srcs-btn-green"
            >
              Discover SRCS
              <ArrowRight size={17} />
            </Link>
          </Reveal>

          <div className="srcs-benefits-list">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <Reveal
                  key={benefit.title}
                  delay={index * 80}
                >
                  <div className="srcs-benefit">
                    <span className="srcs-benefit-icon">
                      <Icon size={20} />
                    </span>

                    <div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* STUDENT TESTIMONIALS */}

      <section
        className="srcs-testimonials-section srcs-section"
        id="stories"
      >
        <div className="srcs-container">
          <Reveal>
            <div className="srcs-testimonials-heading">
              <div>
                <p className="srcs-eyebrow">
                  <span className="srcs-eyebrow-dot" />
                  STUDENT STORIES
                </p>

                <h2>Learning that builds confidence</h2>

                <p className="srcs-testimonials-subtitle">
                  Every new skill starts with a first step.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="srcs-marquee-wrapper">
            <div className="srcs-marquee-track">
              {[...testimonials, ...testimonials].map(
                (person, index) => (
                  <article
                    className="srcs-testimonial-card srcs-marquee-card"
                    key={`${person.name}-${index}`}
                  >
                    <div className="srcs-person-row">
                      <div className="srcs-person-avatar">
                        {person.initials}
                      </div>

                      <div>
                        <h3>{person.name}</h3>
                        <p>{person.course}</p>
                      </div>
                    </div>

                    <div
                      className="srcs-stars"
                      aria-label="Five stars"
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          fill="currentColor"
                        />
                      ))}
                    </div>

                    <p className="srcs-testimonial-quote">
                      “{person.quote}”
                    </p>
                  </article>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}

      <section
        className="srcs-contact-cta"
        id="contact"
      >
        <div className="srcs-cta-image" />

        <div className="srcs-cta-content">
          <Reveal>
            <p className="srcs-eyebrow srcs-eyebrow-light">
              <span className="srcs-eyebrow-dot" />
              YOUR NEXT STEP
            </p>

            <h2>Ready to build your future?</h2>

            <p>
              Get in touch to learn more about courses,
              timings and admissions.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <Link
              to="/contact"
              className="srcs-btn srcs-btn-orange"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* COURSE DETAILS POPUP FOR ALL 9 COURSES */}

      {activeCourse && (
        <div
          className="srcs-course-modal-overlay"
          onClick={closeCoursePopup}
        >
          <div
            className="srcs-course-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="srcs-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="srcs-modal-close"
              onClick={closeCoursePopup}
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            <div className="srcs-modal-image">
              <img
                src={activeCourse.image}
                alt={activeCourse.title}
              />
            </div>

            <div className="srcs-modal-content">
              <p className="srcs-eyebrow">
                <span className="srcs-eyebrow-dot" />
                {activeCourse.institute}
              </p>

              <p className="srcs-modal-category">
                {activeCourse.category}
              </p>

              <h2 id="srcs-modal-title">
                {activeCourse.title}
              </h2>

              <p className="srcs-modal-description">
                {activeCourse.description}
              </p>

              {activeCourse.duration && (
                <p className="srcs-modal-duration">
                  <Clock size={17} />
                  Duration: {activeCourse.duration}
                </p>
              )}

              <h3>What You Will Learn</h3>

              <ul className="srcs-modal-topics">
                {activeCourse.topics.map((topic) => (
                  <li key={topic}>
                    <ShieldCheck size={17} />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/contact?course=${activeCourse.slug}`}
                className="srcs-btn srcs-btn-orange"
                onClick={closeCoursePopup}
              >
                Enquire Now
                <ArrowRight size={17} />
              </Link>

              <p className="srcs-modal-note">
                Contact us for course fees and batch timings.
              </p>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}

export default Home;