import {
  FiArrowUp,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "Templates", href: "#templates" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

const accountLinks = [
  { label: "Sign In", href: "/login" },
  { label: "Create Resume", href: "/register" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <footer className="resume-footer">
      <div className="resume-footer-container">
        <div className="resume-footer-main">
          <div className="resume-footer-brand">
            <a href="#home" className="resume-footer-logo">
              <div className="resume-footer-logo-icon">
                <FiFileText />
              </div>

              <div>
                <strong>ResumeAI</strong>
                <span>AI Resume Builder</span>
              </div>
            </a>

            <p>
              Build professional resumes with modern templates,
              real-time preview, and simple customization.
            </p>

            <div className="resume-footer-socials">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>

              <a
                href="mailto:hello@resumeai.com"
                aria-label="Email"
              >
                <FiMail />
              </a>
            </div>
          </div>

          <div className="resume-footer-links">
            <div className="resume-footer-column">
              <h3>Product</h3>

              {productLinks.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>

            <div className="resume-footer-column">
              <h3>Account</h3>

              {accountLinks.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="resume-footer-bottom">
          <p>
            © 2026 ResumeAI. All rights reserved.
          </p>

          <button
            type="button"
            className="resume-footer-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            Back to top
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;