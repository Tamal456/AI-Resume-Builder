import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiEye,
  FiEyeOff,
  FiFileText,
  FiLock,
  FiMail,
} from "react-icons/fi";
import useAuth from "../context/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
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

    const result = login(
      formData.email,
      formData.password
    );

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

      <div className="auth-card">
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
          <h1>Welcome back</h1>
          <p>
            Sign in to continue building your professional
            resume.
          </p>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">
              Email Address
            </label>

            <div className="auth-input-wrap">
              <FiMail />

              <input
                id="login-email"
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
            <div className="auth-label-row">
              <label htmlFor="login-password">
                Password
              </label>

              <Link to="/forgot-password">
                Forgot password?
              </Link>
            </div>

            <div className="auth-input-wrap">
              <FiLock />

              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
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

          <button type="submit" className="auth-submit">
            Sign In
          </button>
        </form>

        <div className="auth-divider">
          <span>New to ResumeAI?</span>
        </div>

        <Link to="/register" className="auth-secondary-action">
          Create an account
        </Link>
      </div>
    </div>
  );
}

export default Login;