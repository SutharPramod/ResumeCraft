import { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Edit3,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Link2,
  ListChecks,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { ConfirmDialog } from './components/ConfirmDialog.jsx';
import { FormSection } from './components/FormSection.jsx';
import { Header } from './components/Header.jsx';
import { PreviewPanel } from './components/PreviewPanel.jsx';
import { CertificationsSection } from './components/sections/CertificationsSection.jsx';
import { EducationSection } from './components/sections/EducationSection.jsx';
import { ExperienceSection } from './components/sections/ExperienceSection.jsx';
import { PersonalSection } from './components/sections/PersonalSection.jsx';
import { ProjectsSection } from './components/sections/ProjectsSection.jsx';
import { SkillsSection } from './components/sections/SkillsSection.jsx';
import { SocialSection } from './components/sections/SocialSection.jsx';
import { SummarySection } from './components/sections/SummarySection.jsx';
import { SettingsModal } from './components/SettingsModal.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { createEmptyResume, createSampleResume } from './data/sampleData.js';
import { useAutosave } from './hooks/useAutosave.js';
import { useResumeHistory } from './hooks/useResumeHistory.js';
import { useTheme } from './hooks/useTheme.js';
import { parseStoredResume, STORAGE_KEY } from './utils/storage.js';

function loadInitialDocument() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = parseStoredResume(raw);
    if (parsed.status === 'ok' && parsed.data) {
      return { resume: parsed.data, hadCorrupted: false };
    }
    if (parsed.status === 'corrupted') {
      return { resume: createSampleResume(), hadCorrupted: true };
    }
  } catch {
    // Ignore storage read errors
  }
  return { resume: createSampleResume(), hadCorrupted: false };
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export default function App() {
  const initialState = useMemo(() => loadInitialDocument(), []);
  const { themeMode, setThemeMode } = useTheme();
  const { resume, updateResume, undo, redo, canUndo, canRedo } = useResumeHistory(
    initialState.resume
  );
  const { saveStatus, lastSavedAt, storageWarning, dismissWarning } = useAutosave(
    resume,
    { hadCorruptedInitialData: initialState.hadCorrupted }
  );

  const [sidebarTab, setSidebarTab] = useState('sections');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileView, setMobileView] = useState('editor');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const [expanded, setExpanded] = useState({
    personal: true,
    social: false,
    summary: true,
    experience: true,
    education: false,
    projects: false,
    skills: false,
    certifications: false,
  });

  const toggleSection = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => {
    setExpanded({
      personal: true,
      social: true,
      summary: true,
      experience: true,
      education: true,
      projects: true,
      skills: true,
      certifications: true,
    });
  };

  const collapseAll = () => {
    setExpanded({
      personal: false,
      social: false,
      summary: false,
      experience: false,
      education: false,
      projects: false,
      skills: false,
      certifications: false,
    });
  };

  const jumpToSection = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: true }));
    setMobileView('editor');
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`section-${key}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleUpdateSettings = (partial) => {
    updateResume(
      (prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }),
      { immediate: true }
    );
  };

  const handleLoadSample = () => {
    const sample = createSampleResume();
    updateResume(
      (prev) => ({
        ...sample,
        settings: prev.settings,
      }),
      { immediate: true }
    );
  };

  const handleConfirmReset = () => {
    const empty = createEmptyResume();
    updateResume(
      (prev) => ({
        ...empty,
        settings: prev.settings,
      }),
      { immediate: true }
    );
    setResetConfirmOpen(false);
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[var(--app-background)] text-[var(--text-primary)]">
      <Header
        resume={resume}
        onChangeResumeName={(name) =>
          updateResume((prev) => ({ ...prev, resumeName: name }), {
            groupKey: 'resumeName',
          })
        }
        saveStatus={saveStatus}
        lastSavedAt={lastSavedAt}
        themeMode={themeMode}
        onChangeTheme={setThemeMode}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        onOpenSettings={() => setSettingsOpen(true)}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
      />

      {storageWarning && (
        <div
          role="status"
          className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/30 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-3"
        >
          <span>{storageWarning}</span>
          <button
            type="button"
            onClick={dismissWarning}
            aria-label="Dismiss warning"
            className="p-1 rounded hover:bg-amber-500/20"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Mobile & Tablet Segmented Switch (< lg) */}
      <div className="lg:hidden px-3 py-2 bg-[var(--panel-background)] border-b border-[var(--border-color)] flex items-center justify-between gap-2 shrink-0">
        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-color)] w-full max-w-md mx-auto"
          role="tablist"
          aria-label="Workspace view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === 'editor'}
            onClick={() => setMobileView('editor')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium ui-transition ${
              mobileView === 'editor'
                ? 'bg-[var(--panel-background)] text-[var(--accent-color)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Editor</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === 'preview'}
            onClick={() => setMobileView('preview')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium ui-transition ${
              mobileView === 'preview'
                ? 'bg-[var(--panel-background)] text-[var(--accent-color)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === 'sections'}
            onClick={() => setMobileView('sections')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium ui-transition ${
              mobileView === 'sections'
                ? 'bg-[var(--panel-background)] text-[var(--accent-color)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            <span>Sections</span>
          </button>
        </div>
      </div>

      {/* Main 3-Zone Workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Sidebar */}
        <div
          className={`${
            mobileView === 'sections' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-auto min-h-0`}
        >
          <Sidebar
            activeTab={sidebarTab}
            onChangeTab={(tab) => {
              setSidebarTab(tab);
              if (sidebarCollapsed) setSidebarCollapsed(false);
            }}
            collapsed={sidebarCollapsed}
            resume={resume}
            onJumpToSection={jumpToSection}
            onExpandAll={expandAll}
            onCollapseAll={collapseAll}
            onUpdateSettings={handleUpdateSettings}
            onLoadSample={handleLoadSample}
            onRequestReset={() => setResetConfirmOpen(true)}
          />
        </div>

        {/* Center Editor Forms */}
        <main
          aria-label="Resume Content Editor"
          className={`${
            mobileView === 'editor' ? 'block' : 'hidden'
          } lg:block flex-1 lg:max-w-[560px] xl:max-w-[600px] overflow-y-auto p-3 sm:p-5 space-y-3 border-r border-[var(--border-color)] bg-[var(--app-background)]`}
        >
          <FormSection
            id="personal"
            title="Personal Details"
            description="Name, headline, and contact channels"
            icon={<User className="w-4 h-4" />}
            isExpanded={expanded.personal}
            onToggle={() => toggleSection('personal')}
          >
            <PersonalSection
              data={resume.personal}
              onChange={(field, value) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    personal: { ...prev.personal, [field]: value },
                  }),
                  { groupKey: `personal-${field}` }
                )
              }
            />
          </FormSection>

          <FormSection
            id="social"
            title="Social & Links"
            description="LinkedIn, GitHub, and portfolio profiles"
            icon={<Link2 className="w-4 h-4" />}
            isExpanded={expanded.social}
            onToggle={() => toggleSection('social')}
            count={resume.socialLinks.length}
          >
            <SocialSection
              items={resume.socialLinks}
              onAdd={() =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    socialLinks: [
                      ...prev.socialLinks,
                      { id: uid('soc'), platform: '', label: '', url: '' },
                    ],
                  }),
                  { immediate: true }
                )
              }
              onRemove={(id) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    socialLinks: prev.socialLinks.filter((item) => item.id !== id),
                  }),
                  { immediate: true }
                )
              }
              onChange={(id, field, value) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    socialLinks: prev.socialLinks.map((item) =>
                      item.id === id ? { ...item, [field]: value } : item
                    ),
                  }),
                  { groupKey: `social-${id}-${field}` }
                )
              }
            />
          </FormSection>

          <FormSection
            id="summary"
            title="Professional Summary"
            description="Concise career overview and core focus"
            icon={<FileText className="w-4 h-4" />}
            isExpanded={expanded.summary}
            onToggle={() => toggleSection('summary')}
          >
            <SummarySection
              value={resume.summary}
              onChange={(value) =>
                updateResume((prev) => ({ ...prev, summary: value }), {
                  groupKey: 'summary',
                })
              }
            />
          </FormSection>

          <FormSection
            id="experience"
            title="Work Experience"
            description="Roles, companies, and measurable impact"
            icon={<Briefcase className="w-4 h-4" />}
            isExpanded={expanded.experience}
            onToggle={() => toggleSection('experience')}
            count={resume.experience.length}
          >
            <ExperienceSection
              items={resume.experience}
              onAdd={() =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    experience: [
                      ...prev.experience,
                      {
                        id: uid('exp'),
                        company: '',
                        role: '',
                        location: '',
                        startDate: '',
                        endDate: '',
                        current: false,
                        bullets: [''],
                      },
                    ],
                  }),
                  { immediate: true }
                )
              }
              onRemove={(id) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    experience: prev.experience.filter((item) => item.id !== id),
                  }),
                  { immediate: true }
                )
              }
              onChange={(id, field, value) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    experience: prev.experience.map((item) =>
                      item.id === id ? { ...item, [field]: value } : item
                    ),
                  }),
                  {
                    groupKey: `exp-${id}-${field}`,
                    immediate: field === 'current',
                  }
                )
              }
            />
          </FormSection>

          <FormSection
            id="education"
            title="Education"
            description="Degrees, universities, and honors"
            icon={<GraduationCap className="w-4 h-4" />}
            isExpanded={expanded.education}
            onToggle={() => toggleSection('education')}
            count={resume.education.length}
          >
            <EducationSection
              items={resume.education}
              onAdd={() =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    education: [
                      ...prev.education,
                      {
                        id: uid('edu'),
                        institution: '',
                        degree: '',
                        field: '',
                        location: '',
                        startDate: '',
                        endDate: '',
                        gpa: '',
                        highlights: '',
                      },
                    ],
                  }),
                  { immediate: true }
                )
              }
              onRemove={(id) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    education: prev.education.filter((item) => item.id !== id),
                  }),
                  { immediate: true }
                )
              }
              onChange={(id, field, value) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    education: prev.education.map((item) =>
                      item.id === id ? { ...item, [field]: value } : item
                    ),
                  }),
                  { groupKey: `edu-${id}-${field}` }
                )
              }
            />
          </FormSection>

          <FormSection
            id="projects"
            title="Projects"
            description="Key builds, open source, and technical links"
            icon={<FolderGit2 className="w-4 h-4" />}
            isExpanded={expanded.projects}
            onToggle={() => toggleSection('projects')}
            count={resume.projects.length}
          >
            <ProjectsSection
              items={resume.projects}
              onAdd={() =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    projects: [
                      ...prev.projects,
                      {
                        id: uid('proj'),
                        name: '',
                        role: '',
                        techStack: '',
                        link: '',
                        date: '',
                        description: '',
                        highlights: [],
                      },
                    ],
                  }),
                  { immediate: true }
                )
              }
              onRemove={(id) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    projects: prev.projects.filter((item) => item.id !== id),
                  }),
                  { immediate: true }
                )
              }
              onChange={(id, field, value) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    projects: prev.projects.map((item) =>
                      item.id === id ? { ...item, [field]: value } : item
                    ),
                  }),
                  { groupKey: `proj-${id}-${field}` }
                )
              }
            />
          </FormSection>

          <FormSection
            id="skills"
            title="Skills & Languages"
            description="Technical stack, competencies, and languages"
            icon={<Wrench className="w-4 h-4" />}
            isExpanded={expanded.skills}
            onToggle={() => toggleSection('skills')}
            count={
              resume.skills.technical.length +
              resume.skills.soft.length +
              resume.skills.languages.length
            }
          >
            <SkillsSection
              skills={resume.skills}
              onUpdateTechnical={(technical) =>
                updateResume(
                  (prev) => ({ ...prev, skills: { ...prev.skills, technical } }),
                  { immediate: true }
                )
              }
              onUpdateSoft={(soft) =>
                updateResume(
                  (prev) => ({ ...prev, skills: { ...prev.skills, soft } }),
                  { immediate: true }
                )
              }
              onAddLanguage={() =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    skills: {
                      ...prev.skills,
                      languages: [
                        ...prev.skills.languages,
                        { id: uid('lang'), name: '', proficiency: '' },
                      ],
                    },
                  }),
                  { immediate: true }
                )
              }
              onRemoveLanguage={(id) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    skills: {
                      ...prev.skills,
                      languages: prev.skills.languages.filter((l) => l.id !== id),
                    },
                  }),
                  { immediate: true }
                )
              }
              onChangeLanguage={(id, field, value) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    skills: {
                      ...prev.skills,
                      languages: prev.skills.languages.map((l) =>
                        l.id === id ? { ...l, [field]: value } : l
                      ),
                    },
                  }),
                  { groupKey: `lang-${id}-${field}` }
                )
              }
            />
          </FormSection>

          <FormSection
            id="certifications"
            title="Certifications"
            description="Licenses, credentials, and verification URLs"
            icon={<Award className="w-4 h-4" />}
            isExpanded={expanded.certifications}
            onToggle={() => toggleSection('certifications')}
            count={resume.certifications.length}
          >
            <CertificationsSection
              items={resume.certifications}
              onAdd={() =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    certifications: [
                      ...prev.certifications,
                      {
                        id: uid('cert'),
                        name: '',
                        issuer: '',
                        date: '',
                        credentialId: '',
                        url: '',
                      },
                    ],
                  }),
                  { immediate: true }
                )
              }
              onRemove={(id) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    certifications: prev.certifications.filter((c) => c.id !== id),
                  }),
                  { immediate: true }
                )
              }
              onChange={(id, field, value) =>
                updateResume(
                  (prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((c) =>
                      c.id === id ? { ...c, [field]: value } : c
                    ),
                  }),
                  { groupKey: `cert-${id}-${field}` }
                )
              }
            />
          </FormSection>
        </main>

        {/* Right Preview Stage */}
        <div
          className={`${
            mobileView === 'preview' ? 'flex' : 'hidden'
          } lg:flex flex-1 min-w-0 min-h-0 flex-col`}
        >
          <PreviewPanel
            resume={resume}
            onInlineUpdate={(updater, groupKey) => updateResume(updater, { groupKey })}
          />
        </div>
      </div>

      {/* Modals */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        resume={resume}
        settings={resume.settings}
        onUpdateSettings={handleUpdateSettings}
        themeMode={themeMode}
        onChangeTheme={setThemeMode}
        onLoadSample={handleLoadSample}
        onRequestReset={() => setResetConfirmOpen(true)}
      />

      <ConfirmDialog
        isOpen={resetConfirmOpen}
        title="Reset resume content?"
        description="This clears all personal details, experience, education, projects, skills, and certifications. You can still use Undo (Ctrl+Z) immediately afterward if needed."
        confirmLabel="Reset Resume"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
}
