import { useEffect, useRef, useState } from "react";
import html2pdf from "html2pdf.js";
import {
  FiArrowLeft,
  FiCheck,
  FiBookOpen,
  FiBriefcase,
  FiEye,
  FiFileText,
  FiGithub,
  FiGlobe,
  FiPlus,
  FiSave,
  FiSettings,
  FiStar,
  FiTrash2,
  FiType,
  FiUpload,
  FiDownload,
  FiUser,
} from "react-icons/fi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createResume, getResumeById, updateResume } from "../utils/resumeStorage";
import useAuth from "../context/useAuth";

const SKILL_OPTIONS = {
  Technical: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React",
    "React Router",
    "Next.js",
    "Vue.js",
    "Angular",
    "Node.js",
    "Express.js",
    "Python",
    "Java",
    "C",
    "C++",
    "C#",
    "PHP",
    "SQL",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Firebase",
    "Git",
    "GitHub",
    "REST API",
    "GraphQL",
    "Tailwind CSS",
    "Bootstrap",
    "Sass",
    "Figma",
    "UI Design",
    "UX Design",
    "Responsive Design",
    "Vite",
    "Webpack",
    "Docker",
    "AWS",
    "Azure",
    "Linux",
    "Data Structures",
    "Algorithms",
    "Machine Learning",
    "Data Analysis",
    "Artificial Intelligence",
    "Testing",
    "Jest",
    "Cypress",
  ],
  Soft: [
    "Communication",
    "Leadership",
    "Teamwork",
    "Problem Solving",
    "Time Management",
    "Adaptability",
    "Critical Thinking",
    "Creativity",
    "Collaboration",
    "Decision Making",
    "Project Management",
    "Presentation",
    "Public Speaking",
    "Mentoring",
    "Conflict Resolution",
    "Organization",
    "Attention to Detail",
    "Negotiation",
    "Emotional Intelligence",
    "Work Ethic",
    "Customer Service",
    "Research",
  ],
};

const LANGUAGE_OPTIONS = [
  "English",
  "Hindi",
  "Bengali",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Mandarin Chinese",
  "Japanese",
  "Korean",
  "Arabic",
  "Russian",
  "Italian",
  "Dutch",
  "Punjabi",
  "Urdu",
  "Tamil",
  "Telugu",
  "Marathi",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Odia",
  "Assamese",
];

const PROFICIENCY_OPTIONS = [
  { label: "Beginner", value: 20 },
  { label: "Elementary", value: 35 },
  { label: "Intermediate", value: 55 },
  { label: "Advanced", value: 75 },
  { label: "Fluent", value: 90 },
  { label: "Native", value: 100 },
];
const DEGREE_OPTIONS = [
  "High School",
  "Diploma",
  "Associate Degree",
  "Bachelor's Degree",
  "B.Tech",
  "B.E.",
  "B.Sc.",
  "B.Com.",
  "B.A.",
  "BBA",
  "BCA",
  "Master's Degree",
  "M.Tech",
  "M.E.",
  "M.Sc.",
  "M.Com.",
  "M.A.",
  "MBA",
  "MCA",
  "Ph.D.",
  "Other",
];

const getProficiencyValue = (label) =>
  PROFICIENCY_OPTIONS.find((item) => item.label === label)?.value || 55;

const createEmptyResume = () => ({
  title: "My Resume",
  template: "classic",
  color: "#635bff",

  personal: {
    fullName: "",
    photo: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    website: "",
  },

  summary: "",

  education: [
    {
      id: crypto.randomUUID(),
      degree: "",
      institution: "",
      startYear: "",
      endYear: "",
      score: "",
    },
  ],

  skills: [],

  experience: [
    {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      duration: "",
      responsibilities: "",
    },
  ],

  projects: [
    {
      id: crypto.randomUUID(),
      title: "",
      description: "",
      technologies: "",
      github: "",
      liveLink: "",
    },
  ],

  certifications: [
  {
    id: crypto.randomUUID(),
    name: "",
    organization: "",
    issueDate: "",
    credentialId: "",
    credentialUrl: "",
  },
],

  languages: [
    {
      id: crypto.randomUUID(),
      name: "",
      proficiency: "Intermediate",
    },
  ],

  achievements: {
    awards: "",
    competitions: "",
    hackathons: "",
    volunteerWork: "",
  },
});

function ResumeBuilder() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const [resume, setResume] = useState(createEmptyResume);
  const [isResumeHydrated, setIsResumeHydrated] = useState(false);
  const [savedResumeId, setSavedResumeId] = useState(null);
  const [showCustomize, setShowCustomize] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [activeSection, setActiveSection] = useState("personal");
  const [previewMode, setPreviewMode] = useState(false);


function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  const formPanel = document.querySelector(".builder-form-panel");

  if (!section || !formPanel) {
    return;
  }

  setActiveSection(sectionId);

  const headerOffset = 90;

  const sectionTop =
    section.getBoundingClientRect().top -
    formPanel.getBoundingClientRect().top +
    formPanel.scrollTop -
    headerOffset;

  formPanel.scrollTo({
    top: Math.max(sectionTop, 0),
    behavior: "smooth",
  });
}
  useEffect(() => {
    if (!user) {
      return;
    }

    const resumeId = searchParams.get("id");
    const draftKey = `resumeai_draft_${user.id}`;

    if (resumeId) {
      const existingResume = getResumeById(resumeId);

   if (existingResume) {
  const hydratedResume = {
    ...createEmptyResume(),
    ...existingResume,
    personal: {
      ...createEmptyResume().personal,
      ...(existingResume.personal || {}),
    },
    achievements: {
      ...createEmptyResume().achievements,
      ...(existingResume.achievements || {}),
    },
    skills: (existingResume.skills || []).map((skill) => {
      const proficiency = skill.proficiency || "Intermediate";

      return {
        ...skill,
        proficiency,
        proficiencyValue:
          skill.proficiencyValue ||
          getProficiencyValue(proficiency),
      };
    }),
  };

  queueMicrotask(() => {
    setResume(hydratedResume);
    setSavedResumeId(existingResume.id);
    setIsResumeHydrated(true);
  });

  return;
}
    }

    try {
      const savedDraft = localStorage.getItem(draftKey);

      if (savedDraft) {
        const parsedDraft = JSON.parse(savedDraft);
        const hydratedDraft = {
          ...createEmptyResume(),
          ...parsedDraft,
          personal: {
            ...createEmptyResume().personal,
            ...(parsedDraft.personal || {}),
          },
          achievements: {
            ...createEmptyResume().achievements,
            ...(parsedDraft.achievements || {}),
          },
          skills: (parsedDraft.skills || []).map((skill) => {
            const proficiency = skill.proficiency || "Intermediate";
            return {
              ...skill,
              proficiency,
              proficiencyValue:
                skill.proficiencyValue || getProficiencyValue(proficiency),
            };
          }),
        };
        queueMicrotask(() => {
  setResume(hydratedDraft);
  setIsResumeHydrated(true);
  setSavedResumeId(parsedDraft.id || null);
});
        
      }
    } catch {
      localStorage.removeItem(draftKey);
    }

    queueMicrotask(() => {
  setIsResumeHydrated(true);
});
  }, [searchParams, user]);

  useEffect(() => {
    if (!user || !isResumeHydrated) {
      return;
    }

    const draftKey = `resumeai_draft_${user.id}`;
    const resumeToPersist = {
      ...resume,
      ownerId: user.id,
    };

    localStorage.setItem(draftKey, JSON.stringify(resumeToPersist));

    if (savedResumeId) {
      updateResume(savedResumeId, resumeToPersist);
    }
  }, [resume, savedResumeId, user, isResumeHydrated]);

  const [skillInput, setSkillInput] = useState("");
  const [skillMessage, setSkillMessage] = useState("");
  const [skillType, setSkillType] = useState("Technical");
  const [skillProficiency, setSkillProficiency] = useState("Intermediate");

  const photoInputRef = useRef(null);

  function updatePersonalField(field, value) {
    setResume((previous) => ({
      ...previous,
      personal: {
        ...previous.personal,
        [field]: value,
      },
    }));
  }

  function updateSummary(value) {
    setResume((previous) => ({
      ...previous,
      summary: value,
    }));
  }

  function updateEducationField(educationId, field, value) {
    setResume((previous) => ({
      ...previous,
      education: previous.education.map((item) =>
        item.id === educationId
          ? {
              ...item,
              [field]: value,
            }
          : item
      ),
    }));
  }

  function addEducation() {
    setResume((previous) => ({
      ...previous,
      education: [
        ...previous.education,
        {
          id: crypto.randomUUID(),
          degree: "",
          institution: "",
          startYear: "",
          endYear: "",
          score: "",
        },
      ],
    }));
  }

  function removeEducation(educationId) {
    setResume((previous) => {
      if (previous.education.length === 1) {
        return previous;
      }

      return {
        ...previous,
        education: previous.education.filter(
          (item) => item.id !== educationId
        ),
      };
    });
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updatePersonalField("photo", reader.result);
    };

    reader.readAsDataURL(file);
  }

  function removePhoto() {
    updatePersonalField("photo", "");

    if (photoInputRef.current) {
      photoInputRef.current.value = "";
    }
  }

  function addSkill() {
    const trimmedSkill = skillInput.trim();

    if (!trimmedSkill) {
      setSkillMessage("Please select a skill first.");
      return;
    }

    const skillAlreadyExists = resume.skills.some(
      (skill) =>
        skill.name.toLowerCase() === trimmedSkill.toLowerCase()
    );

    if (skillAlreadyExists) {
      setSkillMessage("This skill already exists.");
      return;
    }

    const proficiencyValue = getProficiencyValue(skillProficiency);

    setResume((previous) => ({
      ...previous,
      skills: [
        ...previous.skills,
        {
          id: crypto.randomUUID(),
          name: trimmedSkill,
          type: skillType,
          proficiency: skillProficiency,
          proficiencyValue,
        },
      ],
    }));

    setSkillInput("");
    setSkillMessage("");
  }

  function removeSkill(skillId) {
    setResume((previous) => ({
      ...previous,
      skills: previous.skills.filter(
        (skill) => skill.id !== skillId
      ),
    }));
  }

  function updateSkillProficiency(skillId, proficiency) {
    const proficiencyValue = getProficiencyValue(proficiency);

    setResume((previous) => ({
      ...previous,
      skills: previous.skills.map((skill) =>
        skill.id === skillId
          ? {
              ...skill,
              proficiency,
              proficiencyValue,
            }
          : skill
      ),
    }));
  }

  function updateExperienceField(
    experienceId,
    field,
    value
  ) {
    setResume((previous) => ({
      ...previous,
      experience: previous.experience.map((item) =>
        item.id === experienceId
          ? {
              ...item,
              [field]: value,
            }
          : item
      ),
    }));
  }

  function addExperience() {
    setResume((previous) => ({
      ...previous,
      experience: [
        ...previous.experience,
        {
          id: crypto.randomUUID(),
          company: "",
          position: "",
          duration: "",
          responsibilities: "",
        },
      ],
    }));
  }

  function removeExperience(experienceId) {
    setResume((previous) => {
      if (previous.experience.length === 1) {
        return previous;
      }

      return {
        ...previous,
        experience: previous.experience.filter(
          (item) => item.id !== experienceId
        ),
      };
    });
  }

  function updateProjectField(projectId, field, value) {
    setResume((previous) => ({
      ...previous,
      projects: previous.projects.map((item) =>
        item.id === projectId
          ? {
              ...item,
              [field]: value,
            }
          : item
      ),
    }));
  }

  function addProject() {
    setResume((previous) => ({
      ...previous,
      projects: [
        ...previous.projects,
        {
          id: crypto.randomUUID(),
          title: "",
          description: "",
          technologies: "",
          github: "",
          liveLink: "",
        },
      ],
    }));
  }

  function removeProject(projectId) {
    setResume((previous) => {
      if (previous.projects.length === 1) {
        return previous;
      }

      return {
        ...previous,
        projects: previous.projects.filter(
          (item) => item.id !== projectId
        ),
      };
    });
  }
function updateCertificationField(
  certificationId,
  field,
  value
) {
  setResume((previous) => ({
    ...previous,
    certifications: previous.certifications.map(
      (item) =>
        item.id === certificationId
          ? {
              ...item,
              [field]: value,
            }
          : item
    ),
  }));
}

function addCertification() {
  setResume((previous) => ({
    ...previous,
    certifications: [
      ...previous.certifications,
      {
        id: crypto.randomUUID(),
        name: "",
        organization: "",
        issueDate: "",
        credentialId: "",
        credentialUrl: "",
      },
    ],
  }));
}

function removeCertification(certificationId) {
  setResume((previous) => {
    if (previous.certifications.length === 1) {
      return previous;
    }

    return {
      ...previous,
      certifications: previous.certifications.filter(
        (item) => item.id !== certificationId
      ),
    };
  });
}
function updateLanguageField(
  languageId,
  field,
  value
) {
  setResume((previous) => ({
    ...previous,
    languages: previous.languages.map((item) =>
      item.id === languageId
        ? {
            ...item,
            [field]: value,
          }
        : item
    ),
  }));
}

function addLanguage() {
  setResume((previous) => ({
    ...previous,
    languages: [
      ...previous.languages,
      {
        id: crypto.randomUUID(),
        name: "",
        proficiency: "Intermediate",
      },
    ],
  }));
}

function removeLanguage(languageId) {
  setResume((previous) => {
    if (previous.languages.length === 1) {
      return previous;
    }

    return {
      ...previous,
      languages: previous.languages.filter(
        (item) => item.id !== languageId
      ),
    };
  });
}

function updateAchievementField(field, value) {
  setResume((previous) => ({
    ...previous,
    achievements: {
      ...previous.achievements,
      [field]: value,
    },
  }));
}

  function updateResumeAppearance(field, value) {
    setResume((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleSave() {
    const resumeToSave = {
      ...resume,
      ownerId: user?.id || resume.ownerId,
      title:
        resume.title.trim() ||
        `${resume.personal.fullName || "My Resume"}`,
      role:
        resume.experience[0]?.position ||
        "Professional Resume",
    };

    const savedResume = savedResumeId
      ? updateResume(savedResumeId, resumeToSave)
      : createResume(resumeToSave);

    if (savedResume) {
      setResume((previous) => ({
        ...previous,
        ...savedResume,
      }));
      setSavedResumeId(savedResume.id);
      if (user) {
        localStorage.removeItem(`resumeai_draft_${user.id}`);
      }
      setSaveMessage("Saved successfully");

      window.setTimeout(() => {
        setSaveMessage("");
      }, 2500);
    }
  }

  function togglePreviewMode() {
  setPreviewMode((current) => !current);
}
function handlePrintResume() {
  window.print();
}

async function handleDownloadPDF() {
  const resumeElement = document.querySelector(".builder-preview-paper");

  if (!resumeElement) {
    return;
  }

  const pdfClone = resumeElement.cloneNode(true);

  // Remove any CSS that html2canvas may not understand.
  pdfClone.querySelectorAll("*").forEach((element) => {
    element.style.setProperty("color", "#222222", "important");
    element.style.setProperty("background-color", "#ffffff", "important");
    element.style.setProperty("border-color", "#d9dee7", "important");
    element.style.setProperty("box-shadow", "none", "important");
  });

  pdfClone.style.setProperty(
    "background-color",
    "#ffffff",
    "important"
  );

  const pdfContainer = document.createElement("div");

  pdfContainer.style.position = "fixed";
  pdfContainer.style.left = "-100000px";
  pdfContainer.style.top = "0";
  pdfContainer.style.width = "794px";
  pdfContainer.style.backgroundColor = "#ffffff";

  pdfContainer.appendChild(pdfClone);
  document.body.appendChild(pdfContainer);

  const fileName =
    `${resume.personal.fullName || "My Resume"}`
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9-_]/g, "");

  const options = {
    margin: 0,
    filename: `${fileName || "My-Resume"}.pdf`,
    image: {
      type: "jpeg",
      quality: 0.98,
    },
    html2canvas: {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
    },
  };

  try {
    await html2pdf()
      .set(options)
      .from(pdfClone)
      .save();
  } finally {
    pdfContainer.remove();
  }
}
  return (
    <div
  className={`builder-page ${
    previewMode ? "builder-preview-mode" : ""
  }`}
>
      <style>{`
      .builder-preview-mode .builder-form-panel {
  display: none;
}

.builder-preview-mode .builder-workspace {
  grid-template-columns: minmax(0, 1fr);
}

.builder-preview-mode .builder-preview-panel {
  width: min(100%, 1000px);
  max-width: 1000px;
  margin: 0 auto;
}

.builder-preview-mode .builder-preview-paper {
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 18px 50px rgba(31, 41, 55, 0.12);
}

.builder-preview-mode .builder-preview-heading {
  max-width: 1000px;
  margin-left: auto;
  margin-right: auto;
}
        .builder-header-button-active {
          border-color: ${resume.color};
          color: ${resume.color};
          background: rgba(99, 91, 255, 0.06);
        }

        .builder-save-message {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #16834f;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

.builder-skill-input-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: end;
  gap: 12px;
  width: 100%;
}

.builder-skill-name-field,
.builder-skill-type-field,
.builder-skill-proficiency-field {
  min-width: 0;
  width: 100%;
}

.builder-skill-name-field select,
.builder-skill-type-field select,
.builder-skill-proficiency-field select {
  width: 100%;
  box-sizing: border-box;
}

.builder-skill-add-button {
  width: 100%;
  min-height: 44px;
  white-space: nowrap;
}

        .builder-skill-name-field,
        .builder-skill-type-field,
        .builder-skill-proficiency-field {
          min-width: 0;
        }

        .builder-skill-add-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 44px;
          padding: 0 16px;
          border: 1px solid ${resume.color};
          border-radius: 10px;
          background: ${resume.color};
          color: #ffffff;
          font-size: 12px;
          font-weight: 800;
          white-space: nowrap;
          transition: 0.2s ease;
        }

        .builder-skill-add-button:hover {
          transform: translateY(-1px);
          filter: brightness(0.97);
        }

        .builder-skill-helper {
          margin: 10px 0 0;
          color: #7b8495;
          font-size: 11px;
        }

        .builder-skill-message {
          margin: 7px 0 0;
          color: #c2410c;
          font-size: 11px;
          font-weight: 700;
        }

        .builder-skills-list {
          display: grid;
          gap: 12px;
          margin-top: 18px;
        }

        .builder-skill-card {
          padding: 14px 15px;
          border: 1px solid #e1e5ec;
          border-radius: 12px;
          background: #ffffff;
          transition: 0.2s ease;
        }

        .builder-skill-card:hover {
          border-color: ${resume.color};
          box-shadow: 0 5px 18px rgba(31, 41, 55, 0.06);
        }

        .builder-skill-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }

        .builder-skill-card-info {
          min-width: 0;
        }

        .builder-skill-card-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 0 0 auto;
        }

        .builder-skill-card-title {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 7px;
        }

        .builder-skill-card-title strong {
          color: #273247;
          font-size: 13px;
        }

        .builder-skill-type-badge {
          display: inline-flex;
          align-items: center;
          padding: 3px 7px;
          border-radius: 999px;
          background: color-mix(in srgb, ${resume.color} 9%, white);
          color: ${resume.color};
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .builder-skill-proficiency-select {
          width: 145px;
          min-height: 36px;
          padding: 0 10px;
          border: 1px solid #dce1e9;
          border-radius: 8px;
          background: #ffffff;
          color: #39445a;
          font-size: 11px;
          font-weight: 700;
        }

        .builder-skill-remove-button {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border: 1px solid #eceff3;
          border-radius: 8px;
          background: #ffffff;
          color: #8b93a3;
        }

        .builder-skill-remove-button:hover {
          border-color: #f1b7b7;
          background: #fff6f6;
          color: #c24141;
        }

        .builder-skill-progress-row {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 10px;
          margin-top: 12px;
        }

        .builder-skill-progress {
          width: 100%;
          height: 8px;
          overflow: hidden;
          border-radius: 999px;
          background: #e9ecf1;
        }

        .builder-skill-progress span {
          display: block;
          height: 100%;
          border-radius: inherit;
          transition: width 0.25s ease;
        }

        .builder-skill-progress-value {
          min-width: 38px;
          color: ${resume.color};
          font-size: 11px;
          font-weight: 800;
          text-align: right;
        }

        .builder-skill-empty {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 16px;
          border: 1px dashed #d9dee7;
          border-radius: 12px;
          color: #7b8495;
        }

        .builder-skill-empty svg {
          color: ${resume.color};
          flex: 0 0 auto;
        }

        .builder-skill-empty p {
          margin: 0;
          font-size: 11px;
        }

        .builder-language-proficiency-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 8px;
        }

        .builder-language-proficiency-heading label {
          margin: 0;
        }

        .builder-language-proficiency-heading strong {
          color: ${resume.color};
          font-size: 12px;
        }

        .builder-language-progress {
          width: 100%;
          height: 9px;
          overflow: hidden;
          border-radius: 999px;
          background: #e7eaf0;
        }

        .builder-language-progress span {
          display: block;
          height: 100%;
          border-radius: inherit;
          transition: width 0.25s ease;
        }

        .builder-language-progress-labels {
          display: flex;
          justify-content: space-between;
          margin-top: 7px;
          color: #8a92a2;
          font-size: 10px;
        }

        .builder-preview-skill-lines {
          display: grid;
          gap: 10px;
        }

        .builder-preview-skill-item {
          width: 100%;
        }

        .builder-preview-skill-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 4px;
        }

        .builder-preview-skill-top strong {
          color: #343d4f;
          font-size: 10px;
        }

        .builder-preview-skill-top span {
          color: #7d8698;
          font-size: 9px;
        }

        .builder-preview-skill-bar {
          width: 100%;
          height: 5px;
          overflow: hidden;
          border-radius: 999px;
          background: #e8ebf0;
        }

        .builder-preview-skill-bar span {
          display: block;
          height: 100%;
          border-radius: inherit;
          transition: width 0.25s ease;
        }

        .builder-preview-language-item {
          margin-bottom: 13px;
        }

        .builder-preview-language-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 5px;
        }

        .builder-preview-language-top span {
          color: #7d8698;
          font-size: 10px;
        }

        .builder-preview-language-bar {
          width: 100%;
          height: 5px;
          overflow: hidden;
          border-radius: 999px;
          background: #e8ebf0;
        }

        .builder-preview-language-bar span {
          display: block;
          height: 100%;
          border-radius: inherit;
        }

        .builder-customize-panel {
          margin: 0 24px 8px;
          padding: 20px;
          border: 1px solid #e2e6ee;
          border-radius: 14px;
          background: #f9fafc;
          animation: builderCustomizeIn 0.2s ease;
        }

        .builder-customize-heading {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 22px;
        }

        .builder-customize-heading > div:last-child {
          min-width: 0;
        }

        .builder-customize-heading span {
          display: block;
          margin-bottom: 4px;
          color: ${resume.color};
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.1em;
        }

        .builder-customize-heading h2 {
          margin: 0 0 4px;
          color: #222c3e;
          font-size: 17px;
        }

        .builder-customize-heading p {
          margin: 0;
          color: #737d90;
          font-size: 12px;
          line-height: 1.55;
        }

        .builder-customize-group + .builder-customize-group {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #e6e9ef;
        }

        .builder-customize-label {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 11px;
          color: #30384a;
          font-size: 12px;
        }

        .builder-customize-label svg {
          color: ${resume.color};
        }

        .builder-template-options {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }

        .builder-template-option {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          padding: 11px;
          border: 1px solid #dfe3eb;
          border-radius: 10px;
          background: #ffffff;
          color: #30384a;
          text-align: left;
          transition: 0.2s ease;
        }

        .builder-template-option:hover {
          border-color: ${resume.color};
          transform: translateY(-1px);
        }

        .builder-template-option-active {
          border-color: ${resume.color};
          box-shadow: 0 0 0 2px rgba(99, 91, 255, 0.08);
        }

        .builder-template-option > svg {
          flex: 0 0 auto;
          color: ${resume.color};
        }

        .builder-template-option-copy {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .builder-template-option-copy strong {
          font-size: 12px;
        }

        .builder-template-option-copy small {
          margin-top: 2px;
          overflow: hidden;
          color: #8a92a2;
          font-size: 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .builder-template-mini {
          position: relative;
          flex: 0 0 auto;
          width: 35px;
          height: 45px;
          padding: 7px 5px;
          overflow: hidden;
          border: 1px solid #d9dee7;
          border-radius: 3px;
          background: #ffffff;
        }

        .builder-template-mini span {
          display: block;
          height: 3px;
          margin-bottom: 4px;
          border-radius: 2px;
          background: #d8dde6;
        }

        .builder-template-mini span:first-child {
          width: 75%;
          height: 5px;
          background: var(--resume-accent);
        }

        .builder-template-mini-modern {
          border-left: 4px solid var(--resume-accent);
        }

        .builder-template-mini-modern span:first-child {
          width: 85%;
        }

        .builder-template-mini-minimal {
          padding-top: 11px;
          border-color: #e1e4ea;
        }

        .builder-template-mini-minimal span:first-child {
          background: #475569;
        }
          .builder-template-mini-executive {
  border-top: 4px solid var(--resume-accent);
  padding-top: 9px;
}

.builder-template-mini-executive span:first-child {
  width: 90%;
}

.builder-template-mini-creative {
  border-left: 4px solid var(--resume-accent);
  border-radius: 6px;
}

.builder-template-mini-creative span:first-child {
  width: 60%;
  height: 7px;
}

.builder-template-mini-tech {
  border-left: 4px solid var(--resume-accent);
  background: #f8fafc;
}

.builder-template-mini-tech span:first-child {
  width: 85%;
}

.builder-template-mini-elegant {
  border-top: 2px solid var(--resume-accent);
  border-radius: 6px;
  padding-top: 10px;
}

.builder-template-mini-elegant span:first-child {
  width: 70%;
  background: #475569;
}

        .builder-color-options {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 9px;
        }

        .builder-color-swatch {
          width: 30px;
          height: 30px;
          display: grid;
          place-items: center;
          border: 2px solid #ffffff;
          border-radius: 50%;
          color: #ffffff;
          box-shadow: 0 0 0 1px #d8dce4;
        }

        .builder-color-swatch:hover,
        .builder-color-swatch-active {
          box-shadow: 0 0 0 2px #ffffff, 0 0 0 3px currentColor;
        }

        .builder-color-swatch svg {
          font-size: 14px;
          stroke-width: 3;
        }

        .builder-custom-color-input {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #6f788b;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .builder-custom-color-input input {
          width: 30px;
          height: 30px;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
        }

        .builder-preview-template-classic {
          border-top: 6px solid var(--resume-accent);
        }

        .builder-preview-template-classic .builder-preview-paper-header h2,
        .builder-preview-template-classic .builder-preview-content h3 {
          color: var(--resume-accent);
        }

        .builder-preview-template-modern {
          border-left: 7px solid var(--resume-accent);
        }

        .builder-preview-template-modern .builder-preview-paper-header {
          background: color-mix(in srgb, var(--resume-accent) 6%, white);
        }

        .builder-preview-template-modern .builder-preview-paper-header h2,
        .builder-preview-template-modern .builder-preview-content h3 {
          color: var(--resume-accent);
        }

        .builder-preview-template-modern .builder-preview-divider {
          background: color-mix(in srgb, var(--resume-accent) 22%, #e7eaf0);
        }

        .builder-preview-template-minimal {
          border-top: 1px solid #e2e6ed;
          box-shadow: none;
        }

        .builder-preview-template-minimal .builder-preview-paper-header {
          padding-bottom: 4px;
        }

        .builder-preview-template-minimal .builder-preview-divider {
          margin: 12px 0 22px;
          background: transparent;
        }

        .builder-preview-template-minimal .builder-preview-content h3 {
          color: var(--resume-accent);
          font-size: 11px;
          letter-spacing: 0.14em;
        }

        @keyframes builderCustomizeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 900px) {
          .builder-skill-input-row {
            grid-template-columns: 1fr 1fr;
          }

          .builder-skill-name-field {
            grid-column: 1 / -1;
          }

          .builder-skill-add-button {
            width: 100%;
          }

          .builder-template-options {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .builder-skill-input-row {
            grid-template-columns: 1fr;
          }

          .builder-skill-name-field {
            grid-column: auto;
          }

          .builder-skill-card-top {
            align-items: flex-start;
          }

          .builder-skill-proficiency-select {
            width: 125px;
          }

          .builder-skill-progress-row {
            grid-template-columns: 1fr;
          }

          .builder-skill-progress-value {
            text-align: left;
          }

          .builder-customize-panel {
            margin: 0 14px 8px;
            padding: 15px;
          }
        }
          @media print {
  body {
    background: #ffffff !important;
  }

  .builder-header,
  .builder-form-panel,
  .builder-preview-heading {
    display: none !important;
  }

  .builder-page {
    min-height: auto !important;
    background: #ffffff !important;
  }

  .builder-workspace {
    display: block !important;
    min-height: auto !important;
    padding: 0 !important;
  }

  .builder-preview-panel {
    display: block !important;
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    background: #ffffff !important;
  }

  .builder-preview-area {
    padding: 0 !important;
    background: #ffffff !important;
  }

  .builder-preview-paper {
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    box-shadow: none !important;
    border-radius: 0 !important;
  }

  .builder-preview-paper-header,
  .builder-preview-content {
    break-inside: avoid;
  }
}
  /* =========================================================
   MOBILE RESPONSIVE RESUME BUILDER
   Keeps LIVE PREVIEW visible on every screen size
   ========================================================= */

/* Large tablets / smaller laptops */
@media (max-width: 1100px) {
  .builder-workspace {
    grid-template-columns: minmax(320px, 0.9fr) minmax(380px, 1.1fr);
  }

  .builder-preview-panel {
    min-width: 0;
  }

  .builder-preview-area {
    overflow-x: auto;
    overflow-y: auto;
  }

  .builder-preview-paper {
    width: min(100%, 794px);
    min-width: 0;
  }
}


/* =========================================================
   TABLET
   769px - 900px
   ========================================================= */

@media (max-width: 900px) {
  .builder-header {
    padding: 0 16px;
  }

  .builder-header-left {
    min-width: 0;
  }

  .builder-brand {
    min-width: 0;
  }

  .builder-brand > div:last-child {
    min-width: 0;
  }

  .builder-brand strong,
  .builder-brand span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .builder-header-actions {
    gap: 6px;
  }

  .builder-header-actions button {
    padding: 8px 10px;
  }

  /*
    Keep both editor and preview visible.
    Give the preview enough room to remain usable.
  */
  .builder-workspace {
    grid-template-columns: minmax(280px, 0.82fr) minmax(360px, 1.18fr);
  }

  .builder-form-panel {
    min-width: 0;
  }

  .builder-preview-panel {
    min-width: 0;
    overflow: hidden;
  }

  .builder-preview-area {
    width: 100%;
    overflow-x: auto;
    overflow-y: auto;
    padding: 16px;
  }

  .builder-preview-paper {
    width: 100%;
    max-width: 794px;
    min-width: 0;
  }

  .builder-preview-paper-header {
    gap: 16px;
  }

  .builder-customize-panel {
    margin-left: 16px;
    margin-right: 16px;
  }

  .builder-template-options {
    grid-template-columns: 1fr 1fr;
  }
}


/* =========================================================
   MOBILE / SMALL TABLET
   576px - 768px
   ========================================================= */

@media (max-width: 768px) {
  .builder-page {
    min-height: 100vh;
    overflow-x: hidden;
  }

  .builder-header {
    min-height: 62px;
    padding: 0 12px;
  }

  .builder-header-left {
    gap: 8px;
  }

  .builder-back-button {
    width: 36px;
    height: 36px;
  }

  .builder-brand-icon {
    width: 34px;
    height: 34px;
  }

  .builder-brand strong {
    font-size: 13px;
  }

  .builder-brand span {
    font-size: 9px;
  }

  /*
    Stack the builder vertically.

    IMPORTANT:
    The preview remains directly underneath the editor.
    It is NOT hidden.
  */
  .builder-workspace {
    display: flex;
    flex-direction: column;
    min-height: auto;
  }

  .builder-form-panel {
    width: 100%;
    max-height: none;
    height: auto;
    overflow: visible;
  }

  .builder-preview-panel {
    width: 100%;
    min-width: 0;
    border-left: 0;
    border-top: 1px solid #e5e8ee;
  }

  .builder-preview-area {
    width: 100%;
    min-width: 0;
    padding: 18px 12px 28px;
    overflow-x: hidden;
    overflow-y: visible;
  }

  /*
    The A4 preview scales down naturally while remaining visible.
  */
  .builder-preview-paper {
    width: 100%;
    max-width: 794px;
    min-width: 0;
    margin-left: auto;
    margin-right: auto;
    transform: none;
  }

  .builder-preview-heading {
    padding: 14px 16px;
  }

  .builder-preview-heading h2 {
    font-size: 16px;
  }

  .builder-preview-heading span {
    font-size: 9px;
  }

  .builder-customize-panel {
    margin: 0 12px 8px;
  }

  .builder-template-options {
    grid-template-columns: 1fr 1fr;
  }

  .builder-skill-input-row {
    grid-template-columns: 1fr 1fr;
  }

  .builder-skill-name-field {
    grid-column: 1 / -1;
  }

  .builder-skill-add-button {
    width: 100%;
  }
}


/* =========================================================
   575px AND BELOW
   ========================================================= */

@media (max-width: 575px) {
  .builder-header {
    min-height: 58px;
    padding: 0 10px;
  }

  .builder-header-left {
    gap: 7px;
  }

  .builder-back-button {
    width: 34px;
    height: 34px;
  }

  .builder-brand-icon {
    width: 32px;
    height: 32px;
  }

  .builder-brand strong {
    font-size: 12px;
  }

  .builder-brand span {
    display: none;
  }

  .builder-header-actions {
    gap: 4px;
  }

  .builder-header-actions button {
    min-width: 34px;
    min-height: 34px;
    padding: 7px;
  }

  /*
    Hide button text where possible but keep icons.
    This prevents the header from overflowing.
  */
  .builder-header-actions button span {
    display: none;
  }

  .builder-form-section {
    padding: 16px 12px;
  }

  .builder-form-section-heading {
    gap: 9px;
  }

  .builder-form-section-heading h2 {
    font-size: 16px;
  }

  .builder-form-section-heading p {
    font-size: 11px;
  }

  .builder-form-grid {
    grid-template-columns: 1fr;
  }

  .builder-field-full {
    grid-column: auto;
  }

  .builder-repeatable-card {
    padding: 13px;
  }

  .builder-repeatable-card-header {
    gap: 10px;
  }

  .builder-repeatable-card-header h3 {
    font-size: 13px;
  }

  .builder-skill-input-row {
    grid-template-columns: 1fr;
  }

  .builder-skill-name-field {
    grid-column: auto;
  }

  .builder-skill-add-button {
    width: 100%;
  }

  .builder-skill-card-top {
    flex-direction: column;
    align-items: stretch;
  }

  .builder-skill-card-actions {
    justify-content: flex-end;
  }

  .builder-skill-proficiency-select {
    width: 100%;
  }

  .builder-skill-progress-row {
    grid-template-columns: 1fr;
  }

  .builder-skill-progress-value {
    text-align: left;
  }

  .builder-customize-panel {
    margin: 0 10px 8px;
    padding: 14px;
  }

  .builder-customize-heading h2 {
    font-size: 15px;
  }

  .builder-customize-heading p {
    font-size: 11px;
  }

  .builder-template-options {
    grid-template-columns: 1fr;
  }

  .builder-template-option {
    min-height: 58px;
  }

  /*
    Live preview gets the full mobile width.
  */
  .builder-preview-panel {
    width: 100%;
  }

  .builder-preview-area {
    padding: 12px 8px 24px;
  }

  .builder-preview-paper {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .builder-preview-paper-header {
    padding: 20px 18px;
    gap: 12px;
  }

  .builder-preview-paper-header h2 {
    font-size: 21px;
  }

  .builder-preview-paper-header p {
    font-size: 10px;
  }

  .builder-preview-content {
    padding: 18px;
  }

  .builder-preview-content h3 {
    font-size: 10px;
  }

  .builder-preview-content p {
    font-size: 9px;
    line-height: 1.55;
  }

  .builder-preview-photo {
    width: 54px;
    height: 54px;
    flex: 0 0 54px;
  }

  .builder-preview-experience-header,
  .builder-preview-education-item,
  .builder-preview-project-header,
  .builder-preview-certification-header {
    gap: 8px;
  }

  .builder-preview-experience-header strong,
  .builder-preview-education-main strong,
  .builder-preview-project-header strong,
  .builder-preview-certification-header strong {
    font-size: 9px;
  }

  .builder-preview-experience-header span,
  .builder-preview-education-main span,
  .builder-preview-certification-header span {
    font-size: 8px;
  }

  .builder-preview-experience-header small,
  .builder-preview-education-item > small,
  .builder-preview-certification-header small {
    font-size: 7px;
  }

  .builder-preview-skill-top strong {
    font-size: 8px;
  }

  .builder-preview-skill-top span {
    font-size: 7px;
  }

  .builder-preview-language-top strong {
    font-size: 8px;
  }

  .builder-preview-language-top span {
    font-size: 7px;
  }

  .builder-preview-project-tech {
    font-size: 7px;
  }

  .builder-preview-project-item p {
    font-size: 8px;
  }

  .builder-preview-credential-link {
    font-size: 8px;
  }
}


/* =========================================================
   375px AND BELOW
   ========================================================= */

@media (max-width: 375px) {
  .builder-header {
    padding: 0 8px;
  }

  .builder-brand-icon {
    width: 30px;
    height: 30px;
  }

  .builder-brand strong {
    font-size: 11px;
  }

  .builder-header-actions {
    gap: 2px;
  }

  .builder-header-actions button {
    width: 32px;
    min-width: 32px;
    height: 32px;
    padding: 6px;
  }

  .builder-form-section {
    padding: 14px 10px;
  }

  .builder-preview-area {
    padding: 8px 5px 20px;
  }

  /*
    Keep the A4 document completely inside the viewport.
  */
  .builder-preview-paper {
    width: 100%;
    max-width: 100%;
    border-radius: 4px;
  }

  .builder-preview-paper-header {
    padding: 17px 14px;
  }

  .builder-preview-paper-header h2 {
    font-size: 18px;
  }

  .builder-preview-content {
    padding: 14px;
  }

  .builder-preview-photo {
    width: 46px;
    height: 46px;
    flex-basis: 46px;
  }

  .builder-preview-contact {
    font-size: 7px;
  }

  .builder-preview-content h3 {
    font-size: 9px;
    margin-bottom: 7px;
  }

  .builder-preview-content p {
    font-size: 8px;
  }

  .builder-preview-skill-bar,
  .builder-preview-language-bar {
    height: 4px;
  }

  .builder-preview-skill-lines {
    gap: 7px;
  }

  .builder-preview-language-item {
    margin-bottom: 9px;
  }

  .builder-preview-project-tech {
    font-size: 6px;
  }

  .builder-preview-project-item p {
    font-size: 7px;
  }
}


/* =========================================================
   PREVIEW MODE
   Must remain full-width on mobile
   ========================================================= */

@media (max-width: 768px) {
  .builder-preview-mode .builder-workspace {
    display: block;
  }

  .builder-preview-mode .builder-preview-panel {
    width: 100%;
    max-width: 100%;
    margin: 0;
    border-top: 0;
  }

  .builder-preview-mode .builder-preview-area {
    padding: 14px 8px 30px;
  }

  .builder-preview-mode .builder-preview-paper {
    width: 100%;
    max-width: 794px;
    margin-left: auto;
    margin-right: auto;
  }

  .builder-preview-mode .builder-preview-heading {
    width: 100%;
    max-width: 794px;
    padding-left: 8px;
    padding-right: 8px;
  }
}
      `}
      
      </style>
      <header className="builder-header">
        <div className="builder-header-left">
          <button
            type="button"
            className="builder-back-button"
            onClick={() => navigate("/dashboard")}
            aria-label="Back to dashboard"
          >
            <FiArrowLeft />
          </button>

          <div className="builder-brand">
            <div className="builder-brand-icon">
              <FiFileText />
            </div>

            <div>
              <strong>ResumeAI</strong>
              <span>Resume Builder</span>
            </div>
          </div>
        </div>

        <div className="builder-header-center">
          <span>Editing</span>
          <strong>{resume.title}</strong>
        </div>

        <div className="builder-header-actions">
          <button
  type="button"
  className={`builder-header-button ${
    previewMode ? "builder-header-button-active" : ""
  }`}
  onClick={togglePreviewMode}
>
  <FiEye />
  {previewMode ? "Back to Editor" : "Preview"}
</button>

          <button
            type="button"
            className={`builder-header-button ${
              showCustomize ? "builder-header-button-active" : ""
            }`}
            onClick={() => setShowCustomize((previous) => !previous)}
            aria-expanded={showCustomize}
          >
            <FiSettings />
            Customize
          </button>
<button
  type="button"
  className="builder-header-button"
  onClick={handlePrintResume}
>
  <FiFileText />
  Print
</button>

<button
  type="button"
  className="builder-header-button"
  onClick={handleDownloadPDF}
>
  <FiDownload />
  Download PDF
</button>

          <button
            type="button"
            className="builder-save-button"
            onClick={handleSave}
          >
            <FiSave />
            Save
          </button>

          {saveMessage && (
            <span className="builder-save-message" role="status">
              <FiCheck />
              {saveMessage}
            </span>
          )}
        </div>
      </header>

      <main className="builder-workspace">
        <section className="builder-form-panel">
          <div className="builder-panel-heading">
            <div>
              <span>RESUME BUILDER</span>
              <h1>Build your resume</h1>
            </div>
          </div>

         <div className="builder-section-list">
  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "personal"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("personal")}
  >
    <span>01</span>
    Personal Information
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "summary"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("summary")}
  >
    <span>02</span>
    Professional Summary
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "education"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("education")}
  >
    <span>03</span>
    Education
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "skills"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("skills")}
  >
    <span>04</span>
    Skills
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "experience"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("experience")}
  >
    <span>05</span>
    Experience
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "projects"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("projects")}
  >
    <span>06</span>
    Projects
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "certifications"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("certifications")}
  >
    <span>07</span>
    Certifications
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "languages"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("languages")}
  >
    <span>08</span>
    Languages
  </button>

  <button
    type="button"
    className={`builder-section-button ${
      activeSection === "achievements"
        ? "builder-section-button-active"
        : ""
    }`}
    onClick={() => scrollToSection("achievements")}
  >
    <span>09</span>
    Achievements
  </button>
</div>
          {showCustomize && (
            <div className="builder-customize-panel">
              <div className="builder-customize-heading">
                <div className="builder-form-section-icon">
                  <FiSettings />
                </div>
                <div>
                  <span>CUSTOMIZE</span>
                  <h2>Resume appearance</h2>
                  <p>Switch templates and update your accent color anytime.</p>
                </div>
              </div>

              <div className="builder-customize-group">
                <div className="builder-customize-label">
                  <FiFileText />
                  <strong>Template</strong>
                </div>

                <div className="builder-template-options">
                  {[
                    {
                      id: "classic",
                      name: "Classic",
                      description: "Traditional and professional",
                    },
                    {
                      id: "modern",
                      name: "Modern",
                      description: "Clean with a strong accent",
                    },
                    {
                      id: "minimal",
                      name: "Minimal",
                      description: "Simple and spacious",
                    },
                    {
    id: "executive",
    name: "Executive",
    description: "Premium and sophisticated",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold and visually distinctive",
  },
  {
    id: "tech",
    name: "Tech",
    description: "Structured for technology roles",
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Refined and polished",
  },
                  ].map((template) => (
                    <button
                      type="button"
                      key={template.id}
                      className={`builder-template-option ${
                        resume.template === template.id
                          ? "builder-template-option-active"
                          : ""
                      }`}
                      onClick={() =>
                        updateResumeAppearance("template", template.id)
                      }
                      aria-pressed={resume.template === template.id}
                    >
                      <span
                        className={`builder-template-mini builder-template-mini-${template.id}`}
                        style={{ "--resume-accent": resume.color }}
                      >
                        <span></span>
                        <span></span>
                        <span></span>
                      </span>
                      <span className="builder-template-option-copy">
                        <strong>{template.name}</strong>
                        <small>{template.description}</small>
                      </span>
                      {resume.template === template.id && <FiCheck />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="builder-customize-group">
                <div className="builder-customize-label">
                  <FiType />
                  <strong>Accent Color</strong>
                </div>

                <div className="builder-color-options">
                  {[
                    "#635bff",
                    "#2563eb",
                    "#0f766e",
                    "#b45309",
                    "#be185d",
                    "#334155",
                  ].map((color) => (
                    <button
                      type="button"
                      key={color}
                      className={`builder-color-swatch ${
                        resume.color === color
                          ? "builder-color-swatch-active"
                          : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => updateResumeAppearance("color", color)}
                      aria-label={`Use ${color} accent color`}
                      aria-pressed={resume.color === color}
                    >
                      {resume.color === color && <FiCheck />}
                    </button>
                  ))}

                  <label className="builder-custom-color-input">
                    <input
                      type="color"
                      value={resume.color}
                      onChange={(event) =>
                        updateResumeAppearance("color", event.target.value)
                      }
                      aria-label="Choose custom accent color"
                    />
                    <span>Custom</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* PERSONAL INFORMATION */}

         <div
  id="personal"
  className="builder-form-content"
>
            <div className="builder-form-section-heading">
              <div className="builder-form-section-icon">
                <FiUser />
              </div>

              <div>
                <h2>Personal Information</h2>

                <p>
                  Add your contact details and basic
                  professional information.
                </p>
              </div>
            </div>

            <div className="builder-form-grid">
              <div className="builder-field builder-field-full">
                <label>Profile Photo</label>

                <div className="builder-photo-upload">
                  <div className="builder-photo-preview">
                    {resume.personal.photo ? (
                      <img
                        src={resume.personal.photo}
                        alt="Profile preview"
                      />
                    ) : (
                      <FiUser />
                    )}
                  </div>

                  <div className="builder-photo-upload-content">
                    <strong>
                      {resume.personal.photo
                        ? "Profile photo selected"
                        : "Add a profile photo"}
                    </strong>

                    <span>
                      JPG, PNG, or WEBP. Recommended square
                      image.
                    </span>

                    <div className="builder-photo-actions">
                      <button
                        type="button"
                        onClick={() =>
                          photoInputRef.current?.click()
                        }
                      >
                        <FiUpload />

                        {resume.personal.photo
                          ? "Change Photo"
                          : "Upload Photo"}
                      </button>

                      {resume.personal.photo && (
                        <button
                          type="button"
                          className="builder-photo-remove"
                          onClick={removePhoto}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handlePhotoChange}
                    hidden
                  />
                </div>
              </div>

              <div className="builder-field builder-field-full">
                <label htmlFor="resume-full-name">
                  Full Name
                </label>

                <input
                  id="resume-full-name"
                  type="text"
                  value={resume.personal.fullName}
                  onChange={(event) =>
                    updatePersonalField(
                      "fullName",
                      event.target.value
                    )
                  }
                  placeholder="e.g. Alex Morgan"
                />
              </div>

              <div className="builder-field">
                <label htmlFor="resume-email">
                  Email Address
                </label>

                <input
                  id="resume-email"
                  type="email"
                  value={resume.personal.email}
                  onChange={(event) =>
                    updatePersonalField(
                      "email",
                      event.target.value
                    )
                  }
                  placeholder="e.g. alex@email.com"
                />
              </div>

              <div className="builder-field">
                <label htmlFor="resume-phone">
                  Phone Number
                </label>

                <input
                  id="resume-phone"
                  type="tel"
                  value={resume.personal.phone}
                  onChange={(event) =>
                    updatePersonalField(
                      "phone",
                      event.target.value
                    )
                  }
                  placeholder="e.g. +1 234 567 890"
                />
              </div>

              <div className="builder-field builder-field-full">
                <label htmlFor="resume-address">
                  Address
                </label>

                <input
                  id="resume-address"
                  type="text"
                  value={resume.personal.address}
                  onChange={(event) =>
                    updatePersonalField(
                      "address",
                      event.target.value
                    )
                  }
                  placeholder="e.g. New York, USA"
                />
              </div>

              <div className="builder-field">
                <label htmlFor="resume-linkedin">
                  LinkedIn
                </label>

                <input
                  id="resume-linkedin"
                  type="url"
                  value={resume.personal.linkedin}
                  onChange={(event) =>
                    updatePersonalField(
                      "linkedin",
                      event.target.value
                    )
                  }
                  placeholder="https://linkedin.com/in/..."
                />
              </div>

              <div className="builder-field">
                <label htmlFor="resume-github">
                  GitHub
                </label>

                <input
                  id="resume-github"
                  type="url"
                  value={resume.personal.github}
                  onChange={(event) =>
                    updatePersonalField(
                      "github",
                      event.target.value
                    )
                  }
                  placeholder="https://github.com/..."
                />
              </div>

              <div className="builder-field builder-field-full">
                <label htmlFor="resume-website">
                  Personal Website
                  <span>Optional</span>
                </label>

                <input
                  id="resume-website"
                  type="url"
                  value={resume.personal.website}
                  onChange={(event) =>
                    updatePersonalField(
                      "website",
                      event.target.value
                    )
                  }
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>
          </div>

          {/* PROFESSIONAL SUMMARY */}

          <div
  id="summary"
  className="builder-form-content"
>
            <div className="builder-form-section-heading">
              <div className="builder-form-section-icon">
                <FiFileText />
              </div>

              <div>
                <h2>Professional Summary</h2>

                <p>
                  Write a short introduction that highlights
                  your experience, strengths, and career goals.
                </p>
              </div>
            </div>

            <div className="builder-summary-field">
              <div className="builder-summary-label-row">
                <label htmlFor="resume-summary">
                  Professional Summary
                </label>

                <span>
                  {resume.summary.length} characters
                </span>
              </div>

              <textarea
                id="resume-summary"
                value={resume.summary}
                onChange={(event) =>
                  updateSummary(event.target.value)
                }
                placeholder="Example: Frontend Developer with experience building responsive and user-friendly web applications using React, JavaScript, HTML, and CSS. Passionate about creating clean digital experiences and solving real-world problems."
                rows="8"
              />

              <div className="builder-summary-footer">
                <span>
                  Keep your summary concise and focused on
                  your strongest professional qualities.
                </span>

                <button type="button">
                  <FiStar />
                  Improve with AI
                </button>
              </div>
            </div>
          </div>

          {/* EDUCATION */}

          <div
  id="education"
  className="builder-form-content"
>
            <div className="builder-form-section-heading">
              <div className="builder-form-section-icon">
                <FiBookOpen />
              </div>

              <div>
                <h2>Education</h2>

                <p>
                  Add your academic qualifications,
                  institutions, study period, and grades.
                </p>
              </div>
            </div>

            <div className="builder-repeatable-list">
              {resume.education.map((education, index) => (
                <div
                  className="builder-repeatable-card"
                  key={education.id}
                >
                  <div className="builder-repeatable-card-header">
                    <div>
                      <span>
                        EDUCATION {index + 1}
                      </span>

                      <h3>
                        {education.degree ||
                          `Education ${index + 1}`}
                      </h3>
                    </div>

                    {resume.education.length > 1 && (
                      <button
                        type="button"
                        className="builder-remove-button"
                        onClick={() =>
                          removeEducation(education.id)
                        }
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="builder-form-grid">
                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`degree-${education.id}`}
                      >
                        Degree / Qualification
                      </label>

                     <select
  id={`degree-${education.id}`}
  value={education.degree}
  onChange={(event) =>
    updateEducationField(
      education.id,
      "degree",
      event.target.value
    )
  }
>
  <option value="">
    Select degree / qualification
  </option>

  {DEGREE_OPTIONS.map((degree) => (
    <option key={degree} value={degree}>
      {degree}
    </option>
  ))}
</select>
                    </div>

                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`institution-${education.id}`}
                      >
                        College / University
                      </label>

                      <input
                        id={`institution-${education.id}`}
                        type="text"
                        value={education.institution}
                        onChange={(event) =>
                          updateEducationField(
                            education.id,
                            "institution",
                            event.target.value
                          )
                        }
                        placeholder="e.g. ABC University"
                      />
                    </div>

                    <div className="builder-field">
                      <label
                        htmlFor={`start-year-${education.id}`}
                      >
                        Start Year
                      </label>

 <input
  id={`start-year-${education.id}`}
  type="month"
  value={education.startYear || ""}
  onChange={(event) =>
    updateEducationField(
      education.id,
      "startYear",
      event.target.value
    )
  }
/>
                    </div>

                    <div className="builder-field">
                      <label
                        htmlFor={`end-year-${education.id}`}
                      >
                        End Year
                      </label>
<input
  id={`end-year-${education.id}`}
  type="month"
  value={education.endYear || ""}
  onChange={(event) =>
    updateEducationField(
      education.id,
      "endYear",
      event.target.value
    )
  }
/>
                    </div>

                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`score-${education.id}`}
                      >
                        Percentage / CGPA
                      </label>

                      <input
                        id={`score-${education.id}`}
                        type="text"
                        value={education.score}
                        onChange={(event) =>
                          updateEducationField(
                            education.id,
                            "score",
                            event.target.value
                          )
                        }
                        placeholder="e.g. 8.5 CGPA or 85%"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="builder-add-button"
              onClick={addEducation}
            >
              <FiPlus />
              Add Education
            </button>
          </div>

          {/* SKILLS */}

          <div
            id="skills"
            className="builder-form-content"
          >
            <div className="builder-form-section-heading">
              <div className="builder-form-section-icon">
                <FiStar />
              </div>

              <div>
                <h2>Skills</h2>

                <p>
                  Choose from common technical and soft skills, then set a proficiency level for each one.
                </p>
              </div>
            </div>

            <div className="builder-skill-input-area">
              <div className="builder-skill-input-row">
                <div className="builder-field builder-skill-name-field">
                  <label htmlFor="resume-skill">Skill</label>

                  <select
                    id="resume-skill"
                    value={skillInput}
                    onChange={(event) => {
                      setSkillInput(event.target.value);
                      setSkillMessage("");
                    }}
                  >
                    <option value="">Select a skill</option>
                    {SKILL_OPTIONS[skillType].map((skill) => (
                      <option value={skill} key={skill}>
                        {skill}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="builder-field builder-skill-type-field">
                  <label htmlFor="resume-skill-type">Skill Type</label>

                  <select
                    id="resume-skill-type"
                    value={skillType}
                    onChange={(event) => {
                      setSkillType(event.target.value);
                      setSkillInput("");
                      setSkillMessage("");
                    }}
                  >
                    <option value="Technical">Technical</option>
                    <option value="Soft">Soft</option>
                  </select>
                </div>

                <div className="builder-field builder-skill-proficiency-field">
                  <label htmlFor="resume-skill-proficiency">Proficiency</label>

                  <select
                    id="resume-skill-proficiency"
                    value={skillProficiency}
                    onChange={(event) =>
                      setSkillProficiency(event.target.value)
                    }
                  >
                    {PROFICIENCY_OPTIONS.map((option) => (
                      <option value={option.label} key={option.label}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  className="builder-skill-add-button"
                  onClick={addSkill}
                >
                  <FiPlus />
                  Add Skill
                </button>
              </div>

              <p className="builder-skill-helper">
                Select a skill, choose its type and proficiency, then click Add Skill.
              </p>

              {skillMessage && (
                <p className="builder-skill-message" role="alert">
                  {skillMessage}
                </p>
              )}
            </div>

            <div className="builder-skills-list">
              {resume.skills.length > 0 ? (
                resume.skills.map((skill) => {
                  const proficiency = skill.proficiency || "Intermediate";
                  const proficiencyValue =
                    skill.proficiencyValue || getProficiencyValue(proficiency);

                  return (
                    <div className="builder-skill-card" key={skill.id}>
                      <div className="builder-skill-card-top">
                        <div className="builder-skill-card-info">
                          <div className="builder-skill-card-title">
                            <strong>{skill.name}</strong>
                            <span className="builder-skill-type-badge">
                              {skill.type || "Technical"}
                            </span>
                          </div>
                        </div>

                        <div className="builder-skill-card-actions">
                          <select
                            className="builder-skill-proficiency-select"
                            value={proficiency}
                            onChange={(event) =>
                              updateSkillProficiency(
                                skill.id,
                                event.target.value
                              )
                            }
                            aria-label={`Set proficiency for ${skill.name}`}
                          >
                            {PROFICIENCY_OPTIONS.map((option) => (
                              <option value={option.label} key={option.label}>
                                {option.label}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            className="builder-skill-remove-button"
                            onClick={() => removeSkill(skill.id)}
                            aria-label={`Remove ${skill.name}`}
                            title={`Remove ${skill.name}`}
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </div>

                      <div className="builder-skill-progress-row">
                        <div
                          className="builder-skill-progress"
                          role="progressbar"
                          aria-valuenow={proficiencyValue}
                          aria-valuemin="0"
                          aria-valuemax="100"
                          aria-label={`${skill.name} proficiency`}
                        >
                          <span
                            style={{
                              width: `${proficiencyValue}%`,
                              background: `linear-gradient(90deg, ${resume.color}, ${resume.color}cc)`,
                            }}
                          ></span>
                        </div>

                        <span className="builder-skill-progress-value">
                          {proficiencyValue}%
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="builder-skill-empty">
                  <FiStar />
                  <p>Your selected skills and proficiency levels will appear here.</p>
                </div>
              )}
            </div>
          </div>

          {/* WORK EXPERIENCE */}

          <div
            id="experience"
            className="builder-form-content"
          >
            <div className="builder-form-section-heading">
              <div className="builder-form-section-icon">
                <FiBriefcase />
              </div>

              <div>
                <h2>Work Experience</h2>

                <p>
                  Add your professional experience,
                  responsibilities, and career history.
                </p>
              </div>
            </div>

            <div className="builder-repeatable-list">
              {resume.experience.map((experience, index) => (
                <div
                  className="builder-repeatable-card"
                  key={experience.id}
                >
                  <div className="builder-repeatable-card-header">
                    <div>
                      <span>
                        EXPERIENCE {index + 1}
                      </span>

                      <h3>
                        {experience.position ||
                          `Experience ${index + 1}`}
                      </h3>
                    </div>

                    {resume.experience.length > 1 && (
                      <button
                        type="button"
                        className="builder-remove-button"
                        onClick={() =>
                          removeExperience(
                            experience.id
                          )
                        }
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="builder-form-grid">
                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`company-${experience.id}`}
                      >
                        Company
                      </label>

                      <input
                        id={`company-${experience.id}`}
                        type="text"
                        value={experience.company}
                        onChange={(event) =>
                          updateExperienceField(
                            experience.id,
                            "company",
                            event.target.value
                          )
                        }
                        placeholder="e.g. ABC Technologies"
                      />
                    </div>

                    <div className="builder-field">
                      <label
                        htmlFor={`position-${experience.id}`}
                      >
                        Position
                      </label>

                      <input
                        id={`position-${experience.id}`}
                        type="text"
                        value={experience.position}
                        onChange={(event) =>
                          updateExperienceField(
                            experience.id,
                            "position",
                            event.target.value
                          )
                        }
                        placeholder="e.g. Frontend Developer"
                      />
                    </div>

                    <div className="builder-field">
                      <label
                        htmlFor={`duration-${experience.id}`}
                      >
                        Duration
                      </label>

                      <input
                        id={`duration-${experience.id}`}
                        type="text"
                        value={experience.duration}
                        onChange={(event) =>
                          updateExperienceField(
                            experience.id,
                            "duration",
                            event.target.value
                          )
                        }
                        placeholder="e.g. Jan 2024 – Present"
                      />
                    </div>

                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`responsibilities-${experience.id}`}
                      >
                        Responsibilities
                      </label>

                      <textarea
                        id={`responsibilities-${experience.id}`}
                        value={experience.responsibilities}
                        onChange={(event) =>
                          updateExperienceField(
                            experience.id,
                            "responsibilities",
                            event.target.value
                          )
                        }
                        placeholder="Describe your key responsibilities, contributions, and achievements..."
                        rows="6"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="builder-add-button"
              onClick={addExperience}
            >
              <FiPlus />
              Add Experience
            </button>
          </div>

          {/* PROJECTS */}

          <div
            id="projects"
            className="builder-form-content"
          >
            <div className="builder-form-section-heading">
              <div className="builder-form-section-icon">
                <FiFileText />
              </div>

              <div>
                <h2>Projects</h2>

                <p>
                  Showcase important projects, technologies,
                  and links to your work.
                </p>
              </div>
            </div>

            <div className="builder-repeatable-list">
              {resume.projects.map((project, index) => (
                <div
                  className="builder-repeatable-card"
                  key={project.id}
                >
                  <div className="builder-repeatable-card-header">
                    <div>
                      <span>
                        PROJECT {index + 1}
                      </span>

                      <h3>
                        {project.title ||
                          `Project ${index + 1}`}
                      </h3>
                    </div>

                    {resume.projects.length > 1 && (
                      <button
                        type="button"
                        className="builder-remove-button"
                        onClick={() =>
                          removeProject(project.id)
                        }
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="builder-form-grid">
                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`project-title-${project.id}`}
                      >
                        Project Title
                      </label>

                      <input
                        id={`project-title-${project.id}`}
                        type="text"
                        value={project.title}
                        onChange={(event) =>
                          updateProjectField(
                            project.id,
                            "title",
                            event.target.value
                          )
                        }
                        placeholder="e.g. AI Resume Builder"
                      />
                    </div>

                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`project-description-${project.id}`}
                      >
                        Project Description
                      </label>

                      <textarea
                        id={`project-description-${project.id}`}
                        value={project.description}
                        onChange={(event) =>
                          updateProjectField(
                            project.id,
                            "description",
                            event.target.value
                          )
                        }
                        placeholder="Describe what you built, the problem it solves, and your contribution..."
                        rows="6"
                      />
                    </div>

                    <div className="builder-field builder-field-full">
                      <label
                        htmlFor={`project-technologies-${project.id}`}
                      >
                        Technologies Used
                      </label>

                      <input
                        id={`project-technologies-${project.id}`}
                        type="text"
                        value={project.technologies}
                        onChange={(event) =>
                          updateProjectField(
                            project.id,
                            "technologies",
                            event.target.value
                          )
                        }
                        placeholder="e.g. React, JavaScript, CSS, Vite"
                      />
                    </div>

                    <div className="builder-field">
                      <label
                        htmlFor={`project-github-${project.id}`}
                      >
                        GitHub Link
                      </label>

                      <div className="builder-input-with-icon">
                        <FiGithub />

                        <input
                          id={`project-github-${project.id}`}
                          type="url"
                          value={project.github}
                          onChange={(event) =>
                            updateProjectField(
                              project.id,
                              "github",
                              event.target.value
                            )
                          }
                          placeholder="https://github.com/..."
                        />
                      </div>
                    </div>

                    <div className="builder-field">
                      <label
                        htmlFor={`project-live-${project.id}`}
                      >
                        Live Project Link
                      </label>

                      <div className="builder-input-with-icon">
                        <FiGlobe />

                        <input
                          id={`project-live-${project.id}`}
                          type="url"
                          value={project.liveLink}
                          onChange={(event) =>
                            updateProjectField(
                              project.id,
                              "liveLink",
                              event.target.value
                            )
                          }
                          placeholder="https://yourproject.com"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="builder-add-button"
              onClick={addProject}
            >
              <FiPlus />
              Add Project
            </button>
          </div>
          {/* CERTIFICATIONS */}

<div
  id="certifications"
  className="builder-form-content"
>
  <div className="builder-form-section-heading">
    <div className="builder-form-section-icon">
      <FiFileText />
    </div>

    <div>
      <h2>Certifications</h2>

      <p>
        Add professional certifications, credentials, and
        verification links.
      </p>
    </div>
  </div>

  <div className="builder-repeatable-list">
    {resume.certifications.map(
      (certification, index) => (
        <div
          className="builder-repeatable-card"
          key={certification.id}
        >
          <div className="builder-repeatable-card-header">
            <div>
              <span>
                CERTIFICATION {index + 1}
              </span>

              <h3>
                {certification.name ||
                  `Certification ${index + 1}`}
              </h3>
            </div>

            {resume.certifications.length > 1 && (
              <button
                type="button"
                className="builder-remove-button"
                onClick={() =>
                  removeCertification(
                    certification.id
                  )
                }
              >
                Remove
              </button>
            )}
          </div>

          <div className="builder-form-grid">
            <div className="builder-field builder-field-full">
              <label
                htmlFor={`certification-name-${certification.id}`}
              >
                Certification Name
              </label>

              <input
                id={`certification-name-${certification.id}`}
                type="text"
                value={certification.name}
                onChange={(event) =>
                  updateCertificationField(
                    certification.id,
                    "name",
                    event.target.value
                  )
                }
                placeholder="e.g. Meta Front-End Developer Certificate"
              />
            </div>

            <div className="builder-field">
              <label
                htmlFor={`certification-organization-${certification.id}`}
              >
                Issuing Organization
              </label>

              <input
                id={`certification-organization-${certification.id}`}
                type="text"
                value={certification.organization}
                onChange={(event) =>
                  updateCertificationField(
                    certification.id,
                    "organization",
                    event.target.value
                  )
                }
                placeholder="e.g. Meta"
              />
            </div>

            <div className="builder-field">
              <label
                htmlFor={`certification-date-${certification.id}`}
              >
                Issue Date
              </label>

              <input
                id={`certification-date-${certification.id}`}
                type="text"
                value={certification.issueDate}
                onChange={(event) =>
                  updateCertificationField(
                    certification.id,
                    "issueDate",
                    event.target.value
                  )
                }
                placeholder="e.g. August 2026"
              />
            </div>

            <div className="builder-field">
              <label
                htmlFor={`certification-id-${certification.id}`}
              >
                Credential ID
                <span>Optional</span>
              </label>

              <input
                id={`certification-id-${certification.id}`}
                type="text"
                value={certification.credentialId}
                onChange={(event) =>
                  updateCertificationField(
                    certification.id,
                    "credentialId",
                    event.target.value
                  )
                }
                placeholder="e.g. ABC123XYZ"
              />
            </div>

            <div className="builder-field">
              <label
                htmlFor={`certification-url-${certification.id}`}
              >
                Credential URL
                <span>Optional</span>
              </label>

              <div className="builder-input-with-icon">
                <FiGlobe />

                <input
                  id={`certification-url-${certification.id}`}
                  type="url"
                  value={certification.credentialUrl}
                  onChange={(event) =>
                    updateCertificationField(
                      certification.id,
                      "credentialUrl",
                      event.target.value
                    )
                  }
                  placeholder="https://example.com/certificate"
                />
              </div>
            </div>
          </div>
        </div>
      )
    )}
  </div>

  <button
    type="button"
    className="builder-add-button"
    onClick={addCertification}
  >
    <FiPlus />
    Add Certification
  </button>
</div>
{/* LANGUAGES */}

<div
  id="languages"
  className="builder-form-content"
>
  <div className="builder-form-section-heading">
    <div className="builder-form-section-icon">
      <FiFileText />
    </div>

    <div>
      <h2>Languages</h2>
      <p>Add the languages you speak and show your proficiency level.</p>
    </div>
  </div>

  <div className="builder-repeatable-list">
    {resume.languages.map((language, index) => {
      const proficiencyValue = getProficiencyValue(language.proficiency);

      return (
        <div className="builder-repeatable-card" key={language.id}>
          <div className="builder-repeatable-card-header">
            <div>
              <span>LANGUAGE {index + 1}</span>
              <h3>{language.name || `Language ${index + 1}`}</h3>
            </div>

            {resume.languages.length > 1 && (
              <button
                type="button"
                className="builder-remove-button"
                onClick={() => removeLanguage(language.id)}
              >
                Remove
              </button>
            )}
          </div>

          <div className="builder-form-grid">
            <div className="builder-field">
              <label htmlFor={`language-name-${language.id}`}>Language</label>
              <select
                id={`language-name-${language.id}`}
                value={language.name}
                onChange={(event) =>
                  updateLanguageField(language.id, "name", event.target.value)
                }
              >
                <option value="">Select a language</option>
                {LANGUAGE_OPTIONS.map((languageOption) => (
                  <option value={languageOption} key={languageOption}>
                    {languageOption}
                  </option>
                ))}
              </select>
            </div>

            <div className="builder-field">
              <label htmlFor={`language-proficiency-${language.id}`}>
                Proficiency
              </label>
              <select
                id={`language-proficiency-${language.id}`}
                value={language.proficiency}
                onChange={(event) =>
                  updateLanguageField(
                    language.id,
                    "proficiency",
                    event.target.value
                  )
                }
              >
                {PROFICIENCY_OPTIONS.map((option) => (
                  <option value={option.label} key={option.label}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="builder-field builder-field-full">
              <div className="builder-language-proficiency-heading">
                <label>Proficiency Level</label>
                <strong>{proficiencyValue}%</strong>
              </div>

              <div
                className="builder-language-progress"
                role="progressbar"
                aria-valuenow={proficiencyValue}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label={`${language.proficiency} proficiency`}
              >
                <span
                  style={{
                    width: `${proficiencyValue}%`,
                    background: `linear-gradient(90deg, ${resume.color}, ${resume.color}cc)`,
                  }}
                ></span>
              </div>

              <div className="builder-language-progress-labels">
                <span>Beginner</span>
                <span>Intermediate</span>
                <span>Native</span>
              </div>
            </div>
          </div>
        </div>
      );
    })}
  </div>

  <button type="button" className="builder-add-button" onClick={addLanguage}>
    <FiPlus />
    Add Language
  </button>
</div>
          {/* ACHIEVEMENTS */}

          <div
  id="achievements"
  className="builder-form-content"
>
            <div className="builder-form-section-heading">
              <div className="builder-form-section-icon">
                <FiStar />
              </div>

              <div>
                <h2>Achievements</h2>

                <p>
                  Highlight awards, competitions, hackathons, and
                  volunteer experiences.
                </p>
              </div>
            </div>

            <div className="builder-achievements-list">
              <div className="builder-field">
                <label htmlFor="achievement-awards">
                  Awards
                  <span>Optional</span>
                </label>

                <textarea
                  id="achievement-awards"
                  value={resume.achievements.awards}
                  onChange={(event) =>
                    updateAchievementField(
                      "awards",
                      event.target.value
                    )
                  }
                  placeholder="e.g. Employee of the Month, Academic Excellence Award..."
                  rows="5"
                />
              </div>

              <div className="builder-field">
                <label htmlFor="achievement-competitions">
                  Competitions
                  <span>Optional</span>
                </label>

                <textarea
                  id="achievement-competitions"
                  value={resume.achievements.competitions}
                  onChange={(event) =>
                    updateAchievementField(
                      "competitions",
                      event.target.value
                    )
                  }
                  placeholder="e.g. Winner of National Coding Competition..."
                  rows="5"
                />
              </div>

              <div className="builder-field">
                <label htmlFor="achievement-hackathons">
                  Hackathons
                  <span>Optional</span>
                </label>

                <textarea
                  id="achievement-hackathons"
                  value={resume.achievements.hackathons}
                  onChange={(event) =>
                    updateAchievementField(
                      "hackathons",
                      event.target.value
                    )
                  }
                  placeholder="e.g. 2nd place at XYZ Hackathon..."
                  rows="5"
                />
              </div>

              <div className="builder-field">
                <label htmlFor="achievement-volunteer">
                  Volunteer Work
                  <span>Optional</span>
                </label>

                <textarea
                  id="achievement-volunteer"
                  value={resume.achievements.volunteerWork}
                  onChange={(event) =>
                    updateAchievementField(
                      "volunteerWork",
                      event.target.value
                    )
                  }
                  placeholder="e.g. Volunteer mentor for a community coding program..."
                  rows="5"
                />
              </div>
            </div>
          </div>
        </section>

        {/* LIVE PREVIEW */}

        <section className="builder-preview-panel">
          <div className="builder-preview-heading">
            <div>
              <span>LIVE PREVIEW</span>

              <h2>Resume Preview</h2>
            </div>

            <span className="builder-live-indicator">
              <i></i>
              Live
            </span>
          </div>

          <div className="builder-preview-area">
            <div
              className={`builder-preview-paper builder-preview-template-${resume.template}`}
              style={{ "--resume-accent": resume.color }}
            >
              <div className="builder-preview-paper-header">
                <div>
                  <h2>
                    {resume.personal.fullName ||
                      "Your Name"}
                  </h2>

                  <p>
                    {resume.personal.email ||
                      "Professional Title"}
                  </p>

                  {(resume.personal.phone ||
                    resume.personal.address) && (
                    <small className="builder-preview-contact">
                      {resume.personal.phone}

                      {resume.personal.phone &&
                        resume.personal.address
                        ? " • "
                        : ""}

                      {resume.personal.address}
                    </small>
                  )}
                </div>

                <div className="builder-preview-photo">
                  {resume.personal.photo ? (
                    <img
                      src={resume.personal.photo}
                      alt="Profile"
                    />
                  ) : (
                    <FiUser />
                  )}
                </div>
              </div>

              <div className="builder-preview-divider"></div>

              <div className="builder-preview-content">
                {/* PROFILE */}

                <section>
                  <h3>PROFILE</h3>

                  <p>
                    {resume.summary ||
                      "Your professional summary will appear here. Add a concise introduction that highlights your experience, strengths, and career goals."}
                  </p>
                </section>

                {/* EXPERIENCE */}

                <section>
                  <h3>EXPERIENCE</h3>

                  <div className="builder-preview-experience-list">
                    {resume.experience.map((experience) => {
                      const hasExperience =
                        experience.company ||
                        experience.position ||
                        experience.duration ||
                        experience.responsibilities;

                      if (!hasExperience) {
                        return null;
                      }

                      return (
                        <div
                          className="builder-preview-experience-item"
                          key={experience.id}
                        >
                          <div className="builder-preview-experience-header">
                            <div>
                              <strong>
                                {experience.position ||
                                  "Position"}
                              </strong>

                              <span>
                                {experience.company ||
                                  "Company"}
                              </span>
                            </div>

                            {experience.duration && (
                              <small>
                                {experience.duration}
                              </small>
                            )}
                          </div>

                          {experience.responsibilities && (
                            <p>
                              {experience.responsibilities}
                            </p>
                          )}
                        </div>
                      );
                    })}

                    {!resume.experience.some(
                      (experience) =>
                        experience.company ||
                        experience.position ||
                        experience.duration ||
                        experience.responsibilities
                    ) && (
                      <p className="builder-preview-empty-text">
                        Your work experience will appear here.
                      </p>
                    )}
                  </div>
                </section>

                {/* EDUCATION */}

                <section>
                  <h3>EDUCATION</h3>

                  <div className="builder-preview-education-list">
                    {resume.education.map((education) => {
                      const hasEducation =
                        education.degree ||
                        education.institution ||
                        education.startYear ||
                        education.endYear ||
                        education.score;

                      if (!hasEducation) {
                        return null;
                      }

                      return (
                        <div
                          className="builder-preview-education-item"
                          key={education.id}
                        >
                          <div className="builder-preview-education-main">
                            <strong>
                              {education.degree ||
                                "Degree / Qualification"}
                            </strong>

                            <span>
                              {education.institution ||
                                "College / University"}
                            </span>
                          </div>

                          {(education.startYear ||
                            education.endYear) && (
                            <small>
                             {education.startYear
  ? education.startYear.slice(0, 4)
  : ""}

{education.startYear &&
  education.endYear
  ? " – "
  : ""}

{education.endYear
  ? education.endYear.slice(0, 4)
  : ""}
                            </small>
                          )}

                          {education.score && (
                            <small>
                              {education.score}
                            </small>
                          )}
                        </div>
                      );
                    })}

                    {!resume.education.some(
                      (education) =>
                        education.degree ||
                        education.institution ||
                        education.startYear ||
                        education.endYear ||
                        education.score
                    ) && (
                      <p className="builder-preview-empty-text">
                        Your education details will appear
                        here.
                      </p>
                    )}
                  </div>
                </section>

                {/* SKILLS */}

                <section>
                  <h3>SKILLS</h3>

                  {resume.skills.length > 0 ? (
                    <div className="builder-preview-skill-lines">
                      {resume.skills.map((skill) => {
                        const proficiency = skill.proficiency || "Intermediate";
                        const proficiencyValue =
                          skill.proficiencyValue || getProficiencyValue(proficiency);

                        return (
                          <div
                            className="builder-preview-skill-item"
                            key={skill.id}
                          >
                            <div className="builder-preview-skill-top">
                              <strong>{skill.name}</strong>
                              <span>{proficiency}</span>
                            </div>

                            <div className="builder-preview-skill-bar">
                              <span
                                style={{
                                  width: `${proficiencyValue}%`,
                                  background: resume.color,
                                }}
                              ></span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="builder-preview-empty-text">
                      Your skills will appear here.
                    </p>
                  )}
                </section>

                {/* PROJECTS */}

                <section>
                  <h3>PROJECTS</h3>

                  <div className="builder-preview-project-list">
                    {resume.projects.map((project) => {
                      const hasProject =
                        project.title ||
                        project.description ||
                        project.technologies ||
                        project.github ||
                        project.liveLink;

                      if (!hasProject) {
                        return null;
                      }

                      return (
                        <div
                          className="builder-preview-project-item"
                          key={project.id}
                        >
                          <div className="builder-preview-project-header">
                            <strong>
                              {project.title ||
                                "Project Title"}
                            </strong>
<div className="builder-preview-project-links">
  {project.github && (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open GitHub for ${project.title || "project"}`}
      title="Open GitHub"
    >
      <FiGithub />
    </a>
  )}

  {project.liveLink && (
    <a
      href={project.liveLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open live project for ${project.title || "project"}`}
      title="Open live project"
    >
      <FiGlobe />
    </a>
  )}
</div>
                          </div>

                          {project.technologies && (
                            <span className="builder-preview-project-tech">
                              {project.technologies}
                            </span>
                          )}

                          {project.description && (
                            <p>
                              {project.description}
                            </p>
                          )}
                        </div>
                      );
                    })}

                    {!resume.projects.some(
                      (project) =>
                        project.title ||
                        project.description ||
                        project.technologies ||
                        project.github ||
                        project.liveLink
                    ) && (
                      <p className="builder-preview-empty-text">
                        Your projects will appear here.
                      </p>
                    )}
                  </div>
                </section>
                {/* CERTIFICATIONS */}

<section>
  <h3>CERTIFICATIONS</h3>

  <div className="builder-preview-certification-list">
    {resume.certifications.map((certification) => {
      const hasCertification =
        certification.name ||
        certification.organization ||
        certification.issueDate ||
        certification.credentialId ||
        certification.credentialUrl;

      if (!hasCertification) {
        return null;
      }

      return (
        <div
          className="builder-preview-certification-item"
          key={certification.id}
        >
          <div className="builder-preview-certification-header">
            <div>
              <strong>
                {certification.name ||
                  "Certification Name"}
              </strong>

              {certification.organization && (
                <span>
                  {certification.organization}
                </span>
              )}
            </div>

            {certification.issueDate && (
              <small>
                {certification.issueDate}
              </small>
            )}
          </div>

          {certification.credentialId && (
            <p className="builder-preview-credential-id">
              Credential ID: {certification.credentialId}
            </p>
          )}

          {certification.credentialUrl && (
            <a
              className="builder-preview-credential-link"
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGlobe />
              View Credential
            </a>
          )}
        </div>
      );
    })}

    {!resume.certifications.some(
      (certification) =>
        certification.name ||
        certification.organization ||
        certification.issueDate ||
        certification.credentialId ||
        certification.credentialUrl
    ) && (
      <p className="builder-preview-empty-text">
        Your certifications will appear here.
      </p>
    )}
  </div>
</section>

                {/* LANGUAGES */}

                <section>
                  <h3>LANGUAGES</h3>

                  <div className="builder-preview-language-list">
                    {resume.languages.map((language) => {
                      if (!language.name && !language.proficiency) {
                        return null;
                      }

                      const proficiencyValue = getProficiencyValue(language.proficiency);

                      return (
                        <div className="builder-preview-language-item" key={language.id}>
                          <div className="builder-preview-language-top">
                            <strong>{language.name || "Language"}</strong>
                            <span>{language.proficiency}</span>
                          </div>

                          <div className="builder-preview-language-bar">
                            <span
                              style={{
                                width: `${proficiencyValue}%`,
                                background: resume.color,
                              }}
                            ></span>
                          </div>
                        </div>
                      );
                    })}

                    {!resume.languages.some(
                      (language) => language.name || language.proficiency
                    ) && (
                      <p className="builder-preview-empty-text">
                        Your languages will appear here.
                      </p>
                    )}
                  </div>
                </section>

                {/* ACHIEVEMENTS */}

                <section>
                  <h3>ACHIEVEMENTS</h3>

                  <div className="builder-preview-achievement-list">
                    {resume.achievements.awards && (
                      <div className="builder-preview-achievement-item">
                        <strong>Awards</strong>
                        <p>{resume.achievements.awards}</p>
                      </div>
                    )}

                    {resume.achievements.competitions && (
                      <div className="builder-preview-achievement-item">
                        <strong>Competitions</strong>
                        <p>{resume.achievements.competitions}</p>
                      </div>
                    )}

                    {resume.achievements.hackathons && (
                      <div className="builder-preview-achievement-item">
                        <strong>Hackathons</strong>
                        <p>{resume.achievements.hackathons}</p>
                      </div>
                    )}

                    {resume.achievements.volunteerWork && (
                      <div className="builder-preview-achievement-item">
                        <strong>Volunteer Work</strong>
                        <p>{resume.achievements.volunteerWork}</p>
                      </div>
                    )}

                    {!resume.achievements.awards &&
                      !resume.achievements.competitions &&
                      !resume.achievements.hackathons &&
                      !resume.achievements.volunteerWork && (
                        <p className="builder-preview-empty-text">
                          Your achievements will appear here.
                        </p>
                      )}
                  </div>
                </section>

              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ResumeBuilder;