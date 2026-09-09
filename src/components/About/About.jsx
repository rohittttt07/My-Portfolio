import {
  FiCode,
  FiDatabase,
  FiServer,
  FiCpu,
  FiCheckCircle,
} from "react-icons/fi";

import Reveal from "../Reveal/Reveal";

import "./About.css";

function About() {
  const highlights = [
    {
      icon: <FiCode />,
      title: "Frontend Development",
      description:
        "Building responsive and reusable user interfaces using React.js, JavaScript, HTML5, CSS3, Bootstrap, and Tailwind CSS.",
    },
    {
      icon: <FiServer />,
      title: "Backend Development",
      description:
        "Developing REST APIs, backend services, authentication, and application logic using Java, Spring Boot, Node.js, and Express.js.",
    },
    {
      icon: <FiDatabase />,
      title: "Database Management",
      description:
        "Working with SQL and NoSQL databases including MySQL and MongoDB for application data storage and integration.",
    },
    {
      icon: <FiCpu />,
      title: "AI & Automation",
      description:
        "Exploring OCR, NLP, computer vision, and AI-powered automation to solve practical document-processing problems.",
    },
  ];

  const qualities = [
    "Strong problem-solving approach",
    "Full-stack development knowledge",
    "Hands-on project experience",
    "Continuous learning mindset",
    "Clean and maintainable code",
    "Team-oriented development",
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">

        {/* =================================
            HEADER
        ================================= */}

        <Reveal direction="up">
          <div className="section-header about-header">

            <span className="section-label">
              About Me
            </span>

            <h2 className="section-title">
              Building software with{" "}
              <span className="gradient-text">
                purpose.
              </span>
            </h2>

            <p className="section-description">
              A Computer Science and Engineering graduate passionate
              about software development, full-stack applications,
              and practical technology solutions.
            </p>

          </div>
        </Reveal>

        {/* =================================
            MAIN CONTENT
        ================================= */}

        <div className="about-main">

          {/* Left */}

          <Reveal direction="left">
            <div className="about-content">

              <p>
                I am a Computer Science and Engineering graduate with
                a strong interest in{" "}
                <strong>
                  full-stack web development and software engineering.
                </strong>
                {" "}
                I enjoy building applications that combine clean
                interfaces, reliable backend systems, APIs, and
                databases.
              </p>

              <p>
                I have hands-on experience working with technologies
                such as{" "}
                <strong>
                  React.js, Java, Spring Boot, Node.js, Express.js,
                  JavaScript, MySQL, MongoDB, Python, Git, and GitHub.
                </strong>
                {" "}
                I also have experience exploring AI-powered document
                processing using OCR, NLP, and computer vision.
              </p>

              <p>
                My development approach focuses on understanding the
                problem first, selecting an appropriate technology,
                writing maintainable code, and continuously improving
                the final solution.
              </p>

              {/* Qualities */}

              <div className="about-qualities">

                {qualities.map((quality, index) => (
                  <div
                    className="about-quality"
                    key={index}
                  >
                    <FiCheckCircle />

                    <span>
                      {quality}
                    </span>
                  </div>
                ))}

              </div>

            </div>
          </Reveal>

          {/* Right */}

          <div className="about-highlights">

            {highlights.map((item, index) => (
              <Reveal
                key={index}
                direction="right"
                delay={index * 120}
              >
                <article className="about-card">

                  <div className="about-card-icon">
                    {item.icon}
                  </div>

                  <div className="about-card-content">

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.description}
                    </p>

                  </div>

                </article>
              </Reveal>
            ))}

          </div>

        </div>

        {/* =================================
            CAREER STATEMENT
        ================================= */}

        <Reveal direction="up" delay={150}>
          <div className="about-career">

            <div className="about-career-icon">
              <FiCode />
            </div>

            <div>

              <span>
                Career Objective
              </span>

              <p>
                To start my career as a Software / Full-Stack
                Developer where I can apply my technical skills,
                contribute to real-world projects, and continue
                growing as a software professional.
              </p>

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default About;