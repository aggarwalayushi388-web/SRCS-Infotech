
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
  BookOpen,
  Users,
  Target,
  Laptop,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// LEARNING VALUES
// ==========================================

const learningValues = [
  {
    icon: Monitor,
    title: "Practical Learning",
    description:
      "Understand computer concepts through practical activities and guided learning.",
  },
  {
    icon: BookOpen,
    title: "Structured Education",
    description:
      "Explore organised learning areas covering computer fundamentals and digital tools.",
  },
  {
    icon: Users,
    title: "Student Support",
    description:
      "Get guidance and support while developing your computer and technology skills.",
  },
  {
    icon: Target,
    title: "Skill Development",
    description:
      "Focus on useful knowledge that supports academic and professional growth.",
  },
];

// ==========================================
// OUR APPROACH
// ==========================================

const approach = [
  {
    icon: BookOpen,
    number: "01",
    title: "Understand the Fundamentals",
    description:
      "Build a clear understanding of concepts before moving towards advanced learning areas.",
  },
  {
    icon: Laptop,
    number: "02",
    title: "Learn Through Practice",
    description:
      "Connect theoretical knowledge with computer-based activities and practical exercises.",
  },
  {
    icon: Users,
    number: "03",
    title: "Get Learning Guidance",
    description:
      "Develop your understanding with guidance throughout your learning journey.",
  },
];

// ==========================================
// ABOUT COMPONENT
// ==========================================

function About() {
  return (
    <main className="srcs-about-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="srcs-about-hero">

        <div className="srcs-about-container srcs-about-hero-grid">

          <div className="srcs-about-hero-content">

            <span className="srcs-about-eyebrow">
              <Sparkles size={16} />
              ABOUT SRCS INFOTECH
            </span>

            <h1>
              Empowering Learners
              <span> Through Digital Skills.</span>
            </h1>

            <p>
              We believe practical computer education and digital
              knowledge can open new opportunities. Our focus is to
              help learners build confidence and develop skills for
              a technology-driven world.
            </p>

            <div className="srcs-about-hero-actions">

              <Link
                to="/courses"
                className="srcs-about-button"
              >
                Explore Our Courses
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="srcs-about-secondary-link"
              >
                Talk to Us
                <ArrowUpRight size={17} />
              </Link>

            </div>

            <div className="srcs-about-hero-note">
              <CheckCircle2 size={17} />
              Practical learning. Useful skills. Better understanding.
            </div>

          </div>

          {/* HERO IMAGE */}

          <div className="srcs-about-hero-visual srcs-about-hero-image">

            <img
              src="/centre.png"
              alt="SRCS Infotech computer training centre"
            />

          </div>

        </div>

      </section>

      {/* =====================================
          WHO WE ARE
      ===================================== */}

      <section
        id="who-we-are"
        className="srcs-about-intro"
      >

        <div className="srcs-about-container srcs-about-intro-grid">

          <div className="srcs-about-section-heading">

            <span className="srcs-about-label">
              WHO WE ARE
            </span>

            <h2>
              Learning Today.
              <span> Growing Tomorrow.</span>
            </h2>

            <div className="srcs-about-heading-line" />

          </div>

          <div className="srcs-about-intro-content">

            <div className="srcs-about-intro-text">

              <p>
                SRCS Infotech focuses on computer education and digital
                skill development. We aim to make technology easier to
                understand through clear explanations and practical learning.
              </p>

              <p>
                From basic computer knowledge to office applications,
                accounting tools, data analytics and programming, our
                learning areas cover a variety of digital skills.
              </p>

              <p>
                Our goal is to create a learning environment where students
                can explore technology, improve their understanding and
                develop confidence.
              </p>

            </div>

            <img
              src="/practical.jpeg"
              alt="Students learning in the SRCS Infotech computer lab"
              className="srcs-about-lab-image"
            />

            <span className="srcs-about-image-caption">
              A learning environment focused on practical computer education
            </span>

          </div>

        </div>

      </section>

      {/* =====================================
          OUR APPROACH
      ===================================== */}

      <section
        id="our-approach"
        className="srcs-about-approach"
      >

        <div className="srcs-about-container">

          <div className="srcs-about-heading-center">

            <span className="srcs-about-label">
              OUR APPROACH
            </span>

            <h2>
              Learning That Builds
              <span> Confidence.</span>
            </h2>

            <p>
              We focus on making computer education understandable,
              organised and connected with practical applications.
            </p>

          </div>

          <div className="srcs-about-approach-grid">

            {approach.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="srcs-about-approach-item"
                  key={item.number}
                >

                  <div className="srcs-about-approach-top">

                    <span className="srcs-about-approach-icon">
                      <Icon size={25} />
                    </span>

                    <span className="srcs-about-approach-number">
                      {item.number}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================
          LEARNING VALUES
      ===================================== */}

      <section className="srcs-about-values-section">

        <div className="srcs-about-container">

          <div
            id="learning-values"
            className="srcs-about-values-heading"
          >

            <span className="srcs-about-label">
              OUR LEARNING VALUES
            </span>

            <h2>
              What Guides
              <span> Our Learning.</span>
            </h2>

            <p>
              The principles that shape our approach to computer
              education and skill development.
            </p>

          </div>

          <div className="srcs-about-values-grid">

            {learningValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  className="srcs-about-value-card"
                  key={value.title}
                >

                  <div className="srcs-about-value-top">

                    <div className="srcs-about-value-icon">
                      <Icon size={25} />
                    </div>

                    <span className="srcs-about-value-number">
                      0{index + 1}
                    </span>

                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================
          FOUNDER SECTION
      ===================================== */}

      <section
        id="founder"
        className="srcs-about-founder"
      >

        <div className="srcs-about-container">

          <div className="srcs-about-founder-heading">

            <span className="srcs-about-label">
              THE FOUNDATION OF OUR JOURNEY
            </span>

            <h2>
              The Legacy Behind
              <span> The Journey.</span>
            </h2>

            <p>
              Remembering the vision that laid the foundation
              of SRCS Infotech.
            </p>

          </div>

          <div className="srcs-about-founder-card">

            {/* FOUNDER PHOTOGRAPH */}

            <div className="srcs-about-founder-photo">

              <img
                src="/Srcs%20founder%20pic%20.jpeg"
                alt="Founder of SRCS Infotech"
              />

              <span className="srcs-about-founder-photo-tag">
                THE FOUNDING VISION
              </span>

            </div>

            {/* FOUNDER MESSAGE */}

            <div className="srcs-about-founder-content">

              <span className="srcs-about-label">
                THE FOUNDING MESSAGE
              </span>

              <h3>
                A Message to the Youth.
              </h3>

              <div className="srcs-about-founder-letter">

                <p className="srcs-founder-greeting">
                  Dear Youth Generation,
                </p>

                <p>
                  We owe you thanks for the keen interest shown
                  towards SRCS Infotech PVT. Ltd. SRCS Infotech
                  PVT. Ltd. is registered under Govt. Of India (NCT)
                  for imparting computer education in India. SRCS
                  is one of the premier institute for Computer
                  Education. It has full time faculty members duly
                  qualified. Commitment of SRCS's faculty is
                  distinctly higher than visiting faculty.
                </p>

                <p>
                  SRCS does not say or promises but it does.
                  It is not pattering of rain or hail whether it is
                  sound that activated the Students. Perhaps SRCS
                  is like a deep river that moves with silent dignity
                  and not like a shallow river that is noisy. Be
                  profound and give wings to your dreams by
                  joining SRCS.
                </p>

                
<div className="srcs-founder-signature">

  <span>Sincerely,</span>

  <strong>Late Shri R. K. Gupta</strong>

  <span>Revered Founder, SRCS Infotech</span>

</div>


              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          DIRECTOR MESSAGE
      ===================================== */}

      <section
        id="directors-message"
        className="srcs-about-director"
      >

        <div className="srcs-about-container">

          <div className="srcs-about-director-card">

            {/* DIRECTOR PHOTO */}

            <div className="srcs-about-director-photo">

              <img
                src="/Director.png"
                alt="Mr. Mukesh Gupta, Director of Hartron Skill Centre"
              />

              <div className="srcs-director-frame">

                <span className="srcs-frame-corner top-left" />
                <span className="srcs-frame-corner top-right" />
                <span className="srcs-frame-corner bottom-left" />
                <span className="srcs-frame-corner bottom-right" />

                <span className="srcs-frame-side-line" />

                <span className="srcs-frame-emblem">
                  ✦
                </span>

              </div>

            </div>

            {/* DIRECTOR CONTENT */}

            <div className="srcs-about-director-content">

              <span className="srcs-about-label">
                A MESSAGE FROM OUR DIRECTOR
              </span>

              <h2>
                Your Career Journey
                <span> Starts With the Right Skills.</span>
              </h2>

              <p>
                At Hartron Skill Centre, we believe that the right
                education and practical skills can open doors to
                exciting career opportunities. Our aim is to provide
                students with a platform where they can explore
                suitable courses, develop their abilities and prepare
                for their professional future.
              </p>

              <p>
                Through our association with training partners like
                TechnoGlobe, students can explore industry-oriented
                and job-focused courses in emerging technology fields.
                We also aim to guide learners towards suitable career
                paths and placement opportunities.
              </p>

              <p>
                Our vision is to help every learner move forward with
                confidence, knowledge and the skills needed to pursue
                their career goals.
              </p>

              <div className="srcs-about-director-signature">

                <strong>Mr. Mukesh Gupta</strong>

                <span>Director, Hartron Skill Centre</span>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          OUR COMMITMENT
      ===================================== */}

      <section
        id="our-commitment"
        className="srcs-about-promise"
      >

        <div className="srcs-about-container">

          <div className="srcs-about-promise-card">

            <div className="srcs-about-promise-icon">
              <ShieldCheck size={36} />
            </div>

            <div className="srcs-about-promise-content">

              <span className="srcs-about-label">
                OUR COMMITMENT
              </span>

              <h2>
                Making Digital Learning More Accessible.
              </h2>

              <p>
                Our aim is to help learners understand technology,
                practise useful skills and take confident steps towards
                their learning goals.
              </p>

            </div>

            <Link
              to="/contact"
              className="srcs-about-button"
            >
              Get in Touch
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;
