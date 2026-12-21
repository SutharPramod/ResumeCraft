import { Plus, Trash2 } from 'lucide-react';
import { InputField } from '../InputField.jsx';

export function SocialSection({ items, onAdd, onRemove, onChange }) {
  return (
    <div className="space-y-3.5">
      {items.length === 0 ? (
        <p className="text-xs text-[var(--text-muted)]">
          Add LinkedIn, GitHub, Dribbble, or other relevant professional profiles.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border-color)]">
          {items.map((link, index) => (
            <div key={link.id} className={index > 0 ? 'pt-3.5 mt-3.5' : ''}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Link {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(link.id)}
                  aria-label={`Remove social link ${index + 1}`}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 ui-transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <InputField
                  label="Platform"
                  value={link.platform}
                  onChange={(v) => onChange(link.id, 'platform', v)}
                  placeholder="LinkedIn"
                />
                <InputField
                  label="Display Label"
                  value={link.label}
                  onChange={(v) => onChange(link.id, 'label', v)}
                  placeholder="linkedin.com/in/handle"
                />
                <InputField
                  label="URL"
                  type="url"
                  value={link.url}
                  onChange={(v) => onChange(link.id, 'url', v)}
                  placeholder="https://linkedin.com/in/..."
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
        <span>Add Profile Link</span>
      </button>
    </div>
  );
}
