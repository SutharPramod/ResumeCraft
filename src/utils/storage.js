import { createEmptyResume } from '../data/sampleData.js';

export const STORAGE_KEY = 'smart-resume-builder:document:v1';
export const THEME_STORAGE_KEY = 'smart-resume-theme';
export const STORAGE_VERSION = 1;

const VALID_SCALES = ['compact', 'standard', 'comfortable'];

function asString(value, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function asBoolean(value, fallback = false) {
  return typeof value === 'boolean' ? value : fallback;
}

function asStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === 'string');
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeSocialLinks(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isPlainObject)
    .map((item, idx) => ({
      id: asString(item.id, `soc-${idx + 1}`),
      platform: asString(item.platform),
      label: asString(item.label),
      url: asString(item.url),
    }));
}

function normalizeExperience(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isPlainObject)
    .map((item, idx) => ({
      id: asString(item.id, `exp-${idx + 1}`),
      company: asString(item.company),
      role: asString(item.role),
      location: asString(item.location),
      startDate: asString(item.startDate),
      endDate: asString(item.endDate),
      current: asBoolean(item.current, false),
      bullets: asStringArray(item.bullets),
    }));
}

function normalizeEducation(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isPlainObject)
    .map((item, idx) => ({
      id: asString(item.id, `edu-${idx + 1}`),
      institution: asString(item.institution),
      degree: asString(item.degree),
      field: asString(item.field),
      location: asString(item.location),
      startDate: asString(item.startDate),
      endDate: asString(item.endDate),
      gpa: asString(item.gpa),
      highlights: asStringArray(item.highlights).join(', ') || asString(item.highlights),
    }));
}

function normalizeProjects(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isPlainObject)
    .map((item, idx) => ({
      id: asString(item.id, `proj-${idx + 1}`),
      name: asString(item.name),
      role: asString(item.role),
      techStack: asString(item.techStack),
      link: asString(item.link),
      date: asString(item.date),
      description: asString(item.description),
      highlights: asStringArray(item.highlights),
    }));
}

function normalizeLanguages(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isPlainObject)
    .map((item, idx) => ({
      id: asString(item.id, `lang-${idx + 1}`),
      name: asString(item.name),
      proficiency: asString(item.proficiency),
    }));
}

function normalizeCertifications(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isPlainObject)
    .map((item, idx) => ({
      id: asString(item.id, `cert-${idx + 1}`),
      name: asString(item.name),
      issuer: asString(item.issuer),
      date: asString(item.date),
      credentialId: asString(item.credentialId),
      url: asString(item.url),
    }));
}

function normalizeSettings(raw, defaults) {
  if (!isPlainObject(raw)) return defaults;
  const fontScale = VALID_SCALES.includes(raw.fontScale)
    ? raw.fontScale
    : defaults.fontScale;

  return {
    template: 'classic-ats',
    paperSize: 'a4',
    fontScale,
  };
}

export function validateAndNormalizeResume(raw) {
  if (!isPlainObject(raw)) return null;

  // Reject objects that don't resemble a resume document at all
  const hasResumeShape =
    'personal' in raw ||
    'experience' in raw ||
    'education' in raw ||
    'resumeName' in raw;
  if (!hasResumeShape) return null;

  const base = createEmptyResume();
  const rawPersonal = isPlainObject(raw.personal) ? raw.personal : {};
  const rawSkills = isPlainObject(raw.skills) ? raw.skills : {};

  return {
    resumeName: asString(raw.resumeName, base.resumeName),
    personal: {
      fullName: asString(rawPersonal.fullName),
      jobTitle: asString(rawPersonal.jobTitle),
      email: asString(rawPersonal.email),
      phone: asString(rawPersonal.phone),
      location: asString(rawPersonal.location),
      website: asString(rawPersonal.website),
    },
    socialLinks: normalizeSocialLinks(raw.socialLinks),
    summary: asString(raw.summary),
    experience: normalizeExperience(raw.experience),
    education: normalizeEducation(raw.education),
    projects: normalizeProjects(raw.projects),
    skills: {
      technical: asStringArray(rawSkills.technical),
      soft: asStringArray(rawSkills.soft),
      languages: normalizeLanguages(rawSkills.languages),
    },
    certifications: normalizeCertifications(raw.certifications),
    settings: normalizeSettings(raw.settings, base.settings),
  };
}

export function parseStoredResume(rawJson) {
  if (!rawJson || !rawJson.trim()) {
    return { status: 'empty' };
  }

  try {
    const parsed = JSON.parse(rawJson);
    if (!isPlainObject(parsed)) {
      return { status: 'corrupted' };
    }

    // Versioned envelope format { schemaVersion, updatedAt, data }
    if ('schemaVersion' in parsed && 'data' in parsed) {
      const normalized = validateAndNormalizeResume(parsed.data);
      if (!normalized) {
        return { status: 'corrupted' };
      }
      return {
        status: 'ok',
        data: normalized,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : undefined,
      };
    }

    // Legacy unversioned direct ResumeData fallback migration
    const legacyNormalized = validateAndNormalizeResume(parsed);
    if (!legacyNormalized) {
      return { status: 'corrupted' };
    }
    return {
      status: 'ok',
      data: legacyNormalized,
    };
  } catch {
    return { status: 'corrupted' };
  }
}

export function serializeResumeDocument(data) {
  const doc = {
    schemaVersion: STORAGE_VERSION,
    updatedAt: new Date().toISOString(),
    data,
  };
  return JSON.stringify(doc);
}

export function isResumeEmpty(data) {
  const p = data.personal;
  const hasPersonal = Boolean(
    p.fullName.trim() ||
      p.jobTitle.trim() ||
      p.email.trim() ||
      p.phone.trim() ||
      p.location.trim() ||
      p.website.trim()
  );
  return (
    !hasPersonal &&
    data.socialLinks.length === 0 &&
    !data.summary.trim() &&
    data.experience.length === 0 &&
    data.education.length === 0 &&
    data.projects.length === 0 &&
    data.skills.technical.length === 0 &&
    data.skills.soft.length === 0 &&
    data.skills.languages.length === 0 &&
    data.certifications.length === 0
  );
}

export function getResumeMetrics(data) {
  const entriesCount =
    data.experience.length +
    data.education.length +
    data.projects.length +
    data.certifications.length;

  const textChunks = [
    data.personal.fullName,
    data.personal.jobTitle,
    data.summary,
    ...data.experience.flatMap((e) => [e.company, e.role, ...e.bullets]),
    ...data.education.flatMap((e) => [e.institution, e.degree, e.field, e.highlights]),
    ...data.projects.flatMap((p) => [p.name, p.description, ...p.highlights]),
    ...data.skills.technical,
    ...data.skills.soft,
    ...data.certifications.map((c) => `${c.name} ${c.issuer}`),
  ];

  const wordCount = textChunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  // Approximate page density based on content weight and scale
  const densityUnit =
    wordCount +
    entriesCount * 35 +
    (data.skills.technical.length + data.skills.soft.length) * 6;
  const estimatedPages = Math.max(1, Math.ceil(densityUnit / 560));

  return { entriesCount, wordCount, estimatedPages };
}
