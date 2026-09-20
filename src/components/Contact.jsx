import { useState } from "react";
import {
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiSend,
} from "react-icons/fi";

const contactDetails = [
  {
    icon: FiMail,
    title: "Email",
    value: "hello@resumeai.com",
    description: "Send us an email anytime",
  },
  {
    icon: FiPhone,
    title: "Phone",
    value: "+1 234 567 890",
    description: "Mon–Fri, 9:00 AM–6:00 PM",
  },
  {
    icon: FiMapPin,
    title: "Location",
    value: "New York, USA",
    description: "Serving users worldwide",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <section className="resume-contact" id="contact">
      <div className="resume-section-container">
        <div className="resume-section-heading">
          <span className="resume-section-eyebrow">
            CONTACT US
          </span>

          <h2>
            Have a question?
            <span> We&apos;re here to help.</span>
          </h2>

          <p>
            Whether you have a question about the resume
            builder or need help getting started, feel free
            to reach out.
          </p>
        </div>

        <div className="resume-contact-grid">
          <div className="resume-contact-info">
            <div className="resume-contact-intro">
              <div className="resume-contact-intro-icon">
                <FiMessageSquare />
              </div>

              <div>
                <h3>Let&apos;s talk</h3>
                <p>
                  We&apos;d love to hear from you. Send us a
                  message and our team will get back to you.
                </p>
              </div>
            </div>

            <div className="resume-contact-details">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    className="resume-contact-detail"
                    key={detail.title}
                  >
                    <div className="resume-contact-detail-icon">
                      <Icon />
                    </div>

                    <div>
                      <span>{detail.title}</span>
                      <strong>{detail.value}</strong>
                      <small>{detail.description}</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <form
            className="resume-contact-form"
            onSubmit={handleSubmit}
          >
            <div className="resume-form-field">
              <label htmlFor="contact-name">
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="resume-form-field">
              <label htmlFor="contact-email">
                Email Address
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="resume-form-field">
              <label htmlFor="contact-message">
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we help?"
                rows="6"
                required
              />
            </div>

            <button
              type="submit"
              className="resume-contact-submit"
            >
              Send Message
              <FiSend />
            </button>

            {submitted && (
              <div className="resume-contact-success">
                <FiCheckCircle />
                <span>
                  Thanks! Your message has been received.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;