import {
  FiBookOpen,
  FiCalendar,
  FiMapPin,
  FiAward,
} from "react-icons/fi";

import Reveal from "../Reveal/Reveal";

import "./Education.css";

function Education() {
  const education = [
    {
      number: "01",
      degree: "B.Tech in Computer Science & Engineering",
      institution: "JSPM University, Pune",
      duration: "2023 – 2026",
      type: "Bachelor's Degree",
      description:
        "Currently pursuing a Bachelor of Technology in Computer Science and Engineering, with a focus on software development, web technologies, databases, and modern application development.",
      highlights: [
        "Computer Science & Engineering",
        "Software Development",
        "Web Technologies",
        "Database Management",
      ],
      current: true,
    },
    {
      number: "02",
      degree: "Diploma in Computer Engineering",
      institution: "SVPM Institute of Technology and Engineering",
      duration: "2020 – 2023",
      type: "Diploma",
      description:
        "Completed a Diploma in Computer Engineering with a strong foundation in programming, computer fundamentals, databases, and software development.",
      highlights: [
        "Computer Engineering",
        "Programming Fundamentals",
        "Database Concepts",
        "Web Development",
      ],
      current: false,
    },
  ];

  return (
    <section className="education-section" id="education">
      <div className="container">

        {/* Header */}

        <Reveal direction="up">
          <div className="section-header education-header">

            <span className="section-label">
              Education
            </span>

            <h2 className="section-title">
              Building my foundation in{" "}
              <span className="gradient-text">
                computer science.
              </span>
            </h2>

            <p className="section-description">
              My academic journey has helped me build a strong
              foundation in computer science, programming, and
              software development.
            </p>

          </div>
        </Reveal>

        {/* Education Timeline */}

        <Reveal direction="up" stagger>
          <div className="education-timeline">

            <div className="education-line"></div>

            {education.map((item) => (
              <article
                className={`education-card ${
                  item.current ? "education-current" : ""
                }`}
                key={item.number}
              >

                {/* Timeline Marker */}

                <div className="education-marker">

                  <span>
                    {item.number}
                  </span>

                </div>

                {/* Card */}

                <div className="education-card-inner">

                  {/* Top */}

                  <div className="education-top">

                    <div className="education-icon">
                      <FiBookOpen />
                    </div>

                    {item.current && (
                      <span className="education-status">
                        Currently Pursuing
                      </span>
                    )}

                  </div>

                  {/* Content */}

                  <div className="education-content">

                    <span className="education-type">
                      {item.type}
                    </span>

                    <h3>
                      {item.degree}
                    </h3>

                    <div className="education-meta">

                      <span>
                        <FiMapPin />
                        {item.institution}
                      </span>

                      <span>
                        <FiCalendar />
                        {item.duration}
                      </span>

                    </div>

                    <p>
                      {item.description}
                    </p>

                    {/* Highlights */}

                    <div className="education-highlights">

                      {item.highlights.map(
                        (highlight, index) => (
                          <span key={index}>
                            <FiAward />
                            {highlight}
                          </span>
                        )
                      )}

                    </div>

                  </div>

                </div>

              </article>
            ))}

          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default Education;