import {
  FiCheckCircle,
  FiEdit3,
  FiEye,
  FiFileText,
  FiLayout,
  FiSave,
  FiZap,
} from "react-icons/fi";

const features = [
  {
    icon: FiEdit3,
    title: "Easy Resume Editing",
    description:
      "Enter and organize your personal information, education, skills, experience, projects, and achievements with a simple editor.",
  },
  {
    icon: FiLayout,
    title: "Professional Templates",
    description:
      "Choose from multiple professional resume layouts and switch between templates whenever you want.",
  },
  {
    icon: FiEye,
    title: "Live Preview",
    description:
      "See your resume update instantly while you edit your information and customize its appearance.",
  },
  {
    icon: FiZap,
    title: "AI-Assisted Writing",
    description:
      "Improve summaries, project descriptions, and other resume content with optional AI-assisted tools.",
  },
  {
    icon: FiSave,
    title: "Save Your Resumes",
    description:
      "Save multiple resumes and return later to edit, search, manage, or download them.",
  },
  {
    icon: FiFileText,
    title: "PDF-Ready Resumes",
    description:
      "Create clean, print-friendly resumes that can be printed or saved as PDF for applications.",
  },
];

function Features() {
  return (
    <section className="resume-features" id="features">
      <div className="resume-section-container">
        <div className="resume-section-heading">
          <span className="resume-section-eyebrow">
            POWERFUL FEATURES
          </span>

          <h2>
            Everything you need to
            <span> build a better resume.</span>
          </h2>

          <p>
            Create a professional resume with tools designed
            to make every step simple, fast, and flexible.
          </p>
        </div>

        <div className="resume-features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className="resume-feature-card"
                key={feature.title}
              >
                <div className="resume-feature-icon">
                  <Icon />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="resume-feature-check">
                  <FiCheckCircle />
                  <span>Built for easy use</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;