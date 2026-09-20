import { useState } from "react";
import {
  FiArrowLeft,
  FiCheck,
  FiEdit3,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import {
 getCurrentUser,
  getUsers,
  saveCurrentUser,
  saveUsers,
} from "../utils/authStorage";

function Profile() {
  const navigate = useNavigate();
  const { user,updateUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || "");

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

 function handleSave() {
  updateUser({
    name,
  });

  setIsEditing(false);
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

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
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
    <div className="profile-page">
      <header className="profile-header">
        <button
          type="button"
          className="profile-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <FiArrowLeft />
          Back to Dashboard
        </button>

        <div>
          <span className="profile-eyebrow">
            ACCOUNT
          </span>

          <h1>Profile</h1>

          <p>
            Manage your ResumeAI account information.
          </p>
        </div>
      </header>

      <main className="profile-content">
        {/* Profile Information */}
        <section className="profile-card">
          <div className="profile-card-header">
            <div className="profile-avatar">
              {name
                ? name.charAt(0).toUpperCase()
                : "U"}
            </div>

            <div>
              <h2>
                {name || "ResumeAI User"}
              </h2>

              <p>
                {email || "No email available"}
              </p>
            </div>

            <button
              type="button"
              className="profile-edit-button"
              onClick={() =>
                setIsEditing(
                  (current) => !current
                )
              }
            >
              <FiEdit3 />

              {isEditing
                ? "Cancel"
                : "Edit Profile"}
            </button>
          </div>

          <div className="profile-divider"></div>

          <div className="profile-form">
            <div className="profile-field">
              <label htmlFor="profile-name">
                <FiUser />
                Full Name
              </label>

              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                disabled={!isEditing}
                placeholder="Enter your full name"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="profile-email">
                <FiMail />
                Email Address
              </label>

              <input
                id="profile-email"
                type="email"
                value={email}
                disabled
                placeholder="Enter your email"
              />
            </div>
          </div>

          {isEditing && (
            <div className="profile-save-area">
              <button
                type="button"
                className="profile-save-button"
                onClick={handleSave}
              >
                Save Changes
              </button>
            </div>
          )}
        </section>

        {/* Password */}
        <section className="profile-card">
          <div className="profile-section-heading">
            <div className="profile-section-icon">
              <FiLock />
            </div>

            <div>
              <h2>Password</h2>

              <p>
                Update your account password.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="profile-secondary-button"
            onClick={handleChangePasswordClick}
          >
            {showPasswordForm
              ? "Cancel"
              : "Change Password"}
          </button>

          {showPasswordForm && (
            <form
              className="settings-password-form"
              onSubmit={handlePasswordSubmit}
            >
              <div className="settings-password-field">
                <label htmlFor="profile-current-password">
                  Current Password
                </label>

                <div className="settings-password-input">
                  <input
                    id="profile-current-password"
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
                <label htmlFor="profile-new-password">
                  New Password
                </label>

                <div className="settings-password-input">
                  <input
                    id="profile-new-password"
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
                <label htmlFor="profile-confirm-password">
                  Confirm New Password
                </label>

                <div className="settings-password-input">
                  <input
                    id="profile-confirm-password"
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
                    passwordMessageType ===
                    "success"
                      ? "settings-password-message-success"
                      : "settings-password-message-error"
                  }`}
                >
                  {passwordMessageType ===
                    "success" && <FiCheck />}

                  <span>
                    {passwordMessage}
                  </span>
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

export default Profile;