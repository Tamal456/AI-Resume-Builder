import {
  FiArrowRight,
  FiDownload,
  FiEdit3,
  FiEye,
  FiLayout,
} from "react-icons/fi";

const steps = [
  {
    number: "01",
    icon: FiEdit3,
    title: "Enter Your Details",
    description:
      "Add your personal information, education, experience, skills, projects, and other resume details.",
  },
  {
    number: "02",
    icon: FiLayout,
    title: "Choose a Template",
    description:
      "Select a professional resume template that matches your career, industry, and personal style.",
  },
  {
    number: "03",
    icon: FiEye,
    title: "Customize & Preview",
    description:
      "Customize your resume and see every change instantly with the real-time resume preview.",
  },
  {
    number: "04",
    icon: FiDownload,
    title: "Save & Download",
    description:
      "Save your completed resume and print or download it as a professional PDF.",
  },
];

function HowItWorks() {
  return (
    <section className="resume-how-it-works" id="how-it-works">
      <div className="resume-section-container">
        <div className="resume-section-heading">
          <span className="resume-section-eyebrow">
            HOW IT WORKS
          </span>

          <h2>
            Build your resume in
            <span> four simple steps.</span>
          </h2>

          <p>
            From your first detail to your finished resume,
            ResumeAI keeps the entire process simple and
            easy to manage.
          </p>
        </div>

        <div className="resume-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="resume-step-wrapper" key={step.number}>
                <article className="resume-step-card">
                  <div className="resume-step-top">
                    <span className="resume-step-number">
                      {step.number}
                    </span>

                    <div className="resume-step-icon">
                      <Icon />
                    </div>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>

                {index < steps.length - 1 && (
                  <div className="resume-step-arrow">
                    <FiArrowRight />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="resume-how-cta">
          <div>
            <strong>Ready to build your resume?</strong>

            <span>
              Start with a professional template and
              customize it to make it your own.
            </span>
          </div>

          <a href="/register">
            Create My Resume
            <FiArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;