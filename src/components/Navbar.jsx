import { useState } from "react";
import { FiMenu, FiX, FiFileText } from "react-icons/fi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
      <a href="/" className="navbar-brand" onClick={closeMenu}>
          <div className="navbar-logo">
            <FiFileText />
          </div>

          <div className="navbar-brand-text">
            <strong>ResumeAI</strong>
            <span>AI Resume Builder</span>
          </div>
        </a>

        <nav
          className={`navbar-nav ${
            menuOpen ? "navbar-nav-open" : ""
          }`}
        >
         <a href="/" onClick={closeMenu}>
  Home
</a>

          <a href="#features" onClick={closeMenu}>
            Features
          </a>

          <a href="#templates" onClick={closeMenu}>
            Templates
          </a>

          <a href="#how-it-works" onClick={closeMenu}>
            How It Works
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <div className="navbar-mobile-actions">
            <a href="/login" className="navbar-login">
              Sign In
            </a>

            <a href="/register" className="navbar-cta">
              Create Resume
            </a>
          </div>
        </nav>

        <div className="navbar-actions">
          <a href="/login" className="navbar-login">
            Sign In
          </a>

          <a href="/register" className="navbar-cta">
            Create Resume
          </a>
        </div>

        <button
          type="button"
          className="navbar-menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;