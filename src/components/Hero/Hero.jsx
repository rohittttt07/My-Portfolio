import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        {/* =================================
            HERO CONTENT
        ================================= */}

        <div className="hero-content">

          <div className="hero-label">
            <span className="hero-label-dot"></span>
            Open to Software Development Opportunities
          </div>

          <p className="hero-intro">
            Hello, I'm
          </p>

          <h1>
            Rohit{" "}
            <span>Jagtap</span>
          </h1>

          <h2>
            Full-Stack Developer
            <span className="hero-divider">|</span>
            Software Developer
          </h2>

          <p className="hero-description">
            Computer Science and Engineering graduate focused on
            building responsive web applications, REST APIs,
            backend systems, and practical software solutions
            using modern technologies.
          </p>

          {/* Tech Stack */}

          <div className="hero-tech-stack">

            <span>React.js</span>
            <span>Java</span>
            <span>Spring Boot</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MySQL</span>
            <span>MongoDB</span>

          </div>

          {/* Buttons */}

          <div className="hero-buttons">

            <a
              href="/Rohit-Mahendra-Jagtap-Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              <FiDownload />
              View Resume
            </a>

            <a
              href="#projects"
              className="secondary-button"
            >
              View Projects
              <FiArrowUpRight />
            </a>

          </div>

          {/* Social Links */}

          <div className="hero-socials">

            <a
              href="https://github.com/rohittttt07"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/rohit-jagtap-a9b8452a5"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:rmj7184@gmail.com"
              aria-label="Email"
            >
              <FiMail />
              <span>Email</span>
            </a>

          </div>

        </div>

        {/* =================================
            PROFILE AREA
        ================================= */}

        <div className="hero-profile-area">

          <div className="hero-profile-background"></div>

          {/* Profile Card */}

          <div className="hero-profile-card">

            <div className="hero-profile-image-wrapper">

              <img
                src="/profile/rohit-profile.png"
                alt="Rohit Jagtap - Full-Stack Developer"
                className="hero-profile-image"
              />

            </div>

            <div className="hero-profile-info">

              <h3>
                Rohit Jagtap
              </h3>

              <p>
                Full-Stack Developer
              </p>

              <div className="hero-location">
                <FiMapPin />
                <span>
                  Pune, Maharashtra, India
                </span>
              </div>

            </div>

          </div>

          {/* Floating Skill Card */}

          <div className="hero-floating-card hero-floating-one">

            <span className="floating-icon">
              &lt;/&gt;
            </span>

            <div>
              <strong>
                Full-Stack
              </strong>

              <small>
                Development
              </small>
            </div>

          </div>

          {/* Floating Status Card */}

          <div className="hero-floating-card hero-floating-two">

            <span className="status-check">
              ✓
            </span>

            <div>
              <strong>
                Available
              </strong>

              <small>
                For Opportunities
              </small>
            </div>

          </div>

        </div>

      </div>

      {/* Scroll Indicator */}

      <a
        href="#about"
        className="hero-scroll"
        aria-label="Scroll to About section"
      >
        <span>
          Scroll to explore
        </span>

        <div className="hero-scroll-line"></div>
      </a>

    </section>
  );
}

export default Hero;