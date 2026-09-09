import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

import Reveal from "../Reveal/Reveal";

import "./Experience.css";

function Experience() {
  const experiences = [
    {
      type: "Internship",
      title: "Robotic Process Automation, AWS Intern & Web Development",
      company: "ProAzure Software Solutions Pvt. Ltd.",
      duration: "Internship",
      location: "India",
      description:
        "Worked on automation concepts and cloud-based technologies while gaining practical exposure to software development workflows and AWS services.",
      responsibilities: [
        "Worked with robotic process automation concepts",
        "Explored AWS cloud services and deployment workflows",
        "Developed an understanding of automation-based solutions",
        "Worked with development tools and software engineering practices",
      ],
      technologies: ["RPA", "AWS", "Cloud Computing", "Automation"],
    },

    {
      type: "Virtual Internship",
      title: "Java Full Stack Development Intern",
      company: "AICTE & Eduskill",
      duration: "Internship",
      location: "Virtual",
      description:
        "Completed a Java Full Stack Development virtual internship through AICTE & Eduskill, gaining practical exposure to frontend and backend development and building an understanding of full-stack application development.",
      responsibilities: [
        "Worked with Java for application development",
        "Learned and applied Spring Boot backend development",
        "Worked with HTML, CSS, and JavaScript for frontend development",
        "Developed understanding of full-stack application architecture",
        "Practiced frontend and backend integration",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "HTML",
        "CSS",
        "JavaScript",
        "Full Stack Development",
      ],
    },

    {
      type: "Internship",
      title: "Android Development Intern",
      company: "IntersElite Software LTD",
      duration: "Internship",
      location: "India",
      description:
        "Gained practical experience in Android application development and worked with the fundamentals of mobile application design and development.",
      responsibilities: [
        "Worked on Android application development concepts",
        "Built and tested mobile application interfaces",
        "Worked with application components and user interactions",
        "Learned mobile development workflows and debugging",
      ],
      technologies: [
        "Android",
        "Java",
        "Mobile Development",
        "UI Development",
      ],
    },
  ];

  return (
    <section className="experience-section" id="experience">
      <div className="container">

        {/* Header */}

        <Reveal direction="up">
          <div className="section-header experience-header">

            <span className="section-label">
              Experience
            </span>

            <h2 className="section-title">
              Practical experience that{" "}
              <span className="gradient-text">
                builds confidence.
              </span>
            </h2>

            <p className="section-description">
              My internship experiences have helped me gain
              practical exposure to software development,
              automation, cloud technologies, and application
              development.
            </p>

          </div>
        </Reveal>

        {/* Experience Timeline */}

        <Reveal direction="up" stagger>
          <div className="experience-timeline">

            {experiences.map((experience, index) => (
              <article
                className="experience-card"
                key={experience.title}
              >

                {/* Timeline */}

                <div className="experience-marker">

                  <div className="experience-marker-icon">
                    <FiBriefcase />
                  </div>

                  {index < experiences.length - 1 && (
                    <span className="experience-line"></span>
                  )}

                </div>

                {/* Main Content */}

                <div className="experience-content">

                  {/* Top */}

                  <div className="experience-top">

                    <div>

                      <span className="experience-type">
                        {experience.type}
                      </span>

                      <h3>
                        {experience.title}
                      </h3>

                      <h4>
                        {experience.company}
                      </h4>

                    </div>

                    <div className="experience-index">
                      0{index + 1}
                    </div>

                  </div>

                  {/* Meta */}

                  <div className="experience-meta">

                    <span>
                      <FiCalendar />
                      {experience.duration}
                    </span>

                    <span>
                      <FiMapPin />
                      {experience.location}
                    </span>

                  </div>

                  {/* Description */}

                  <p className="experience-description">
                    {experience.description}
                  </p>

                  {/* Responsibilities */}

                  <div className="experience-details">

                    <h5>
                      Key Responsibilities
                    </h5>

                    <ul>

                      {experience.responsibilities.map(
                        (responsibility, responsibilityIndex) => (
                          <li
                            key={`${experience.title}-responsibility-${responsibilityIndex}`}
                          >
                            <span></span>
                            {responsibility}
                          </li>
                        )
                      )}

                    </ul>

                  </div>

                  {/* Technologies */}

                  <div className="experience-technologies">

                    {experience.technologies.map(
                      (technology) => (
                        <span
                          key={`${experience.title}-${technology}`}
                          className="experience-tech"
                        >
                          {technology}
                        </span>
                      )
                    )}

                  </div>

                  {/* Footer */}

                  <div className="experience-footer">

                    <span>
                      Professional Experience
                    </span>

                    <FiArrowUpRight />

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

export default Experience;