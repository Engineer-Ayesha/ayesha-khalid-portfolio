import { Link, NavLink } from "react-router-dom";
import { Mail, ArrowUp } from "lucide-react";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              AY<span>.</span>
            </Link>

            <p>
              Frontend Developer & UX Designer creating thoughtful, responsive
              and meaningful digital experiences.
            </p>

            <button className="footer-top-btn" onClick={scrollToTop}>
              Back to top
              <ArrowUp size={16} />
            </button>
          </div>

          {/* NAVIGATION */}
          <div className="footer-navigation">
            <span className="footer-label">EXPLORE</span>

            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "footer-link active" : "footer-link"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive ? "footer-link active" : "footer-link"
              }
            >
              Work
            </NavLink>

            <NavLink
              to="/ux-case-studies"
              className={({ isActive }) =>
                isActive ? "footer-link active" : "footer-link"
              }
            >
              UX Case Studies
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "footer-link active" : "footer-link"
              }
            >
              About
            </NavLink>

            <NavLink
              to="/certificates"
              className={({ isActive }) =>
                isActive ? "footer-link active" : "footer-link"
              }
            >
              Certificates
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "footer-link active" : "footer-link"
              }
            >
              Contact
            </NavLink>
          </div>

          {/* CONNECT */}
          <div className="footer-connect">
            <span className="footer-label">LET'S CONNECT</span>

            <h3>
              Have an idea?
              <span>Let's build it.</span>
            </h3>

            <p>
              I'm always open to interesting projects, collaborations and new
              opportunities.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/Engineer-Ayesha"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="github-icon"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.85 10.91.58.11.79-.25.79-.55v-2.01c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.04.77 2.1v3.11c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/engineer-ayesha-4b93683a6"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="linkedin-icon"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="2"
                    fill="currentColor"
                  />
                  <circle cx="8" cy="8" r="1.2" fill="var(--bg-primary)" />
                  <path
                    fill="var(--bg-primary)"
                    d="M6.8 10.2h2.4v7H6.8v-7Zm3.8 0H13v.96h.03c.39-.68 1.34-1.4 2.76-1.4 2.95 0 3.49 1.83 3.49 4.21v3.23h-2.4v-2.87c0-.69-.01-1.58-.96-1.58-.96 0-1.11.75-1.11 1.53v2.92h-2.4v-7Z"
                  />
                </svg>
              </a>
              <a
                href="mailto:engineerayeshakhalid@gmail.com"
                aria-label="Email"
                className="email-icon"
              >
                <Mail size={19} />
              </a>

              <a
                href="https://wa.me/923021114882"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="whatsapp-icon"
              >
                <a
                  href="https://wa.me/923021114882"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="whatsapp-icon"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.52 0 .19 5.33.19 11.88c0 2.09.55 4.13 1.59 5.92L.09 24l6.34-1.66a11.87 11.87 0 0 0 5.64 1.43h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.18-1.24-6.16-3.44-8.41ZM12.08 21.77h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.67-.23-.38a9.86 9.86 0 0 1-1.51-5.24C2.18 6.45 6.61 2.02 12.07 2.02a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.46-4.43 9.89-9.87 9.89Zm5.42-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
                    />
                  </svg>
                </a>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>© 2026 Ayesha. All rights reserved.</p>

          <p className="footer-built">Designed & built with intention.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
