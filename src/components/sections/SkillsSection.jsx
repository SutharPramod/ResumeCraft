import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { InputField } from '../InputField.jsx';

export function SkillsSection({
  skills,
  onUpdateTechnical,
  onUpdateSoft,
  onAddLanguage,
  onRemoveLanguage,
  onChangeLanguage,
}) {
  const [techInput, setTechInput] = useState('');
  const [softInput, setSoftInput] = useState('');

  const addTechSkill = (e) => {
    if (e) e.preventDefault();
    const cleaned = techInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (cleaned.length === 0) return;
    const merged = Array.from(new Set([...skills.technical, ...cleaned]));
    onUpdateTechnical(merged);
    setTechInput('');
  };

  const addSoftSkill = (e) => {
    if (e) e.preventDefault();
    const cleaned = softInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (cleaned.length === 0) return;
    const merged = Array.from(new Set([...skills.soft, ...cleaned]));
    onUpdateSoft(merged);
    setSoftInput('');
  };

  return (
    <div className="space-y-5">
      {/* Technical Skills */}
      <div>
        <label
          htmlFor="tech-skill-input"
          className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
        >
          Technical Skills (press Enter or comma-separate)
        </label>
        <form onSubmit={addTechSkill} className="flex gap-2">
          <input
            id="tech-skill-input"
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            placeholder="e.g. JavaScript, React, GraphQL"
            className="flex-1 rounded-lg border border-[var(--border-color)] bg-[var(--surface-subtle)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-color)]"
          />
          <button
            type="submit"
            className="px-3 py-2 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition whitespace-nowrap shrink-0"
          >
            Add
          </button>
        </form>

        {skills.technical.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {skills.technical.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-[var(--surface-subtle)] border border-[var(--border-color)] text-[var(--text-primary)]"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateTechnical(skills.technical.filter((s) => s !== skill))
                  }
                  aria-label={`Remove ${skill}`}
                  className="text-[var(--text-muted)] hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Soft Skills */}
      <div className="pt-4 border-t border-[var(--border-color)]">
        <label
          htmlFor="soft-skill-input"
          className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
        >
          Soft Skills & Competencies
        </label>
        <form onSubmit={addSoftSkill} className="flex gap-2">
          <input
            id="soft-skill-input"
            type="text"
            value={softInput}
            onChange={(e) => setSoftInput(e.target.value)}
            placeholder="e.g. System Architecture, Mentorship"
            className="flex-1 rounded-lg border border-[var(--border-color)] bg-[var(--surface-subtle)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-color)]"
          />
          <button
            type="submit"
            className="px-3 py-2 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition whitespace-nowrap shrink-0"
          >
            Add
          </button>
        </form>

        {skills.soft.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {skills.soft.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-[var(--surface-subtle)] border border-[var(--border-color)] text-[var(--text-primary)]"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => onUpdateSoft(skills.soft.filter((s) => s !== skill))}
                  aria-label={`Remove ${skill}`}
                  className="text-[var(--text-muted)] hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Languages */}
      <div className="pt-4 border-t border-[var(--border-color)] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Languages
          </span>
          <button
            type="button"
            onClick={onAddLanguage}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Language</span>
          </button>
        </div>

        {skills.languages.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">
            Optionally list spoken languages and proficiency levels.
          </p>
        ) : (
          <div className="space-y-2.5">
            {skills.languages.map((lang, idx) => (
              <div key={lang.id} className="flex items-end gap-2">
                <div className="flex-1 grid grid-cols-2 gap-2">
                  <InputField
                    label="Language"
                    value={lang.name}
                    onChange={(v) => onChangeLanguage(lang.id, 'name', v)}
                    placeholder="English"
                  />
                  <InputField
                    label="Proficiency"
                    value={lang.proficiency}
                    onChange={(v) => onChangeLanguage(lang.id, 'proficiency', v)}
                    placeholder="Native / Fluent"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveLanguage(lang.id)}
                  aria-label={`Remove language ${lang.name || idx + 1}`}
                  className="p-2.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-500/10 ui-transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
