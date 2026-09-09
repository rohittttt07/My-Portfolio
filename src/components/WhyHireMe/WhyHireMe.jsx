import {
  FiCode,
  FiLayers,
  FiTarget,
  FiTrendingUp,
  FiArrowUpRight,
} from "react-icons/fi";

import Reveal from "../Reveal/Reveal";

import "./WhyHireMe.css";

function WhyHireMe() {
  const strengths = [
    {
      number: "01",
      icon: <FiCode />,
      title: "Strong Full-Stack Foundation",
      description:
        "I have a strong foundation in Java, Spring Boot, React.js, Node.js, REST APIs, and databases, allowing me to understand and contribute across different parts of a web application.",
    },

    {
      number: "02",
      icon: <FiLayers />,
      title: "Practical Project Experience",
      description:
        "I have built real-world projects such as an AI-powered business document automation system and DailyScope, applying frontend, backend, API, database, and automation concepts.",
    },

    {
      number: "03",
      icon: <FiTarget />,
      title: "Problem-Solving Mindset",
      description:
        "I focus on understanding the problem before implementing a solution. I enjoy debugging issues, improving existing functionality, and finding practical approaches to development challenges.",
    },

    {
      number: "04",
      icon: <FiTrendingUp />,
      title: "Continuous Learning",
      description:
        "I continuously improve my technical skills by learning modern frameworks, development tools, AI technologies, and better software development practices.",
    },
  ];

  return (
    <section
      className="why-hire-section"
      id="why-hire-me"
    >
      <div className="container">

        <div className="why-hire-layout">

          {/* =================================
              LEFT CONTENT
          ================================= */}

          <Reveal direction="left">
            <div className="why-hire-intro">

              <span className="section-label">
                Why Hire Me
              </span>

              <h2 className="section-title">
                A developer who focuses on{" "}
                <span className="gradient-text">
                  learning and delivering.
                </span>
              </h2>

              <p className="why-hire-description">
                As a Computer Science and Engineering student,
                I bring a combination of academic knowledge,
                practical project experience, and a strong
                willingness to learn.
              </p>

              <p className="why-hire-description">
                I enjoy building applications, solving technical
                problems, working with different technologies,
                and turning requirements into practical software
                solutions.
              </p>

              <a
                href="#contact"
                className="why-hire-link"
              >
                Let's connect

                <FiArrowUpRight />
              </a>

            </div>
          </Reveal>


          {/* =================================
              STRENGTHS
          ================================= */}

          <Reveal direction="right" stagger>
            <div className="why-hire-grid">

              {strengths.map((strength) => (
                <article
                  className="why-hire-card"
                  key={strength.number}
                >

                  <div className="why-hire-card-top">

                    <span className="why-hire-number">
                      {strength.number}
                    </span>

                    <div className="why-hire-icon">
                      {strength.icon}
                    </div>

                  </div>

                  <div className="why-hire-card-content">

                    <h3>
                      {strength.title}
                    </h3>

                    <p>
                      {strength.description}
                    </p>

                  </div>

                  <div className="why-hire-line"></div>

                </article>
              ))}

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}

export default WhyHireMe;