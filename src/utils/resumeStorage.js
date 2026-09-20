const RESUMES_KEY = "resumeai_resumes";

export function getResumes() {
  try {
    const storedResumes = localStorage.getItem(RESUMES_KEY);

    return storedResumes ? JSON.parse(storedResumes) : [];
  } catch {
    return [];
  }
}

export function saveResumes(resumes) {
  localStorage.setItem(
    RESUMES_KEY,
    JSON.stringify(resumes)
  );
}

export function getResumeById(resumeId) {
  const resumes = getResumes();

  return (
    resumes.find((resume) => resume.id === resumeId) ||
    null
  );
}

export function createResume(resume) {
  const resumes = getResumes();

  const newResume = {
    ...resume,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveResumes([newResume, ...resumes]);

  return newResume;
}

export function updateResume(resumeId, updates) {
  const resumes = getResumes();

  const updatedResumes = resumes.map((resume) =>
    resume.id === resumeId
      ? {
          ...resume,
          ...updates,
          updatedAt: new Date().toISOString(),
        }
      : resume
  );

  saveResumes(updatedResumes);

  return getResumeById(resumeId);
}

export function deleteResume(resumeId) {
  const resumes = getResumes();

  const updatedResumes = resumes.filter(
    (resume) => resume.id !== resumeId
  );

  saveResumes(updatedResumes);
}

export function duplicateResume(resumeId) {
  const resume = getResumeById(resumeId);

  if (!resume) {
    return null;
  }

  const duplicatedResume = {
    ...resume,
    id: crypto.randomUUID(),
    title: `${resume.title} Copy`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const resumes = getResumes();

  saveResumes([duplicatedResume, ...resumes]);

  return duplicatedResume;
}