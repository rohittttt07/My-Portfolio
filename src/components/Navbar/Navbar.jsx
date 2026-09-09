import { useEffect, useState } from "react";

import {
  FiMenu,
  FiX,
  FiGithub,
  FiLinkedin,
  FiDownload,
  FiSun,
  FiMoon,
} from "react-icons/fi";

import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      return savedTheme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setDarkMode((previous) => !previous);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* =================================
            LOGO
        ================================= */}

        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="Rohit Jagtap Home"
        >
          <span className="navbar-logo-mark">
            <img src="/logo.png" alt="RJ Logo" />
          </span>

          <div className="navbar-logo-text">
            <strong>Rohit Jagtap</strong>
            <small>Full-Stack Developer</small>
          </div>
        </a>


        {/* =================================
            NAVIGATION
        ================================= */}

        <nav
          className={`navbar-links ${
            menuOpen ? "active" : ""
          }`}
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>

          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>

          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>

          <a href="#education" onClick={closeMenu}>
            Education
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>


          {/* Mobile Resume */}

          <a
            href="/Rohit-Mahendra-Jagtap-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="mobile-resume-link"
            onClick={closeMenu}
          >
            <FiDownload />
            View Resume
          </a>


          {/* Mobile Socials */}

          <div className="mobile-socials">

            <a
              href="https://github.com/rohittttt07"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/rohit-jagtap-a9b8452a5"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>

          </div>
        </nav>


        {/* =================================
            DESKTOP ACTIONS
        ================================= */}

        <div className="navbar-actions">

          {/* Theme Toggle */}

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>


          {/* GitHub */}

          <a
            href="https://github.com/rohittttt07"
            target="_blank"
            rel="noreferrer"
            className="navbar-social"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>


          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/rohit-jagtap-a9b8452a5"
            target="_blank"
            rel="noreferrer"
            className="navbar-social"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>


          {/* Resume */}

          <a
            href="/Rohit-Mahendra-Jagtap-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="navbar-resume"
          >
            <FiDownload />
            Resume
          </a>

        </div>


        {/* =================================
            MOBILE ACTIONS
        ================================= */}

        <div className="mobile-navbar-actions">

          {/* Mobile Theme Toggle */}

          <button
            type="button"
            className="mobile-theme-toggle"
            onClick={toggleTheme}
            aria-label={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>


          {/* Mobile Menu Button */}

          <button
            type="button"
            className="menu-button"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;