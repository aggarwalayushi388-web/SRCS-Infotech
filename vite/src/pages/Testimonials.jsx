
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Quote,
  Play,
  X,
  Award,
  BookOpen,
  CheckCircle2,
  FileBadge,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// ==========================================
// MANUALLY ADDED STUDENT VIDEOS
// ==========================================

const fallbackVideos = [
  {
    id: "manual-video-1",
    name: "Ayushi Aggarwal",
    course: "Web Development",
    video: "/videos/Ayushi%20Aggarwal.mp4",
  },
  {
    id: "manual-video-2",
    name: "Anjali",
    course: "MS Excel",
    video: "/videos/Anjali.mp4",
  },
  {
    id: "manual-video-3",
    name: "Komal",
    course: "Data Analytics",
    video: "/videos/Komal.mp4",
  },
  {
    id: "manual-video-4",
    name: "Mahak Sharma",
    course: "Accounting",
    video: "/videos/Mahak%20Sharma.mp4",
  },
  {
    id: "manual-video-5",
    name: "Shruti",
    course: "Advance Excel",
    video: "/videos/Shruti.mp4",
  },
  {
    id: "manual-video-6",
    name: "Urvashi",
    course: "Data Analytics",
    video: "/videos/Urvashi.mp4",
  },
];

// ==========================================
// MANUALLY ADDED STUDENT REVIEWS
// ==========================================

const fallbackReviews = [
  {
    id: "manual-review-1",
    name: "Ayushi Aggarwal",
    course: "Web Development",
    rating: 5,
    review:
      "The Web Development course introduced me to HTML, CSS and JavaScript. Working on practical website projects helped me understand how modern websites are created.",
  },
  {
    id: "manual-review-2",
    name: "Mahak Aggarwal",
    course: "Basic Computer",
    rating: 5,
    review:
      "Learning computer fundamentals, file management and everyday digital tools helped me become more familiar with computers and their practical uses.",
  },
  {
    id: "manual-review-3",
    name: "Diya Goyal",
    course: "Data Analytics",
    rating: 5,
    review:
      "Exploring spreadsheets, data organisation and charts made Data Analytics an interesting subject. Practical examples helped me understand the concepts.",
  },
  {
    id: "manual-review-4",
    name: "Riya Sharma",
    course: "MS Excel",
    rating: 4,
    review:
      "The Excel topics covered formulas, functions and charts. Learning through practical examples made spreadsheet work easier to understand.",
  },
  {
    id: "manual-review-5",
    name: "Karan Yadav",
    course: "Tally & Accounting",
    rating: 5,
    review:
      "Learning about accounting, ledgers and vouchers gave me a better understanding of how financial records are maintained in businesses.",
  },
  {
    id: "manual-review-6",
    name: "Neha Verma",
    course: "Web Designing",
    rating: 4,
    review:
      "Website layouts, colour combinations and responsive design were interesting topics. I enjoyed exploring the creative side of website designing.",
  },
  {
    id: "manual-review-7",
    name: "Rohit Kumar",
    course: "Digital Marketing",
    rating: 5,
    review:
      "The topics introduced me to SEO, social media marketing and online promotion. It was useful to understand different digital marketing concepts.",
  },
  {
    id: "manual-review-8",
    name: "Simran Kaur",
    course: "Graphic Designing",
    rating: 4,
    review:
      "Learning about typography, colours and design principles helped me understand how creative ideas can be presented through graphics.",
  },
  {
    id: "manual-review-9",
    name: "Aditi Malik",
    course: "Cyber Security",
    rating: 5,
    review:
      "The introduction to online safety, password security and digital threats helped me understand important cybersecurity practices.",
  },
];

// ==========================================
// CERTIFICATION INFORMATION
// ==========================================

const certificationHighlights = [
  {
    icon: BookOpen,
    title: "Course Completion",
    description:
      "Learn about course completion requirements and the relevant certification process.",
  },
  {
    icon: CheckCircle2,
    title: "Learning Assessment",
    description:
      "Understand how learning progress and course-related assessments are evaluated.",
  },
  {
    icon: FileBadge,
    title: "Certificate Guidance",
    description:
      "Get information about certificate availability and eligibility for your selected course.",
  },
];

// ==========================================
// TESTIMONIALS COMPONENT
// ==========================================

function Testimonials() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  // Start with all manually added content
  const [studentVideos, setStudentVideos] = useState(fallbackVideos);
  const [studentReviews, setStudentReviews] = useState(fallbackReviews);

  const [cardsPerView, setCardsPerView] = useState(() => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  });

  // ==========================================
  // FETCH MONGODB TESTIMONIALS
  // APPEND DATABASE CONTENT
  // DO NOT REPLACE MANUAL CONTENT
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const fetchTestimonials = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/testimonials`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch testimonials.");
        }

        const data = await response.json();

        if (!isMounted) return;

        const testimonials = Array.isArray(data.testimonials)
          ? data.testimonials
          : [];

        // ==================================
        // DATABASE REVIEWS
        // ==================================

        const databaseReviews = testimonials.map((item) => ({
          id: `db-review-${item._id}`,
          name: item.name,
          course: item.course,
          rating: Number(item.rating) || 5,
          review: item.message,
        }));

        // ==================================
        // DATABASE VIDEOS
        // ==================================

        const databaseVideos = testimonials
          .filter(
            (item) =>
              item.videoType !== "none" &&
              item.videoUrl
          )
          .map((item) => ({
            id: `db-video-${item._id}`,
            name: item.name,
            course: item.course,
            video: item.videoUrl,
          }));

        // ==================================
        // COMBINE OLD + NEW VIDEOS
        // ==================================

        setStudentVideos((previousVideos) => {
          const combinedVideos = [
            ...previousVideos,
            ...databaseVideos,
          ];

          const uniqueVideos = combinedVideos.filter(
            (video, index, self) =>
              index ===
              self.findIndex(
                (item) =>
                  item.video === video.video
              )
          );

          return uniqueVideos;
        });

        // ==================================
        // COMBINE OLD + NEW REVIEWS
        // ==================================

        setStudentReviews((previousReviews) => {
          const combinedReviews = [
            ...previousReviews,
            ...databaseReviews,
          ];

          const uniqueReviews = combinedReviews.filter(
            (review, index, self) =>
              index ===
              self.findIndex(
                (item) =>
                  item.name.trim().toLowerCase() ===
                    review.name.trim().toLowerCase() &&
                  item.course.trim().toLowerCase() ===
                    review.course.trim().toLowerCase() &&
                  item.review.trim().toLowerCase() ===
                    review.review.trim().toLowerCase()
              )
          );

          return uniqueReviews;
        });

      } catch (error) {
        console.error(
          "Testimonials API Error:",
          error.message
        );
      }
    };

    fetchTestimonials();

    return () => {
      isMounted = false;
    };
  }, []);

  // ==========================================
  // RESPONSIVE REVIEW CAROUSEL
  // ==========================================

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth <= 600) {
        setCardsPerView(1);
      } else if (window.innerWidth <= 900) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    window.addEventListener("resize", updateCardsPerView);

    return () => {
      window.removeEventListener("resize", updateCardsPerView);
    };
  }, []);

  const maxIndex = Math.max(
    0,
    studentReviews.length - cardsPerView
  );

  const safeReviewIndex = Math.min(reviewIndex, maxIndex);

  // ==========================================
  // NEXT / PREVIOUS REVIEWS
  // ==========================================

  const nextReview = () => {
    setReviewIndex((current) =>
      current >= maxIndex ? 0 : current + 1
    );
  };

  const previousReview = () => {
    setReviewIndex((current) =>
      current <= 0 ? maxIndex : current - 1
    );
  };

  // ==========================================
  // AUTOMATIC REVIEW SLIDER
  // ==========================================

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;

    const interval = setInterval(() => {
      setReviewIndex((current) =>
        current >= maxIndex ? 0 : current + 1
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  // ==========================================
  // CLOSE VIDEO POPUP WITH ESCAPE KEY
  // ==========================================

  useEffect(() => {
    if (!activeVideo) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  // ==========================================
  // VIDEO CARD
  // ==========================================

  const renderVideoCard = (student, isDuplicate = false) => (
    <article
      className="srcs-testimonial-video-card"
      key={`${isDuplicate ? "duplicate" : "original"}-${student.id}`}
    >
      <button
        type="button"
        className="srcs-testimonial-video-thumb"
        onClick={() => {
          if (!isDuplicate) setActiveVideo(student);
        }}
        tabIndex={isDuplicate ? -1 : 0}
        aria-hidden={isDuplicate ? "true" : undefined}
        aria-label={`Play ${student.name}'s testimonial`}
      >
        <video
          src={student.video}
          muted
          playsInline
          preload="metadata"
          className="srcs-testimonial-video-preview"
        />

        <span className="srcs-testimonial-video-overlay">
          <span className="srcs-testimonial-play-button">
            <Play size={25} fill="currentColor" />
          </span>

          <span className="srcs-testimonial-watch-text">
            Watch Story
          </span>
        </span>
      </button>

      <div className="srcs-testimonial-video-content">
        <span className="srcs-testimonials-small-label">
          STUDENT TESTIMONIAL
        </span>

        <h3>{student.name}</h3>
        <p>{student.course}</p>
      </div>
    </article>
  );

  return (
    <main className="srcs-testimonials-page">

      {/* HERO SECTION */}

      <section className="srcs-testimonials-hero">
        <div className="srcs-testimonials-container">

          <div className="srcs-testimonials-hero-content">
            <span className="srcs-testimonials-eyebrow">
              <GraduationCap size={17} />
              STUDENT EXPERIENCES AT SRCS
            </span>

            <h1>
              Real Experiences.
              <span> Meaningful Learning.</span>
            </h1>

            <p>
              Every student's learning journey is different.
              Explore their experiences, feedback and achievements
              at SRCS Infotech.
            </p>

            <div className="srcs-testimonials-hero-actions">
              <a
                href="#student-videos"
                className="srcs-testimonials-primary-btn"
              >
                Watch Student Stories
                <Play size={18} />
              </a>

              <Link
                to="/courses"
                className="srcs-testimonials-secondary-btn"
              >
                Explore Courses
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="srcs-testimonials-hero-visual">
            <div className="srcs-quote-orbit">
              <div className="srcs-quote-circle">
                <Quote size={72} strokeWidth={1.2} />
              </div>

              <span className="srcs-orbit-dot"></span>
              <span className="srcs-orbit-line"></span>
            </div>

            <div className="srcs-hero-visual-caption">
              <span>THE SRCS EXPERIENCE</span>

              <h3>
                Every Journey
                <br />
                Has a Story.
              </h3>

              <p>
                Learning experiences that inspire growth.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* VIDEO TESTIMONIALS */}

      <section
        id="student-videos"
        className="srcs-testimonials-videos"
      >
        <div className="srcs-testimonials-container">

          <div className="srcs-testimonials-section-heading">
            <span className="srcs-testimonials-label">
              WATCH & LISTEN
            </span>

            <h2>
              Student Stories.
              <span> In Their Own Words.</span>
            </h2>

            <p>
              Hear directly from our students about their
              learning experiences at SRCS Infotech.
            </p>
          </div>

          {studentVideos.length > 0 ? (
            <div className="srcs-video-marquee">
              <div className="srcs-video-marquee-track">

                <div className="srcs-video-marquee-group">
                  {studentVideos.map((student) =>
                    renderVideoCard(student)
                  )}
                </div>

                <div
                  className="srcs-video-marquee-group"
                  aria-hidden="true"
                >
                  {studentVideos.map((student) =>
                    renderVideoCard(student, true)
                  )}
                </div>

              </div>
            </div>
          ) : (
            <div className="srcs-testimonials-section-heading">
              <p>
                Student video testimonials will be available soon.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* VIDEO POPUP */}

      {activeVideo && (
        <div
          className="srcs-video-modal"
          onClick={() => setActiveVideo(null)}
          role="presentation"
        >
          <div
            className="srcs-video-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideo.name} video testimonial`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="srcs-video-modal-header">
              <div>
                <h3>{activeVideo.name}</h3>
                <p>{activeVideo.course}</p>
              </div>

              <button
                type="button"
                className="srcs-video-modal-close"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
              >
                <X size={22} />
              </button>
            </div>

            <video
              key={activeVideo.video}
              className="srcs-video-modal-player"
              src={activeVideo.video}
              controls
              autoPlay
              playsInline
            >
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      )}

      {/* STUDENT REVIEWS */}

      <section
        id="student-reviews"
        className="srcs-testimonials-reviews"
      >
        <div className="srcs-testimonials-container">

          <div className="srcs-testimonials-review-heading">
            <span>Testimonials</span>

            <h2>
              What Students <strong>Say</strong> About Our Programs
            </h2>

            <p>
              Discover learning experiences across different
              programs at SRCS Infotech.
            </p>
          </div>

          {studentReviews.length > 0 ? (
            <div
              className="srcs-testimonial-carousel"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsPaused(false);
                }
              }}
            >

              <button
                type="button"
                className="srcs-testimonial-side-arrow left"
                onClick={previousReview}
                aria-label="Previous reviews"
                title="Previous reviews"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="srcs-testimonials-review-viewport">
                <div
                  className="srcs-testimonials-review-track"
                  style={{
                    "--review-position": safeReviewIndex,
                  }}
                  aria-live="polite"
                >
                  {studentReviews.map((review) => (
                    <article
                      className="srcs-testimonial-review-card"
                      key={review.id}
                    >

                      <div
                        className="srcs-testimonial-stars"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }, (_, index) => (
                          <Star
                            key={index}
                            size={19}
                            fill={
                              index < review.rating
                                ? "currentColor"
                                : "none"
                            }
                            strokeWidth={1.6}
                          />
                        ))}
                      </div>

                      <div className="srcs-testimonial-quote-mark">
                        <Quote size={25} />
                      </div>

                      <p className="srcs-testimonial-review-text">
                        “{review.review}”
                      </p>

                      <div className="srcs-testimonial-review-divider" />

                      <div className="srcs-testimonial-review-author">
                        <div className="srcs-testimonial-avatar">
                          {review.name.charAt(0)}
                        </div>

                        <div className="srcs-testimonial-author-info">
                          <strong>{review.name}</strong>
                          <span>{review.course}</span>
                        </div>
                      </div>

                    </article>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="srcs-testimonial-side-arrow right"
                onClick={nextReview}
                aria-label="Next reviews"
                title="Next reviews"
              >
                <ChevronRight size={24} />
              </button>

            </div>
          ) : (
            <p>No student reviews available yet.</p>
          )}

        </div>
      </section>

      {/* CERTIFICATIONS */}

      <section
        id="student-certifications"
        className="srcs-testimonials-certifications"
      >
        <div className="srcs-testimonials-container">

          <div className="srcs-testimonials-certification-heading">
            <div>
              <span className="srcs-testimonials-label">
                LEARNING RECOGNITION
              </span>

              <h2>
                Your Learning.
                <span> Your Achievement.</span>
              </h2>

              <p>
                Understand the course completion and certification
                process at SRCS Infotech.
              </p>
            </div>

            <div className="srcs-testimonials-certification-icon">
              <Award size={56} strokeWidth={1.2} />
            </div>
          </div>

          <div className="srcs-testimonials-certification-grid">
            {certificationHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="srcs-testimonial-cert-card"
                  key={item.title}
                >
                  <div className="srcs-testimonial-cert-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="srcs-testimonials-cta">
        <div className="srcs-testimonials-container">

          <div className="srcs-testimonials-cta-card">
            <div className="srcs-testimonials-cta-content">
              <span>YOUR LEARNING JOURNEY STARTS HERE</span>

              <h2>
                Ready to Create
                <span> Your Own Success Story?</span>
              </h2>

              <p>
                Explore our learning programs and take your
                next step towards developing useful digital skills.
              </p>
            </div>

            <div className="srcs-testimonials-cta-actions">
              <Link
                to="/courses"
                className="srcs-testimonials-primary-btn"
              >
                Explore Courses
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="srcs-testimonials-cta-contact"
              >
                Contact Us
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Testimonials;
