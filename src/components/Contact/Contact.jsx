import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

import Reveal from "../Reveal/Reveal";

import "./Contact.css";

function Contact() {
  const form = useRef();

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    setSending(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("success");
      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">

        {/* ==========================================
            HEADER
        ========================================== */}

        <Reveal direction="up">
          <div className="section-header contact-header">

            <span className="section-label">
              Get In Touch
            </span>

            <h2 className="section-title">
              Let's connect and{" "}
              <span className="gradient-text">
                build something great.
              </span>
            </h2>

            <p className="section-description">
              I'm currently open to software development opportunities,
              internships, and collaborative projects. If you have an
              opportunity that matches my profile, I'd be happy to connect.
            </p>

          </div>
        </Reveal>


        {/* ==========================================
            CONTACT GRID
        ========================================== */}

        <div className="contact-grid">

          {/* ========================================
              LEFT SIDE
          ======================================== */}

          <Reveal direction="left">
            <div className="contact-info">

              <div className="contact-info-header">

                <span className="contact-mini-label">
                  Contact Information
                </span>

                <h3>
                  Let's talk.
                </h3>

                <p>
                  Whether you're a recruiter, hiring manager,
                  developer, or someone interested in working
                  together, feel free to reach out.
                </p>

              </div>


              {/* EMAIL */}

              <a
                href="mailto:rmj7184@gmail.com"
                className="contact-info-item"
              >
                <div className="contact-info-icon">
                  <FiMail />
                </div>

                <div>
                  <span>Email</span>

                  <strong>
                    rmj7184@gmail.com
                  </strong>
                </div>
              </a>


              {/* PHONE */}

              <a
                href="tel:+918411942625"
                className="contact-info-item"
              >
                <div className="contact-info-icon">
                  <FiPhone />
                </div>

                <div>
                  <span>Phone</span>

                  <strong>
                    +91 8411942625
                  </strong>
                </div>
              </a>


              {/* LOCATION */}

              <div className="contact-info-item">

                <div className="contact-info-icon">
                  <FiMapPin />
                </div>

                <div>
                  <span>Location</span>

                  <strong>
                    Pune, Maharashtra, India
                  </strong>
                </div>

              </div>


              {/* SOCIAL LINKS */}

              <div className="contact-socials">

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

              </div>

            </div>
          </Reveal>


          {/* ========================================
              FORM
          ======================================== */}

          <Reveal direction="right">
            <div className="contact-form-wrapper">

              <div className="contact-form-header">

                <span>
                  Send a Message
                </span>

                <p>
                  Have an opportunity or question?
                  Send me a message and I'll get back to you.
                </p>

              </div>


              <form
                ref={form}
                onSubmit={sendEmail}
                className="contact-form"
              >

                {/* NAME */}

                <div className="form-group">

                  <label htmlFor="name">
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />

                </div>


                {/* EMAIL */}

                <div className="form-group">

                  <label htmlFor="email">
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />

                </div>


                {/* SUBJECT */}

                <div className="form-group">

                  <label htmlFor="subject">
                    Subject
                  </label>

                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="Job opportunity, collaboration, etc."
                    required
                  />

                </div>


                {/* MESSAGE */}

                <div className="form-group">

                  <label htmlFor="message">
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    placeholder="Tell me about the opportunity or project..."
                    required
                  ></textarea>

                </div>


                {/* STATUS */}

                {status === "success" && (
                  <div className="form-status success">

                    <FiCheckCircle />

                    <span>
                      Message sent successfully!
                      I'll get back to you soon.
                    </span>

                  </div>
                )}

                {status === "error" && (
                  <div className="form-status error">

                    <FiAlertCircle />

                    <span>
                      Something went wrong.
                      Please try again.
                    </span>

                  </div>
                )}


                {/* SUBMIT */}

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={sending}
                >
                  {sending ? (
                    <>
                      <span className="button-spinner"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend />
                      Send Message
                    </>
                  )}
                </button>

              </form>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}

export default Contact;