import { useState } from "react";

import {
  FiGithub,
  FiExternalLink,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
} from "react-icons/fi";

import {
  SiReact,
  SiSpringboot,
  SiMysql,
  SiPython,
  SiOpencv,
  SiJavascript,
} from "react-icons/si";

import Reveal from "../Reveal/Reveal";

import "./Projects.css";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  const projects = [
    {
      id: "docauto",

      number: "01",

      title: "AI-Powered Business Document Automation",

      category: "AI • OCR • Full-Stack",

      description:
        "A document automation platform designed to extract, process, validate, and manage business documents such as invoices using OCR, NLP, and backend automation.",

      longDescription:
        "The system automates document ingestion and invoice processing by extracting information from uploaded documents, validating the extracted data, detecting duplicate records, and storing structured information for further processing.",

      technologies: [
        {
          name: "React.js",
          icon: <SiReact />,
        },
        {
          name: "Spring Boot",
          icon: <SiSpringboot />,
        },
        {
          name: "MySQL",
          icon: <SiMysql />,
        },
        {
          name: "Python",
          icon: <SiPython />,
        },
        {
          name: "OpenCV",
          icon: <SiOpencv />,
        },
      ],

      features: [
        "Invoice document upload",
        "OCR-based text extraction",
        "Document insights",
        "Invoice validation",
        "Duplicate detection",
        "Saved invoice records",
      ],

      image: "/projects/docauto/docauto-dashboard.png",

      screenshots: [
        {
          title: "Dashboard",
          image: "/projects/docauto/docauto-dashboard.png",
        },
        {
          title: "Create Account",
          image: "/projects/docauto/docauto-create-account.png",
        },
        {
          title: "Sign In",
          image: "/projects/docauto/docauto-sign-in.png",
        },
        {
          title: "Upload Invoice",
          image: "/projects/docauto/docauto-upload-invoice.png",
        },
        {
          title: "Document Insights",
          image: "/projects/docauto/docauto-document-insights.png",
        },
        {
          title: "Invoice Ledger",
          image: "/projects/docauto/docauto-invoice-ledger.png",
        },
      ],

      github: "#",

      //   demo: "#",
    },

    {
      id: "dailyscope",

      number: "02",

      title: "DailyScope",

      category: "React • News • REST API",

      description:
        "A responsive real-time news application that allows users to explore news by category, search for articles, and save interesting stories as favorites.",

      longDescription:
        "DailyScope provides a centralized interface for browsing current news across multiple categories. The application includes category navigation, search functionality, favorites, responsive layouts, and API-based news fetching.",

      technologies: [
        {
          name: "React.js",
          icon: <SiReact />,
        },
        {
          name: "JavaScript",
          icon: <SiJavascript />,
        },
        {
          name: "REST API",
          icon: "API",
        },
      ],

      features: [
        "Category-wise news",
        "News search",
        "Favorites functionality",
        "Responsive UI",
        "REST API integration",
        "Dark mode interface",
      ],

      image: "/projects/dailyscope/dailyscope-business.png",

      screenshots: [
        {
          title: "Business News",
          image: "/projects/dailyscope/dailyscope-business.png",
        },
        {
          title: "General News",
          image: "/projects/dailyscope/dailyscope-general.png",
        },
        {
          title: "Maharashtra News",
          image: "/projects/dailyscope/dailyscope-maharashtra.png",
        },
        {
          title: "Science News",
          image: "/projects/dailyscope/dailyscope-science.png",
        },
        {
          title: "Search",
          image: "/projects/dailyscope/dailyscope-search.png",
        },
        {
          title: "Favorites",
          image: "/projects/dailyscope/dailyscope-favorites.png",
        },
      ],

      github: "#",

      //   demo: "#",
    },
  ];

  const openGallery = (project) => {
    setSelectedProject(project);
    setSelectedImage(0);
  };

  const closeGallery = () => {
    setSelectedProject(null);
    setSelectedImage(0);
  };

  const nextImage = () => {
    if (!selectedProject) return;

    setSelectedImage((current) =>
      current === selectedProject.screenshots.length - 1
        ? 0
        : current + 1
    );
  };

  const previousImage = () => {
    if (!selectedProject) return;

    setSelectedImage((current) =>
      current === 0
        ? selectedProject.screenshots.length - 1
        : current - 1
    );
  };

  return (
    <>
      <section className="projects-section" id="projects">
        <div className="container">

          {/* =================================
              HEADER
          ================================= */}

          <Reveal direction="up">
            <div className="section-header projects-header">

              <span className="section-label">
                Featured Projects
              </span>

              <h2 className="section-title">
                Projects that{" "}
                <span className="gradient-text">
                  solve real problems.
                </span>
              </h2>

              <p className="section-description">
                A selection of applications I've built using
                modern frontend, backend, database, and
                automation technologies.
              </p>

            </div>
          </Reveal>

          {/* =================================
              PROJECTS
          ================================= */}

          <Reveal direction="up" stagger>
            <div className="projects-list">

              {projects.map((project) => (

                <article
                  className="project-card"
                  key={project.id}
                >

                  {/* IMAGE */}

                  <div className="project-image-wrapper">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                    />

                    <div className="project-image-overlay">

                      <button
                        className="project-gallery-button"
                        onClick={() => openGallery(project)}
                      >
                        <FiMaximize2 />

                        View Screenshots
                      </button>

                    </div>

                    <span className="project-number">
                      {project.number}
                    </span>

                  </div>

                  {/* CONTENT */}

                  <div className="project-content">

                    <div className="project-category">
                      {project.category}
                    </div>

                    <h3>
                      {project.title}
                    </h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    {/* FEATURES */}

                    <div className="project-features">

                      {project.features.map(
                        (feature, index) => (

                          <span
                            key={index}
                            className="project-feature"
                          >
                            ✓ {feature}
                          </span>

                        )
                      )}

                    </div>

                    {/* TECHNOLOGIES */}

                    <div className="project-technologies">

                      {project.technologies.map(
                        (technology, index) => (

                          <span
                            className="project-tech"
                            key={index}
                          >

                            <span className="project-tech-icon">
                              {typeof technology.icon === "string"
                                ? technology.icon
                                : technology.icon}
                            </span>

                            {technology.name}

                          </span>

                        )
                      )}

                    </div>

                    {/* ACTIONS */}

                    <div className="project-actions">

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="project-button project-button-outline"
                      >
                        <FiGithub />

                        GitHub

                      </a>

                      {/* <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="project-button project-button-primary"
                      >
                        <FiExternalLink />

                        Live Demo

                      </a> */}

                      <button
                        className="project-button project-button-gallery"
                        onClick={() => openGallery(project)}
                      >
                        <FiMaximize2 />

                        Screenshots

                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>
          </Reveal>

        </div>
      </section>

      {/* ==========================================
          SCREENSHOT MODAL
      ========================================== */}

      {selectedProject && (

        <div
          className="project-modal"
          onClick={closeGallery}
        >

          <div
            className="project-modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            {/* HEADER */}

            <div className="project-modal-header">

              <div>

                <span>
                  Project Screenshots
                </span>

                <h3>
                  {selectedProject.title}
                </h3>

              </div>

              <button
                className="project-modal-close"
                onClick={closeGallery}
                aria-label="Close gallery"
              >
                <FiX />
              </button>

            </div>

            {/* IMAGE */}

            <div className="project-modal-image-wrapper">

              <img
                src={
                  selectedProject.screenshots[
                    selectedImage
                  ].image
                }
                alt={
                  selectedProject.screenshots[
                    selectedImage
                  ].title
                }
                className="project-modal-image"
              />

              {/* PREVIOUS */}

              <button
                className="project-modal-arrow project-modal-prev"
                onClick={previousImage}
                aria-label="Previous screenshot"
              >
                <FiChevronLeft />
              </button>

              {/* NEXT */}

              <button
                className="project-modal-arrow project-modal-next"
                onClick={nextImage}
                aria-label="Next screenshot"
              >
                <FiChevronRight />
              </button>

            </div>

            {/* IMAGE TITLE */}

            <div className="project-modal-caption">

              <div>

                <strong>
                  {
                    selectedProject.screenshots[
                      selectedImage
                    ].title
                  }
                </strong>

                <span>
                  {selectedImage + 1} /{" "}
                  {selectedProject.screenshots.length}
                </span>

              </div>

            </div>

            {/* THUMBNAILS */}

            <div className="project-thumbnails">

              {selectedProject.screenshots.map(
                (screenshot, index) => (

                  <button
                    key={index}
                    className={`project-thumbnail ${
                      selectedImage === index
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedImage(index)
                    }
                  >

                    <img
                      src={screenshot.image}
                      alt={screenshot.title}
                    />

                    <span>
                      {screenshot.title}
                    </span>

                  </button>

                )
              )}

            </div>

          </div>

        </div>

      )}
    </>
  );
}

export default Projects;