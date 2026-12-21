import { Plus, Trash2 } from 'lucide-react';
import { InputField } from '../InputField.jsx';

export function ProjectsSection({ items, onAdd, onRemove, onChange }) {
  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <p className="text-xs text-[var(--text-muted)]">
          Showcase notable side projects, open-source work, or key deliverables.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border-color)]">
          {items.map((proj, idx) => (
            <div key={proj.id} className={idx > 0 ? 'pt-4 mt-4' : ''}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {proj.name || `Project ${idx + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(proj.id)}
                  aria-label={`Remove project ${proj.name || idx + 1}`}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 ui-transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InputField
                  label="Project Name"
                  value={proj.name}
                  onChange={(v) => onChange(proj.id, 'name', v)}
                  placeholder="Chronicle Diff Engine"
                />
                <InputField
                  label="Your Role"
                  value={proj.role}
                  onChange={(v) => onChange(proj.id, 'role', v)}
                  placeholder="Creator & Maintainer"
                />
                <InputField
                  label="Tech Stack"
                  value={proj.techStack}
                  onChange={(v) => onChange(proj.id, 'techStack', v)}
                  placeholder="React, Node.js, Canvas"
                />
                <div className="grid grid-cols-2 gap-2">
                  <InputField
                    label="Year / Date"
                    value={proj.date}
                    onChange={(v) => onChange(proj.id, 'date', v)}
                    placeholder="2024"
                  />
                  <InputField
                    label="Project URL"
                    type="url"
                    value={proj.link}
                    onChange={(v) => onChange(proj.id, 'link', v)}
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              <div className="mt-3 space-y-3">
                <InputField
                  label="Summary"
                  value={proj.description}
                  onChange={(v) => onChange(proj.id, 'description', v)}
                  multiline
                  rows={2}
                  placeholder="Describe what the project solves and the architecture..."
                />
                <InputField
                  label="Highlights (one per line)"
                  value={proj.highlights.join('\n')}
                  onChange={(v) => onChange(proj.id, 'highlights', v.split('\n'))}
                  multiline
                  rows={2}
                  placeholder="1,400+ GitHub stars and adopted by 12 teams."
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onAdd}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Add Project</span>
      </button>
    </div>
  );
}
