
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Courses", to: "/courses" },
  { label: "Gallery", to: "/gallery" },
  { label: "Testimonials", to: "/testimonials" },
 
  { label: "Contact", to: "/contact" },
];

function Footer() {
  return (
    <footer className="srcs-footer">
      <div className="srcs-footer-container">

        <div className="srcs-footer-main">

          {/* Brand Section */}
          <div className="srcs-footer-brand">
            <Link to="/" className="srcs-footer-logo">
              <span className="srcs-footer-logo-icon">
                <GraduationCap size={26} />
              </span>

              <span>
                <strong>SRCS Infotech</strong>
                <small>COMPUTER EDUCATION & IT TRAINING</small>
              </span>
            </Link>

            <p>
              Building digital confidence through practical computer
              education, technology skills and career-focused learning.
            </p>
          </div>

          {/* Quick Links */}
          <div className="srcs-footer-links">
            <h3>Quick Links</h3>

            <ul>
              {footerLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>
                    {item.label}
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="srcs-footer-contact">
            <h3>Get in Touch</h3>

            <div className="srcs-footer-contact-item">
              <MapPin size={19} />
              <p>45, New Grain Market, Rewari, Haryana</p>
            </div>

            <div className="srcs-footer-contact-item">
              <Mail size={19} />
              <a href="mailto:srcsrewari@gmail.com">
                srcsinfotech2005@gmail.com
              </a>
            </div>

            <div className="srcs-footer-contact-item">
              <Phone size={19} />
              <p>Contact us for enquiry details</p>
            </div>

            <Link to="/contact" className="srcs-footer-cta">
              Contact Our Centre
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="srcs-footer-bottom">
          <p>
            © {new Date().getFullYear()} SRCS Infotech. All rights reserved.
          </p>

          <Link to="/" className="srcs-footer-back-top">
            Back to Home
            <ArrowUpRight size={15} />
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
