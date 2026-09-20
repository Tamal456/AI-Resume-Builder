import { useState,useEffect } from "react";
import useTheme from "../context/useTheme";
import {
  FiArrowLeft,
  FiBell,
  FiCheck,
  FiEye,
  FiEyeOff,
  FiMoon,
  FiMonitor,
  FiSun,
  FiUser,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import {
  getUsers,
  getCurrentUser,
  saveCurrentUser,
  saveUsers,
} from "../utils/authStorage";

const SETTINGS_KEY = "resumeai_settings";

const DEFAULT_SETTINGS = {
  theme: "light",
  emailNotifications: true,
  resumeUpdates: true,
};

function getSavedSettings() {
  try {
    const savedSettings = localStorage.getItem(SETTINGS_KEY);

    if (!savedSettings) {
      return DEFAULT_SETTINGS;
    }

    return {
      ...DEFAULT_SETTINGS,
      ...JSON.parse(savedSettings),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function Settings() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, changeTheme } = useTheme();

  const [settings, setSettings] = useState(() => {
  const savedSettings = getSavedSettings();

  return {
    emailNotifications: savedSettings.emailNotifications,
    resumeUpdates: savedSettings.resumeUpdates,
  };
});

  const [showPasswordForm, setShowPasswordForm] =
    useState(false);

  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [passwordMessage, setPasswordMessage] =
    useState("");

  const [passwordMessageType, setPasswordMessageType] =
    useState("");

  const {
  emailNotifications,
  resumeUpdates,
} = settings;
  

  useEffect(() => {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(settings)
    );
  }, [settings]);

 

  function handleThemeChange(selectedTheme) {
  changeTheme(selectedTheme);
}

  function handleEmailNotificationsToggle() {
    setSettings((current) => ({
      ...current,
      emailNotifications:
        !current.emailNotifications,
    }));
  }

  function handleResumeUpdatesToggle() {
    setSettings((current) => ({
      ...current,
      resumeUpdates: !current.resumeUpdates,
    }));
  }

  function handleChangePasswordClick() {
    setShowPasswordForm((current) => !current);

    setPasswordMessage("");
    setPasswordMessageType("");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();

    setPasswordMessage("");
    setPasswordMessageType("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage(
        "Please fill in all password fields."
      );
      setPasswordMessageType("error");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordMessage(
        "New password must be at least 6 characters long."
      );
      setPasswordMessageType("error");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage(
        "New password and confirmation password do not match."
      );
      setPasswordMessageType("error");
      return;
    }

    const users = getUsers();

    const currentUser = getCurrentUser();

    const userEmail = user?.email || currentUser?.email;

    const existingUser = users.find(
      (item) =>
        item.email.toLowerCase() ===
        userEmail?.toLowerCase()
    );

    if (!existingUser) {
      setPasswordMessage(
        "Your account could not be found."
      );
      setPasswordMessageType("error");
      return;
    }

    if (existingUser.password !== currentPassword) {
      setPasswordMessage(
        "Current password is incorrect."
      );
      setPasswordMessageType("error");
      return;
    }

    const updatedUsers = users.map((item) =>
      item.id === existingUser.id
        ? {
            ...item,
            password: newPassword,
          }
        : item
    );

    saveUsers(updatedUsers);

    const updatedCurrentUser = {
      ...existingUser,
      password: newPassword,
    };

    saveCurrentUser(updatedCurrentUser);

    setPasswordMessage(
      "Password changed successfully."
    );
    setPasswordMessageType("success");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <div className="settings-page">
      <header className="settings-header">
        <button
          type="button"
          className="settings-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <FiArrowLeft />
          Back to Dashboard
        </button>

        <div>
          <span className="settings-eyebrow">
            PREFERENCES
          </span>

          <h1>Settings</h1>

          <p>
            Customize your ResumeAI experience and
            account preferences.
          </p>
        </div>
      </header>

      <main className="settings-content">
        {/* Appearance */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon">
              <FiMonitor />
            </div>

            <div>
              <h2>Appearance</h2>

              <p>
                Choose how ResumeAI looks on your device.
              </p>
            </div>
          </div>

          <div className="settings-divider"></div>

          <div className="settings-option-group">
            <h3>Theme</h3>

            <p className="settings-option-description">
              Select your preferred interface appearance.
            </p>

            <div className="settings-theme-options">
              <button
                type="button"
                className={`settings-theme-option ${
                  theme === "light"
                    ? "settings-theme-option-active"
                    : ""
                }`}
                onClick={() =>
                  handleThemeChange("light")
                }
              >
                <FiSun />

                <span>Light</span>

                {theme === "light" && (
                  <FiCheck className="settings-check" />
                )}
              </button>

              <button
                type="button"
                className={`settings-theme-option ${
                  theme === "dark"
                    ? "settings-theme-option-active"
                    : ""
                }`}
                onClick={() =>
                  handleThemeChange("dark")
                }
              >
                <FiMoon />

                <span>Dark</span>

                {theme === "dark" && (
                  <FiCheck className="settings-check" />
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon">
              <FiBell />
            </div>

            <div>
              <h2>Notifications</h2>

              <p>
                Control the notifications you receive.
              </p>
            </div>
          </div>

          <div className="settings-divider"></div>

          <div className="settings-toggle-row">
            <div>
              <h3>Email Notifications</h3>

              <p>
                Receive important account and product
                updates by email.
              </p>
            </div>

            <button
              type="button"
              className={`settings-toggle ${
                emailNotifications
                  ? "settings-toggle-active"
                  : ""
              }`}
              onClick={
                handleEmailNotificationsToggle
              }
              aria-label="Toggle email notifications"
              aria-pressed={emailNotifications}
            >
              <span></span>
            </button>
          </div>

          <div className="settings-toggle-row">
            <div>
              <h3>Resume Updates</h3>

              <p>
                Receive helpful reminders about your
                saved resumes.
              </p>
            </div>

            <button
              type="button"
              className={`settings-toggle ${
                resumeUpdates
                  ? "settings-toggle-active"
                  : ""
              }`}
              onClick={handleResumeUpdatesToggle}
              aria-label="Toggle resume updates"
              aria-pressed={resumeUpdates}
            >
              <span></span>
            </button>
          </div>
        </section>

        {/* Account */}
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-heading-icon">
              <FiUser />
            </div>

            <div>
              <h2>Account</h2>

              <p>
                Manage your account preferences.
              </p>
            </div>
          </div>

          <div className="settings-divider"></div>

          <div className="settings-account-row">
            <div>
              <h3>Profile Information</h3>

              <p>
                Update your name and account
                information from your profile.
              </p>
            </div>

            <button
              type="button"
              className="settings-secondary-button"
              onClick={() => navigate("/profile")}
            >
              Manage Profile
            </button>
          </div>

          <div className="settings-account-row">
            <div>
              <h3>Password</h3>

              <p>
                Keep your account secure by managing
                your password.
              </p>
            </div>

            <button
              type="button"
              className="settings-secondary-button"
              onClick={handleChangePasswordClick}
            >
              {showPasswordForm
                ? "Cancel"
                : "Change Password"}
            </button>
          </div>

          {showPasswordForm && (
            <form
              className="settings-password-form"
              onSubmit={handlePasswordSubmit}
            >
              <div className="settings-password-field">
                <label htmlFor="current-password">
                  Current Password
                </label>

                <div className="settings-password-input">
                  <input
                    id="current-password"
                    type={
                      showCurrentPassword
                        ? "text"
                        : "password"
                    }
                    value={currentPassword}
                    onChange={(event) =>
                      setCurrentPassword(
                        event.target.value
                      )
                    }
                    placeholder="Enter current password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowCurrentPassword(
                        (current) => !current
                      )
                    }
                    aria-label={
                      showCurrentPassword
                        ? "Hide current password"
                        : "Show current password"
                    }
                  >
                    {showCurrentPassword ? (
                      <FiEyeOff />
                    ) : (
                      <FiEye />
                    )}
                  </button>
                </div>
              </div>

              <div className="settings-password-field">
                <label htmlFor="new-password">
                  New Password
                </label>

                <div className="settings-password-input">
                  <input
                    id="new-password"
                    type={
                      showNewPassword
                        ? "text"
                        : "password"
                    }
                    value={newPassword}
                    onChange={(event) =>
                      setNewPassword(
                        event.target.value
                      )
                    }
                    placeholder="Enter new password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowNewPassword(
                        (current) => !current
                      )
                    }
                    aria-label={
                      showNewPassword
                        ? "Hide new password"
                        : "Show new password"
                    }
                  >
                    {showNewPassword ? (
                      <FiEyeOff />
                    ) : (
                      <FiEye />
                    )}
                  </button>
                </div>
              </div>

              <div className="settings-password-field">
                <label htmlFor="confirm-password">
                  Confirm New Password
                </label>

                <div className="settings-password-input">
                  <input
                    id="confirm-password"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(
                        event.target.value
                      )
                    }
                    placeholder="Confirm new password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (current) => !current
                      )
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmation password"
                        : "Show confirmation password"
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

              {passwordMessage && (
                <div
                  className={`settings-password-message ${
                    passwordMessageType === "success"
                      ? "settings-password-message-success"
                      : "settings-password-message-error"
                  }`}
                >
                  {passwordMessageType ===
                  "success" ? (
                    <FiCheck />
                  ) : null}

                  <span>{passwordMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="settings-password-submit"
              >
                Update Password
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}

export default Settings;