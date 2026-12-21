import { Plus, Trash2 } from 'lucide-react';
import { InputField } from '../InputField.jsx';

export function EducationSection({ items, onAdd, onRemove, onChange }) {
  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <p className="text-xs text-[var(--text-muted)]">
          Add your degrees, universities, or relevant academic programs.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border-color)]">
          {items.map((edu, idx) => (
            <div key={edu.id} className={idx > 0 ? 'pt-4 mt-4' : ''}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {edu.institution || edu.degree || `Education ${idx + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(edu.id)}
                  aria-label={`Remove education ${edu.institution || idx + 1}`}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 ui-transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InputField
                  label="Institution"
                  value={edu.institution}
                  onChange={(v) => onChange(edu.id, 'institution', v)}
                  placeholder="NIT Surathkal"
                />
                <InputField
                  label="Degree"
                  value={edu.degree}
                  onChange={(v) => onChange(edu.id, 'degree', v)}
                  placeholder="B.Tech in Computer Science"
                />
                <InputField
                  label="Field of Study"
                  value={edu.field}
                  onChange={(v) => onChange(edu.id, 'field', v)}
                  placeholder="Distributed Systems"
                />
                <InputField
                  label="Location"
                  value={edu.location}
                  onChange={(v) => onChange(edu.id, 'location', v)}
                  placeholder="Karnataka, India"
                />
                <div className="grid grid-cols-2 gap-2">
                  <InputField
                    label="Start Year"
                    value={edu.startDate}
                    onChange={(v) => onChange(edu.id, 'startDate', v)}
                    placeholder="2016"
                  />
                  <InputField
                    label="End Year"
                    value={edu.endDate}
                    onChange={(v) => onChange(edu.id, 'endDate', v)}
                    placeholder="2020"
                  />
                </div>
                <InputField
                  label="CGPA / Percentage (optional)"
                  value={edu.gpa}
                  onChange={(v) => onChange(edu.id, 'gpa', v)}
                  placeholder="8.92 / 10 CGPA or 88%"
                />
              </div>

              <div className="mt-3">
                <InputField
                  label="Honors / Coursework"
                  value={edu.highlights}
                  onChange={(v) => onChange(edu.id, 'highlights', v)}
                  placeholder="Institute Merit Scholarship, ACM ICPC Regionalist"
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
        <span>Add Education</span>
      </button>
    </div>
  );
}
