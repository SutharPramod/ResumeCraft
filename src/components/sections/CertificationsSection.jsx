import { Plus, Trash2 } from 'lucide-react';
import { InputField } from '../InputField.jsx';

export function CertificationsSection({ items, onAdd, onRemove, onChange }) {
  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <p className="text-xs text-[var(--text-muted)]">
          List industry certifications, licenses, or verified credentials.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border-color)]">
          {items.map((cert, idx) => (
            <div key={cert.id} className={idx > 0 ? 'pt-4 mt-4' : ''}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {cert.name || `Certification ${idx + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(cert.id)}
                  aria-label={`Remove certification ${cert.name || idx + 1}`}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 ui-transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InputField
                  label="Certification Name"
                  value={cert.name}
                  onChange={(v) => onChange(cert.id, 'name', v)}
                  placeholder="AWS Certified Solutions Architect"
                />
                <InputField
                  label="Issuing Organization"
                  value={cert.issuer}
                  onChange={(v) => onChange(cert.id, 'issuer', v)}
                  placeholder="Amazon Web Services"
                />
                <InputField
                  label="Issue Date / Year"
                  value={cert.date}
                  onChange={(v) => onChange(cert.id, 'date', v)}
                  placeholder="2023"
                />
                <InputField
                  label="Credential ID"
                  value={cert.credentialId}
                  onChange={(v) => onChange(cert.id, 'credentialId', v)}
                  placeholder="AWS-ASA-94821"
                />
                <div className="sm:col-span-2">
                  <InputField
                    label="Verification URL"
                    type="url"
                    value={cert.url}
                    onChange={(v) => onChange(cert.id, 'url', v)}
                    placeholder="https://aws.amazon.com/certification/"
                  />
                </div>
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
        <span>Add Certification</span>
      </button>
    </div>
  );
}
