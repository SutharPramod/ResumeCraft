import { ChevronDown, ChevronRight } from 'lucide-react';

export function FormSection({
  id,
  title,
  description,
  icon,
  isExpanded,
  onToggle,
  count,
  children,
}) {
  return (
    <section
      id={`section-${id}`}
      className="rounded-xl border border-[var(--border-color)] bg-[var(--panel-background)] overflow-hidden"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`section-body-${id}`}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[var(--surface-hover)] ui-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-color)]"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-color)] text-[var(--text-secondary)] shrink-0">
            {icon}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-sm font-semibold text-[var(--text-primary)] truncate">
                {title}
              </h2>
              {typeof count === 'number' && (
                <span className="text-xs font-mono-tabular text-[var(--text-muted)]">
                  · {count}
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs text-[var(--text-muted)] truncate">{description}</p>
            )}
          </div>
        </div>

        <span className="text-[var(--text-muted)] shrink-0">
          {isExpanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </span>
      </button>

      {isExpanded && (
        <div
          id={`section-body-${id}`}
          className="px-4 pb-4 pt-3 border-t border-[var(--border-color)]"
        >
          {children}
        </div>
      )}
    </section>
  );
}
