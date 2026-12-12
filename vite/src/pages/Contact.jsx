
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  Send,
  MessageCircle,
  GraduationCap,
  Mail,
} from "lucide-react";

const OFFICIAL_EMAIL = "srcsinfotech2005@gmail.com";

const CENTRE_ADDRESS =
  "Shop No. 45, Near Market Committee Office, New Anaj Mandi, Rewari, Haryana 123401";

const CENTRE_LOCATION =
  "SRCS Infotech, Shop No. 45, Near Market Committee Office, New Anaj Mandi, Rewari, Haryana 123401";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const courses = [
  "Basic Computer Course",
  "MS Office & Excel",
  "Tally & Accounting",
  "Data Analytics",
  "Programming",
  "Web Development",
  "Other Enquiry",
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
    setNoticeType("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setNotice("");
    setNoticeType("");

    try {
      const response = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          source: "contact",
          enquiryType: "contact",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success || !data.saved) {
        throw new Error(
          data.message ||
            "Unable to submit your enquiry. Please try again."
        );
      }

      setNotice(
        "Your enquiry has been submitted successfully! Our team will contact you soon."
      );

      setNoticeType("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        message: "",
      });
    } catch (error) {
      console.error("Enquiry submission error:", error);

      setNotice(
        error.message ||
          "Something went wrong. Please try again later."
      );

      setNoticeType("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  const mapUrl =
    `https://www.google.com/maps?q=${encodeURIComponent(
      CENTRE_LOCATION
    )}&z=17&output=embed`;

  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      CENTRE_LOCATION
    )}`;

  return (
    <main className="srcs-contact-page">

      {/* HERO */}
      <section className="srcs-contact-hero">
        <div className="srcs-contact-container">

          <span className="srcs-contact-eyebrow">
            <MessageCircle size={17} />
            WE ARE HERE TO HELP
          </span>

          <h1>
            Let's Start a
            <span> Conversation.</span>
          </h1>

          <p>
            Have questions about courses, fees or admissions?
            Get in touch with SRCS Infotech and tell us what
            you would like to learn.
          </p>

        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="srcs-contact-section">
        <div className="srcs-contact-container srcs-contact-grid">

          {/* CONTACT INFORMATION */}
          <div className="srcs-contact-info">

            <span className="srcs-contact-label">
              CONTACT INFORMATION
            </span>

            <h2>
              We'd Love to
              <span> Hear From You.</span>
            </h2>

            <p>
              Reach out for course information, admission enquiries
              and other assistance.
            </p>

            <div className="srcs-contact-details">

              {/* ADDRESS */}
              <div className="srcs-contact-detail">
                <div className="srcs-contact-detail-icon">
                  <MapPin size={22} />
                </div>

                <div>
                  <strong>Visit Our Centre</strong>
                  <p>{CENTRE_ADDRESS}</p>

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get Directions
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>

              {/* PHONE */}
              <div className="srcs-contact-detail">
                <div className="srcs-contact-detail-icon">
                  <Phone size={22} />
                </div>

                <div>
                  <strong>Phone Enquiry</strong>
                  <a href="tel:+919541641631">
                    9541641631
                  </a>
                </div>
              </div>

              {/* EMAIL */}
              <div className="srcs-contact-detail">
                <div className="srcs-contact-detail-icon">
                  <Mail size={22} />
                </div>

                <div>
                  <strong>Email Us</strong>
                  <a href={`mailto:${OFFICIAL_EMAIL}`}>
                    {OFFICIAL_EMAIL}
                  </a>
                </div>
              </div>

              {/* TIMINGS */}
              <div className="srcs-contact-detail">
                <div className="srcs-contact-detail-icon">
                  <Clock size={22} />
                </div>

                <div>
                  <strong>Centre Timings</strong>
                  <p>
                    9:00 AM - 6:00 PM
                    <br />
                    (Monday - Saturday)
                  </p>
                </div>
              </div>

            </div>

            <div className="srcs-contact-note">
              <GraduationCap size={24} />
              <p>
                Not sure which course to choose? Send us an enquiry
                and ask about the available learning options.
              </p>
            </div>

          </div>

          {/* ENQUIRY FORM */}
          <div className="srcs-contact-form-card">

            <div className="srcs-contact-form-heading">
              <span className="srcs-contact-label">
                SEND AN ENQUIRY
              </span>

              <h2>How Can We Help You?</h2>

              <p>
                Fill in the details below and send your course enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* NAME */}
              <div className="srcs-contact-field">
                <label htmlFor="contact-name">
                  Full Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="srcs-contact-field">
                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  autoComplete="email"
                  required
                />
              </div>

              {/* PHONE */}
              <div className="srcs-contact-field">
                <label htmlFor="contact-phone">
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9+\-\s()]{7,20}"
                  title="Please enter a valid phone number."
                  autoComplete="tel"
                  required
                />
              </div>

              {/* COURSE */}
              <div className="srcs-contact-field">
                <label htmlFor="contact-course">
                  Interested Course
                </label>

                <select
                  id="contact-course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a course</option>

                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              {/* MESSAGE */}
              <div className="srcs-contact-field">
                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Tell us what you would like to know..."
                  value={formData.message}
                  onChange={handleChange}
                  minLength={5}
                  maxLength={2000}
                  required
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="srcs-contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Sending Enquiry..."
                  : "Send Enquiry"}

                <Send size={17} />
              </button>

              {/* RESPONSE MESSAGE */}
              {notice && (
                <p
                  className={`srcs-contact-notice ${noticeType}`}
                  role="status"
                  aria-live="polite"
                >
                  {notice}
                </p>
              )}

              <p className="srcs-contact-form-footnote">
                Your enquiry will be securely saved for SRCS Infotech.
                Our team will contact you soon.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* CENTRE LOCATION MAP */}
      <section className="srcs-contact-map-section">
        <div className="srcs-contact-container">

          <div className="srcs-contact-map-heading">
            <div>
              <span className="srcs-contact-label">
                FIND OUR LOCATION
              </span>

              <h2>Visit SRCS Infotech.</h2>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="srcs-contact-map-link"
            >
              Open in Google Maps
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="srcs-contact-map">
            <iframe
              title="SRCS Infotech Centre Location"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="srcs-contact-bottom">
        <div className="srcs-contact-container">

          <h2>
            Take the First Step Towards Learning.
          </h2>

          <p>
            Explore our courses and find a learning path that
            matches your interests.
          </p>

          <Link
            to="/hartron"
            className="srcs-contact-bottom-button"
          >
            Explore Hartron Courses
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/technoglobe"
            className="srcs-contact-bottom-button"
          >
            Explore Technoglobe Courses
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Contact;
