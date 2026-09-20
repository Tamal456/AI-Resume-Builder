import { useMemo, useState } from "react";
import {
  FiCopy,
  FiEdit3,
  FiFileText,
  FiLogOut,
  FiMoreVertical,
  FiPlus,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import {
  deleteResume,
  duplicateResume,
  getResumes,
} from "../utils/resumeStorage";
import useAuth from "../context/useAuth";

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [resumes, setResumes] = useState(() => getResumes());
  const [openMenu, setOpenMenu] = useState(null);


  const filteredResumes = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return resumes;
    }

    return resumes.filter((resume) => {
      const title = resume.title || "";

      const role =
        resume.role ||
        resume.personal?.jobTitle ||
        resume.personal?.headline ||
        "";

      const template = resume.template || "";

      return (
        title.toLowerCase().includes(query) ||
        role.toLowerCase().includes(query) ||
        template.toLowerCase().includes(query)
      );
    });
  }, [resumes, searchTerm]);

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function handleCreateResume() {
    navigate("/resume-builder");
  }

  function handleEditResume(resume) {
    // ResumeBuilder reads the "id" parameter.
  navigate(`/resume-builder?id=${encodeURIComponent(resume.id)}`);

    setOpenMenu(null);
  }

  function handleDeleteResume(resumeId) {
    deleteResume(resumeId);
    setResumes(getResumes());
    setOpenMenu(null);
  }

  function handleDuplicateResume(resume) {
    duplicateResume(resume.id);
    setResumes(getResumes());
    setOpenMenu(null);
  }

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <button
            type="button"
            className="dashboard-brand-button"
            onClick={() => navigate("/dashboard")}
            aria-label="Go to dashboard"
          >
            <div className="dashboard-brand-icon">
              <FiFileText />
            </div>

            <div>
              <strong>ResumeAI</strong>
              <span>AI Resume Builder</span>
            </div>
          </button>
        </div>

        <nav
          className="dashboard-sidebar-nav"
          aria-label="Dashboard navigation"
        >
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              [
                "dashboard-nav-item",
                isActive
                  ? "dashboard-nav-item-active"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")
            }
          >
            <FiFileText />
            <span>Resumes</span>
          </NavLink>

          <NavLink
            to="/profile"
            end
            className={({ isActive }) =>
              [
                "dashboard-nav-item",
                isActive
                  ? "dashboard-nav-item-active"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")
            }
          >
            <FiEdit3 />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/settings"
            end
            className={({ isActive }) =>
              [
                "dashboard-nav-item",
                isActive
                  ? "dashboard-nav-item-active"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")
            }
          >
            <FiMoreVertical />
            <span>Settings</span>
          </NavLink>
        </nav>

        <button
          type="button"
          className="dashboard-logout"
          onClick={handleLogout}
        >
          <FiLogOut />
          <span>Logout</span>
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="dashboard-eyebrow">
              RESUME DASHBOARD
            </span>

            <h1>
              Welcome back,{" "}
              <span>{user?.name || "there"}</span>
            </h1>

            <p>
              Create, manage, and update your professional
              resumes from one place.
            </p>
          </div>

          <button
            type="button"
            className="dashboard-create-button"
            onClick={handleCreateResume}
          >
            <FiPlus />
            Create New Resume
          </button>
        </header>

        <section className="dashboard-toolbar">
          <div className="dashboard-toolbar-heading">
            <h2>Your Resumes</h2>
            <span>{resumes.length} saved</span>
          </div>

          <div className="dashboard-search">
            <FiSearch />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              placeholder="Search resumes..."
              aria-label="Search resumes"
            />
          </div>
        </section>

        {filteredResumes.length > 0 ? (
          <section className="dashboard-resume-grid">
            {filteredResumes.map((resume) => (
              <article
                className="dashboard-resume-card"
                key={resume.id}
              >
                <div className="dashboard-resume-preview">
                  <div className="dashboard-paper">
                    <div className="dashboard-paper-header">
                      <div className="dashboard-paper-avatar"></div>

                      <div>
                        <span></span>
                        <small></small>
                      </div>
                    </div>

                    <div className="dashboard-paper-line dashboard-paper-line-wide"></div>
                    <div className="dashboard-paper-line"></div>
                    <div className="dashboard-paper-line dashboard-paper-line-short"></div>

                    <div className="dashboard-paper-section-title">
                      EXPERIENCE
                    </div>

                    <div className="dashboard-paper-line"></div>
                    <div className="dashboard-paper-line dashboard-paper-line-wide"></div>
                    <div className="dashboard-paper-line dashboard-paper-line-short"></div>

                    <div className="dashboard-paper-section-title">
                      SKILLS
                    </div>

                    <div className="dashboard-paper-skills">
                      <i></i>
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                  </div>
                </div>

                <div className="dashboard-resume-content">
                  <div>
                    <h3>{resume.title || "My Resume"}</h3>

                    <div className="dashboard-resume-meta">
                      <span>
                        {resume.role ||
                          resume.personal?.jobTitle ||
                          "Professional Resume"}
                      </span>

                      <span>
                        {resume.template || "classic"}
                      </span>
                    </div>

                    <p>
                      Updated{" "}
                      {resume.updatedAt
                        ? new Date(
                            resume.updatedAt
                          ).toLocaleString()
                        : "recently"}
                    </p>
                  </div>

                  <div className="dashboard-resume-actions">
                    <button
                      type="button"
                      className="dashboard-edit-button"
                      onClick={() =>
                        handleEditResume(resume)
                      }
                    >
                      <FiEdit3 />
                      Edit
                    </button>

                    <div className="dashboard-more-wrap">
                      <button
                        type="button"
                        className="dashboard-more-button"
                        onClick={() =>
                          setOpenMenu((current) =>
                            current === resume.id
                              ? null
                              : resume.id
                          )
                        }
                        aria-label={`More options for ${
                          resume.title || "resume"
                        }`}
                      >
                        <FiMoreVertical />
                      </button>

                      {openMenu === resume.id && (
                        <div className="dashboard-more-menu">
                          <button
                            type="button"
                            onClick={() =>
                              handleDuplicateResume(resume)
                            }
                          >
                            <FiCopy />
                            Duplicate
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteResume(resume.id)
                            }
                          >
                            <FiTrash2 />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="dashboard-empty-state">
            <div className="dashboard-empty-icon">
              <FiFileText />
            </div>

            <h2>No resumes found</h2>

            <p>
              {searchTerm
                ? "Try a different search term."
                : "Create your first resume to get started."}
            </p>

            {!searchTerm && (
              <button
                type="button"
                className="dashboard-create-button"
                onClick={handleCreateResume}
              >
                <FiPlus />
                Create New Resume
              </button>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;