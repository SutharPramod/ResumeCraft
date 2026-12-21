import { useEffect } from 'react';
import { FileCode2, Monitor, Moon, Sun, X } from 'lucide-react';
import { downloadResumeHTML } from './exportHTML.js';

export function SettingsModal({
  isOpen,
  onClose,
  resume,
  settings,
  onUpdateSettings,
  themeMode,
  onChangeTheme,
  onLoadSample,
  onRequestReset,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-color)] bg-[var(--panel-background)] p-5 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <div>
            <h3
              id="settings-modal-title"
              className="font-display text-base font-semibold text-[var(--text-primary)]"
            >
              Workspace & Document Settings
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Indian Classic ATS format on A4 (210 × 297 mm).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-1.5 rounded-md text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          {/* App Theme */}
          <div>
            <span className="block text-xs font-medium text-[var(--text-secondary)] mb-2">
              Application Theme
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { mode: 'light', label: 'Light', icon: Sun },
                { mode: 'dark', label: 'Dark', icon: Moon },
                { mode: 'system', label: 'System', icon: Monitor },
              ].map(({ mode, label, icon: Icon }) => {
                const active = themeMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangeTheme(mode)}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border ui-transition ${
                      active
                        ? 'border-[var(--accent-color)] bg-[var(--accent-soft)] text-[var(--accent-color)]'
                        : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Scale */}
          <div>
            <span className="block text-xs font-medium text-[var(--text-secondary)] mb-2">
              Document Density
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'compact', label: 'Compact' },
                { id: 'standard', label: 'Standard' },
                { id: 'comfortable', label: 'Comfortable' },
              ].map((scale) => (
                <button
                  key={scale.id}
                  type="button"
                  onClick={() => onUpdateSettings({ fontScale: scale.id })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border ui-transition ${
                    settings.fontScale === scale.id
                      ? 'border-[var(--accent-color)] bg-[var(--accent-soft)] text-[var(--accent-color)]'
                      : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  {scale.label}
                </button>
              ))}
            </div>
          </div>

          {/* Data & Export Actions */}
          <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onLoadSample();
                  onClose();
                }}
                className="px-3.5 py-2 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition"
              >
                Load Sample Resume
              </button>
              <button
                type="button"
                onClick={() => downloadResumeHTML(resume)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>Export HTML</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestReset();
              }}
              className="px-3.5 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 hover:bg-red-500/10 ui-transition"
            >
              Reset All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
