import {
  FiArrowRight,
  FiCheckCircle,
  FiDownload,
  FiStar,
} from "react-icons/fi";

function Hero() {
  return (
    <section className="resume-hero" id="hero">
      <div className="resume-hero-container">
        <div className="resume-hero-content">
          <span className="resume-hero-badge">
            <FiStar />
            AI-POWERED RESUME BUILDER
          </span>

          <h1>
            Build a resume that
            <span> gets you noticed.</span>
          </h1>

          <p>
            Create a polished, professional resume in minutes
            with powerful templates, real-time preview, and
            easy customization.
          </p>

          <div className="resume-hero-actions">
            <a href="/register" className="resume-hero-primary">
              Create My Resume
              <FiArrowRight />
            </a>

            <a href="#templates" className="resume-hero-secondary">
              Explore Templates
            </a>
          </div>

          <div className="resume-hero-benefits">
            <span>
              <FiCheckCircle />
              Professional templates
            </span>

            <span>
              <FiCheckCircle />
              Real-time preview
            </span>

            <span>
              <FiCheckCircle />
              PDF-ready
            </span>
          </div>
        </div>

        <div className="resume-hero-visual">
          <div className="resume-window">
            <div className="resume-window-top">
              <div className="resume-window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>Resume Preview</span>

              <FiDownload />
            </div>

            <div className="resume-paper">
              <div className="resume-paper-header">
                <div>
                  <div className="resume-paper-name">
                    Alex Morgan
                  </div>

                  <div className="resume-paper-role">
                    Product Designer
                  </div>
                </div>

                <div className="resume-paper-contact">
                  alex@email.com
                  <br />
                  +1 234 567 890
                </div>
              </div>

              <div className="resume-paper-divider"></div>

              <div className="resume-paper-section">
                <strong>PROFILE</strong>

                <p>
                  Creative professional with a passion for
                  building meaningful digital experiences and
                  solving complex problems.
                </p>
              </div>

              <div className="resume-paper-grid">
                <div>
                  <div className="resume-paper-section">
                    <strong>EXPERIENCE</strong>

                    <h4>Senior Product Designer</h4>
                    <small>Creative Studio · 2023–Present</small>

                    <p>
                      Designed user-focused digital products
                      and improved product experiences.
                    </p>
                  </div>

                  <div className="resume-paper-section">
                    <strong>EDUCATION</strong>

                    <h4>Bachelor of Design</h4>
                    <small>Design University · 2019–2023</small>
                  </div>
                </div>

                <div>
                  <div className="resume-paper-section">
                    <strong>SKILLS</strong>

                    <div className="resume-skill-list">
                      <span>UI Design</span>
                      <span>UX Research</span>
                      <span>Figma</span>
                      <span>Prototyping</span>
                      <span>Branding</span>
                      <span>Research</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="resume-ai-tip">
              <  FiStar/>

              <div>
                <strong>AI Assistant</strong>
                <span>
                  Improve your professional summary
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;