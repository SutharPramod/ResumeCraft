import { Plus, Trash2 } from 'lucide-react';
import { InputField } from '../InputField.jsx';

export function ExperienceSection({ items, onAdd, onRemove, onChange }) {
  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <p className="text-xs text-[var(--text-muted)]">
          No work experience added yet. Add roles starting with your most recent position.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border-color)]">
          {items.map((exp, idx) => (
            <div key={exp.id} className={idx > 0 ? 'pt-4 mt-4' : ''}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {exp.role || exp.company || `Position ${idx + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(exp.id)}
                  aria-label={`Remove experience ${exp.role || idx + 1}`}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 ui-transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InputField
                  label="Role / Title"
                  value={exp.role}
                  onChange={(v) => onChange(exp.id, 'role', v)}
                  placeholder="Senior Software Engineer"
                />
                <InputField
                  label="Company"
                  value={exp.company}
                  onChange={(v) => onChange(exp.id, 'company', v)}
                  placeholder="Northstar Cloud Systems"
                />
                <InputField
                  label="Location"
                  value={exp.location}
                  onChange={(v) => onChange(exp.id, 'location', v)}
                  placeholder="San Francisco, CA"
                />
                <div className="grid grid-cols-2 gap-2">
                  <InputField
                    label="Start Date"
                    value={exp.startDate}
                    onChange={(v) => onChange(exp.id, 'startDate', v)}
                    placeholder="Mar 2022"
                  />
                  <InputField
                    label="End Date"
                    value={exp.current ? 'Present' : exp.endDate}
                    onChange={(v) => onChange(exp.id, 'endDate', v)}
                    placeholder="Present"
                    disabled={exp.current}
                  />
                </div>
              </div>

              <label className="mt-2.5 inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => onChange(exp.id, 'current', e.target.checked)}
                  className="rounded border-[var(--border-color)] accent-[var(--accent-color)]"
                />
                <span>I currently work here</span>
              </label>

              <div className="mt-3">
                <InputField
                  label="Key Achievements (one bullet per line)"
                  value={exp.bullets.join('\n')}
                  onChange={(v) => onChange(exp.id, 'bullets', v.split('\n'))}
                  multiline
                  rows={4}
                  placeholder="Led migration to modular React components, cutting load times by 38%."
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
        <span>Add Experience</span>
      </button>
    </div>
  );
}
