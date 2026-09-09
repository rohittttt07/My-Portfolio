import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiBootstrap,
  SiTailwindcss,
  SiSpringboot,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiPython,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";

import {
  FaJava,
  FaDatabase,
  FaCode,
  FaRobot,
} from "react-icons/fa";

import { VscVscode } from "react-icons/vsc";

import Reveal from "../Reveal/Reveal";

import "./Skills.css";

function Skills() {
  const categories = [
    {
      title: "Frontend Development",
      description:
        "Building responsive and component-based web interfaces with modern frontend technologies.",
      icon: <FaCode />,
      skills: [
        {
          name: "React.js",
          icon: <SiReact />,
        },
        {
          name: "JavaScript",
          icon: <SiJavascript />,
        },
        {
          name: "HTML5",
          icon: <SiHtml5 />,
        },
        {
          name: "CSS3",
          icon: <FaCode />,
        },
        {
          name: "Bootstrap",
          icon: <SiBootstrap />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss />,
        },
      ],
    },

    {
      title: "Backend Development",
      description:
        "Developing backend applications, REST APIs, business logic, and server-side functionality.",
      icon: <FaJava />,
      skills: [
        {
          name: "Java",
          icon: <FaJava />,
        },
        {
          name: "Spring Boot",
          icon: <SiSpringboot />,
        },
        {
          name: "Node.js",
          icon: <SiNodedotjs />,
        },
        {
          name: "Express.js",
          icon: <SiExpress />,
        },
        {
          name: "REST APIs",
          icon: <FaCode />,
        },
        {
          name: "JWT",
          icon: <FaCode />,
        },
      ],
    },

    {
      title: "Databases",
      description:
        "Working with relational and NoSQL databases, queries, CRUD operations, and application integration.",
      icon: <FaDatabase />,
      skills: [
        {
          name: "MySQL",
          icon: <SiMysql />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb />,
        },
        {
          name: "SQL",
          icon: <FaDatabase />,
        },
        {
          name: "NoSQL",
          icon: <FaDatabase />,
        },
      ],
    },

    {
      title: "AI & Automation",
      description:
        "Exploring AI-powered document processing, OCR, NLP, and automation technologies.",
      icon: <FaRobot />,
      skills: [
        {
          name: "Python",
          icon: <SiPython />,
        },
        {
          name: "Tesseract OCR",
          icon: <FaRobot />,
        },
        {
          name: "OpenCV",
          icon: <FaRobot />,
        },
        {
          name: "NLP",
          icon: <FaRobot />,
        },
        {
          name: "spaCy",
          icon: <FaRobot />,
        },
        {
          name: "Regex",
          icon: <FaCode />,
        },
      ],
    },
  ];

  const tools = [
    {
      name: "Git",
      icon: <SiGit />,
    },
    {
      name: "GitHub",
      icon: <SiGithub />,
    },
    {
      name: "VS Code",
      icon: <VscVscode />,
    },
    {
      name: "Postman",
      icon: <SiPostman />,
    },
    {
      name: "IntelliJ IDEA",
      icon: <FaCode />,
    },
    {
      name: "Eclipse",
      icon: <FaCode />,
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="container">

        {/* Header */}

        <Reveal direction="up">
          <div className="section-header skills-header">

            <span className="section-label">
              Technical Skills
            </span>

            <h2 className="section-title">
              Technologies I{" "}
              <span className="gradient-text">
                work with.
              </span>
            </h2>

            <p className="section-description">
              A practical technical stack covering frontend,
              backend, databases, AI automation, and development
              tools.
            </p>

          </div>
        </Reveal>

        {/* Skill Categories */}

        <Reveal direction="up" stagger>
          <div className="skills-grid">

            {categories.map((category, index) => (
              <article
                className="skill-card"
                key={index}
              >

                <div className="skill-card-header">

                  <div className="skill-category-icon">
                    {category.icon}
                  </div>

                  <span className="skill-category-number">
                    0{index + 1}
                  </span>

                </div>

                <div className="skill-card-content">

                  <h3>
                    {category.title}
                  </h3>

                  <p>
                    {category.description}
                  </p>

                </div>

                <div className="skill-list">

                  {category.skills.map((skill, skillIndex) => (
                    <div
                      className="skill-item"
                      key={skillIndex}
                    >

                      <span className="skill-icon">
                        {skill.icon}
                      </span>

                      <span>
                        {skill.name}
                      </span>

                    </div>
                  ))}

                </div>

              </article>
            ))}

          </div>
        </Reveal>

        {/* Tools */}

        <Reveal direction="up" delay={150}>
          <div className="tools-wrapper">

            <div className="tools-title">
              Development Tools
            </div>

            <div className="tools-list">

              {tools.map((tool, index) => (
                <div
                  className="tool-item"
                  key={index}
                >

                  <span className="tool-icon">
                    {tool.icon}
                  </span>

                  <span>
                    {tool.name}
                  </span>

                </div>
              ))}

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default Skills;