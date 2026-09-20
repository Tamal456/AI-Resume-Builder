import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiFileText,
  FiMail,
} from "react-icons/fi";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
    setSubmitted(false);
  }

  return (
    <div className="auth-page">
      <div className="auth-page-decoration auth-page-decoration-one"></div>
      <div className="auth-page-decoration auth-page-decoration-two"></div>

      <Link to="/login" className="auth-back-link">
        <FiArrowLeft />
        Back to login
      </Link>

      <div className="auth-card auth-forgot-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <FiFileText />
          </div>

          <div>
            <strong>ResumeAI</strong>
            <span>AI Resume Builder</span>
          </div>
        </div>

        <div className="auth-heading">
          <h1>Forgot your password?</h1>
          <p>
            Enter your email address and we&apos;ll help you
            get back into your account.
          </p>
        </div>

        {submitted ? (
          <div className="auth-success-state">
            <div className="auth-success-icon">
              <FiCheckCircle />
            </div>

            <h2>Check your email</h2>

            <p>
              If an account exists for{" "}
              <strong>{email}</strong>, a password reset
              message would be sent to that address.
            </p>

            <Link
              to="/login"
              className="auth-success-button"
            >
              Return to Login
            </Link>
          </div>
        ) : (
          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >
            <div className="auth-field">
              <label htmlFor="forgot-email">
                Email Address
              </label>

              <div className="auth-input-wrap">
                <FiMail />

                <input
                  id="forgot-email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <button type="submit" className="auth-submit">
              Send Reset Link
            </button>
          </form>
        )}

        {!submitted && (
          <div className="auth-divider">
            <span>Remember your password?</span>
          </div>
        )}

        {!submitted && (
          <Link
            to="/login"
            className="auth-secondary-action"
          >
            Back to Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;