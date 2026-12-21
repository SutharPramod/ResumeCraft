import {
  ChevronsDownUp,
  ChevronsUpDown,
  ListChecks,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { SECTION_ORDER } from '../data/sampleData.js';

export function Sidebar({
  activeTab,
  onChangeTab,
  collapsed,
  resume,
  onJumpToSection,
  onExpandAll,
  onCollapseAll,
  onUpdateSettings,
  onLoadSample,
  onRequestReset,
}) {
  const getSectionCount = (key) => {
    switch (key) {
      case 'social':
        return resume.socialLinks.length;
      case 'experience':
        return resume.experience.length;
      case 'education':
        return resume.education.length;
      case 'projects':
        return resume.projects.length;
      case 'skills':
        return (
          resume.skills.technical.length +
          resume.skills.soft.length +
          resume.skills.languages.length
        );
      case 'certifications':
        return resume.certifications.length;
      default:
        return null;
    }
  };

  if (collapsed) {
    return (
      <aside
        aria-label="Sidebar navigation"
        className="hidden lg:flex flex-col items-center py-3 gap-2 w-14 border-r border-[var(--border-color)] bg-[var(--panel-background)] shrink-0"
      >
        {[
          { id: 'sections', label: 'Sections', icon: ListChecks },
          { id: 'customize', label: 'Format', icon: SlidersHorizontal },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onChangeTab(id)}
            aria-label={label}
            title={label}
            className={`p-2.5 rounded-lg ui-transition ${
              activeTab === id
                ? 'bg-[var(--accent-soft)] text-[var(--accent-color)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            <Icon className="w-4 h-4" />
          </button>
        ))}
      </aside>
    );
  }

  return (
    <aside
      aria-label="Resume Builder Navigation"
      className="flex flex-col h-full w-full lg:w-72 border-r border-[var(--border-color)] bg-[var(--panel-background)] shrink-0"
    >
      {/* Tabs */}
      <div className="p-2 border-b border-[var(--border-color)] grid grid-cols-2 gap-1">
        {[
          { id: 'sections', label: 'Sections', icon: ListChecks },
          { id: 'customize', label: 'Format', icon: SlidersHorizontal },
        ].map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium ui-transition whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-color)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {activeTab === 'sections' && (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Jump to Section
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onExpandAll}
                  title="Expand all sections"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] ui-transition"
                >
                  <ChevronsUpDown className="w-3 h-3" />
                  <span>Expand</span>
                </button>
                <button
                  type="button"
                  onClick={onCollapseAll}
                  title="Collapse all sections"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] ui-transition"
                >
                  <ChevronsDownUp className="w-3 h-3" />
                  <span>Collapse</span>
                </button>
              </div>
            </div>

            <nav className="space-y-1">
              {SECTION_ORDER.map((section) => {
                const count = getSectionCount(section.key);
                return (
                  <button
                    key={section.key}
                    type="button"
                    onClick={() => onJumpToSection(section.key)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition text-left"
                  >
                    <span>{section.label}</span>
                    {count !== null && (
                      <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[var(--border-color)] space-y-2">
              <button
                type="button"
                onClick={onLoadSample}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                <span>Load Sample Resume</span>
              </button>
              <button
                type="button"
                onClick={onRequestReset}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 hover:bg-red-500/10 ui-transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Resume</span>
              </button>
            </div>
          </>
        )}

        {activeTab === 'customize' && (
          <div className="space-y-5">
            <div className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface-subtle)]">
              <span className="block text-xs font-semibold text-[var(--text-primary)]">
                Indian Classic ATS (A4)
              </span>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1 leading-relaxed">
                Single-column black-and-white A4 format (210 × 297 mm) tailored for Indian campus placements and ATS screening.
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border-color)]">
              <span className="block text-xs font-medium text-[var(--text-secondary)] mb-2">
                Text Density
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'compact', label: 'Compact' },
                  { id: 'standard', label: 'Standard' },
                  { id: 'comfortable', label: 'Spacious' },
                ].map((scale) => (
                  <button
                    key={scale.id}
                    type="button"
                    onClick={() => onUpdateSettings({ fontScale: scale.id })}
                    className={`py-2 px-2 rounded-lg text-xs font-medium border ui-transition ${
                      resume.settings.fontScale === scale.id
                        ? 'border-[var(--accent-color)] bg-[var(--accent-soft)] text-[var(--accent-color)]'
                        : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    {scale.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
