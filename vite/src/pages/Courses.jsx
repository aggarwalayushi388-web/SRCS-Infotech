
import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  BriefcaseBusiness,
  Laptop,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export default function Courses() {
  return (
    <main className="srcs-courses-page">

      {/* HERO SECTION */}
      <section className="srcs-courses-hero">
        <div className="srcs-courses-container">

          <span className="srcs-courses-tag">
            LEARN • GROW • SUCCEED
          </span>

          <h1>
            Build Your Skills. <span>Shape Your Career.</span>
          </h1>

          <p>
            SRCS Infotech offers career-focused and job-oriented
            courses through Hartron Skill Centre and TechnoGlobe.
            Our aim is to help students develop practical knowledge,
            digital skills and confidence for future career opportunities.
          </p>

          <a href="#our-learning-programs" className="srcs-courses-btn">
            Explore Our Programs <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* LEARNING PROGRAMS */}
      <section
        className="srcs-learning-programs"
        id="our-learning-programs"
      >
        <div className="srcs-courses-container">

          <div className="srcs-programs-heading">
            <span>WHAT WE OFFER</span>
            <h2>Learning Opportunities at SRCS Infotech</h2>
            <p>
              Choose the right learning path and take a step towards
              your professional future.
            </p>
          </div>

          <div className="srcs-programs-grid">

            {/* HARTRON */}
            <article className="srcs-program-card">
              <div className="srcs-program-icon">
                <GraduationCap size={30} />
              </div>

              <h3>Hartron Skill Centre</h3>

              <p>
                Explore computer education and NSQF-aligned skill
                development programs designed to build strong
                foundations in computer applications, accounting
                and technology.
              </p>

              <Link to="/hartron" className="srcs-program-link">
                Explore Hartron <ArrowRight size={17} />
              </Link>
            </article>

            {/* TECHNOGLOBE */}
            <article className="srcs-program-card">
              <div className="srcs-program-icon">
                <Laptop size={30} />
              </div>

              <h3>TechnoGlobe</h3>

              <p>
                Learn modern digital and technology skills through
                courses in Web Development, Data Analytics, Digital
                Marketing, Graphic Designing and more.
              </p>

              <Link to="/technoglobe" className="srcs-program-link">
                Explore TechnoGlobe <ArrowRight size={17} />
              </Link>
            </article>

            {/* SRCS */}
            <article className="srcs-program-card">
              <div className="srcs-program-icon">
                <BookOpen size={30} />
              </div>

              <h3>SRCS</h3>

              <p>
                Explore professional skill development programs
                including Tally Prime and Data Analytics. Build
                practical knowledge in accounting, data management
                and digital tools through focused learning.
              </p>

              <Link to="/srcs" className="srcs-program-link">
                Explore SRCS <ArrowRight size={17} />
              </Link>
            </article>

          </div>
        </div>
      </section>

      {/* CAREER SECTION */}
      <section className="srcs-career-section">
        <div className="srcs-courses-container srcs-career-content">

          <div className="srcs-career-icon">
            <BriefcaseBusiness size={34} />
          </div>

          <div>
            <span>YOUR FUTURE STARTS HERE</span>
            <h2>Learn Skills. Prepare for Your Career.</h2>

            <p>
              Whether you want to start your career, improve your
              computer knowledge or explore the IT industry, SRCS
              Infotech provides learning opportunities to help you
              move forward. Our job-oriented courses focus on
              practical skills that are useful in today's workplace.
            </p>

            <div className="srcs-career-points">
              <span><CheckCircle2 size={17} /> Practical Learning</span>
              <span><CheckCircle2 size={17} /> Career-Focused Courses</span>
              <span><CheckCircle2 size={17} /> Digital Skill Development</span>
            </div>

            <Link to="/contact" className="srcs-courses-btn">
              Get Course Information <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
