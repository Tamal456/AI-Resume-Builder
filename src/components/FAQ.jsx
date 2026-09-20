import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "Can I create more than one resume?",
    answer:
      "Yes. You will be able to create and save multiple resumes from your dashboard and manage them separately.",
  },
  {
    question: "Can I change my resume template later?",
    answer:
      "Yes. You can switch between available resume templates while keeping your resume information intact.",
  },
  {
    question: "Does the resume preview update automatically?",
    answer:
      "Yes. The resume preview is designed to update in real time as you edit your information.",
  },
  {
    question: "Can I customize my resume colors?",
    answer:
      "Yes. The resume builder will provide color customization options so you can personalize your selected template.",
  },
  {
    question: "Can I download my resume as a PDF?",
    answer:
      "Yes. Your completed resume will support printing and saving as a PDF from the resume builder.",
  },
  {
    question: "Can I edit a saved resume?",
    answer:
      "Yes. Saved resumes can be opened from your dashboard and edited whenever you need to update them.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleFAQ(index) {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? -1 : index
    );
  }

  return (
    <section className="resume-faq" id="faq">
      <div className="resume-section-container">
        <div className="resume-section-heading">
          <span className="resume-section-eyebrow">
            FAQ
          </span>

          <h2>
            Questions about
            <span> ResumeAI?</span>
          </h2>

          <p>
            Find answers to common questions about creating,
            customizing, saving, and downloading your resume.
          </p>
        </div>

        <div className="resume-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                className={`resume-faq-item ${
                  isOpen ? "resume-faq-item-open" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="resume-faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <FiChevronDown />
                </button>

                {isOpen && (
                  <div className="resume-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;