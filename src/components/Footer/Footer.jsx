import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUp,
  FiArrowUpRight,
} from "react-icons/fi";

import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">

        {/* ==========================================
            MAIN FOOTER
        ========================================== */}

        <div className="footer-main">

          {/* ========================================
              BRAND
          ======================================== */}

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
            >
              <span>RJ</span>

              Rohit Jagtap
            </a>

            <p>
              Full-Stack Developer building responsive web
              applications, backend systems, and
              AI-powered automation solutions.
            </p>

            <a
              href="mailto:rmj7184@gmail.com"
              className="footer-email"
            >
              <FiMail />

              <span>
                rmj7184@gmail.com
              </span>

              <FiArrowUpRight />
            </a>

          </div>


          {/* ========================================
              QUICK LINKS
          ======================================== */}

          <div className="footer-column">

            <h4>
              Quick Links
            </h4>

            <nav>

              <a href="#home">
                Home
              </a>

              <a href="#about">
                About
              </a>

              <a href="#skills">
                Skills
              </a>

              <a href="#experience">
                Experience
              </a>

              <a href="#projects">
                Projects
              </a>

              <a href="#education">
                Education
              </a>

              <a href="#contact">
                Contact
              </a>

            </nav>

          </div>


          {/* ========================================
              SERVICES
          ======================================== */}

          <div className="footer-column">

            <h4>
              Services
            </h4>

            <nav>

              <a href="#services">
                Full-Stack Development
              </a>

              <a href="#services">
                React.js Development
              </a>

              <a href="#services">
                Backend & APIs
              </a>

              <a href="#services">
                AI & Automation
              </a>

            </nav>

          </div>


          {/* ========================================
              CONNECT
          ======================================== */}

          <div className="footer-column">

            <h4>
              Connect
            </h4>

            <nav>

              <a
                href="https://github.com/rohittttt07"
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub />

                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rohit-jagtap-a9b8452a5"
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin />

                LinkedIn
              </a>

              <a
                href="mailto:rmj7184@gmail.com"
              >
                <FiMail />

                Email Me
              </a>

            </nav>

          </div>

        </div>


        {/* ==========================================
            FOOTER BOTTOM
        ========================================== */}

        <div className="footer-bottom">

          <p>
            © {currentYear} Rohit Jagtap. All rights
            reserved.
          </p>

          <div className="footer-bottom-right">

            <span>
              Built with React.js
            </span>

            <button
              className="back-to-top"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              aria-label="Back to top"
            >
              <FiArrowUp />
            </button>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;