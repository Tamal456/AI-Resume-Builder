import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheck,
  FiEye,
  FiEyeOff,
  FiFileText,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";
import useAuth from "../context/useAuth";

function Register() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeToTerms) {
      setError("Please agree to the terms to continue.");
      return;
    }

    const result = signup({
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      <div className="auth-page-decoration auth-page-decoration-one"></div>
      <div className="auth-page-decoration auth-page-decoration-two"></div>

      <Link to="/" className="auth-back-link">
        <FiArrowLeft />
        Back to home
      </Link>

      <div className="auth-card auth-register-card">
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
          <h1>Create your account</h1>
          <p>
            Start building professional resumes with ResumeAI.
          </p>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="register-name">
              Full Name
            </label>

            <div className="auth-input-wrap">
              <FiUser />

              <input
                id="register-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">
              Email Address
            </label>

            <div className="auth-input-wrap">
              <FiMail />

              <input
                id="register-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">
              Password
            </label>

            <div className="auth-input-wrap">
              <FiLock />

              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="register-confirm-password">
              Confirm Password
            </label>

            <div className="auth-input-wrap">
              <FiLock />

              <input
                id="register-confirm-password"
                type={
                  showConfirmPassword ? "text" : "password"
                }
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    (previous) => !previous
                  )
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <FiEyeOff />
                ) : (
                  <FiEye />
                )}
              </button>
            </div>
          </div>

          <label className="auth-terms">
            <input
              type="checkbox"
              checked={agreeToTerms}
              onChange={(event) =>
                setAgreeToTerms(event.target.checked)
              }
            />

            <span className="auth-terms-box">
              <FiCheck />
            </span>

            <span>
              I agree to the terms and conditions.
            </span>
          </label>

          <button type="submit" className="auth-submit">
            Create Account
          </button>
        </form>

        <div className="auth-divider">
          <span>Already have an account?</span>
        </div>

        <Link to="/login" className="auth-secondary-action">
          Sign in to your account
        </Link>
      </div>
    </div>
  );
}

export default Register;