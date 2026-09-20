import {
  FiArrowRight,
  FiCheck,
  FiEye,
  FiLayout,
} from "react-icons/fi";

const templates = [
  {
    id: "classic",
    name: "Classic",
    category: "Professional",
    description:
      "A clean and traditional layout designed for a wide range of professional roles.",
    accent: "classic",
  },
  {
    id: "modern",
    name: "Modern",
    category: "Contemporary",
    description:
      "A polished modern layout with strong visual hierarchy and balanced spacing.",
    accent: "modern",
  },
  {
    id: "minimal",
    name: "Minimal",
    category: "Simple",
    description:
      "A focused, minimal design that keeps attention on your skills and experience.",
    accent: "minimal",
  },
  {
    id: "executive",
    name: "Executive",
    category: "Premium",
    description:
      "A sophisticated layout designed for managers, professionals, and senior-level roles.",
    accent: "executive",
  },
  {
    id: "creative",
    name: "Creative",
    category: "Creative",
    description:
      "A distinctive layout with stronger visual character for creative and design-focused careers.",
    accent: "creative",
  },
  {
    id: "tech",
    name: "Tech",
    category: "Technology",
    description:
      "A structured developer-friendly layout built for software, IT, and technical careers.",
    accent: "tech",
  },
  {
    id: "elegant",
    name: "Elegant",
    category: "Refined",
    description:
      "A refined and balanced design that gives your professional experience a polished presentation.",
    accent: "elegant",
  },
];

function TemplatePreview({ template }) {
  return (
    <div className={`template-preview template-preview-${template.accent}`}>
      <div className="template-preview-top">
        <div className="template-preview-name">
          Alex Morgan
        </div>

        <div className="template-preview-role">
          Product Designer
        </div>
      </div>

      <div className="template-preview-body">
        <div className="template-preview-main">
          <span></span>
          <span></span>
          <span className="template-preview-long"></span>

          <div className="template-preview-heading">
            EXPERIENCE
          </div>

          <span></span>
          <span></span>
          <span className="template-preview-long"></span>

          <div className="template-preview-heading">
            PROJECTS
          </div>

          <span></span>
          <span className="template-preview-long"></span>
        </div>

        <div className="template-preview-side">
          <div className="template-preview-heading">
            SKILLS
          </div>

          <span></span>
          <span></span>
          <span></span>

          <div className="template-preview-heading">
            EDUCATION
          </div>

          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

function TemplatesShowcase() {
  return (
    <section
      className="resume-templates"
      id="templates"
    >
      <div className="resume-section-container">
        <div className="resume-section-heading">
          <span className="resume-section-eyebrow">
            RESUME TEMPLATES
          </span>

          <h2>
            Choose a template that
            <span> fits your career.</span>
          </h2>

          <p>
            Start with a professional layout and switch
            templates whenever you want while keeping your
            resume information intact.
          </p>
        </div>

        <div className="resume-template-grid">
          {templates.map((template) => (
            <article
              className="resume-template-card"
              key={template.id}
            >
              <div className="resume-template-preview-wrap">
                <TemplatePreview template={template} />

                <div className="resume-template-overlay">
                  <button type="button">
                    <FiEye />
                    Preview
                  </button>
                </div>
              </div>

              <div className="resume-template-info">
                <div>
                  <span>{template.category}</span>
                  <h3>{template.name}</h3>
                </div>

                <div className="resume-template-icon">
                  <FiLayout />
                </div>
              </div>

              <p>{template.description}</p>

              <div className="resume-template-footer">
                <span>
                  <FiCheck />
                  Fully customizable
                </span>

                <a href="/register">
                  Use Template
                  <FiArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TemplatesShowcase;