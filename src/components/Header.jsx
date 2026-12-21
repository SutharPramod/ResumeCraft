import {
  AlertCircle,
  Check,
  Clock,
  FileText,
  Loader2,
  Monitor,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Redo2,
  Settings,
  Sun,
  Undo2,
} from 'lucide-react';
import { ExportButtons } from './ExportButtons.jsx';

function SaveStatusIndicator({ status, lastSavedAt }) {
  if (status === 'saving') {
    return (
      <span
        data-testid="save-status"
        className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] whitespace-nowrap shrink-0"
      >
        <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--accent-color)]" />
        <span>Saving...</span>
      </span>
    );
  }
  if (status === 'unsaved') {
    return (
      <span
        data-testid="save-status"
        className="inline-flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 whitespace-nowrap shrink-0"
      >
        <Clock className="w-3.5 h-3.5" />
        <span>Unsaved changes</span>
      </span>
    );
  }
  if (status === 'error') {
    return (
      <span
        data-testid="save-status"
        className="inline-flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400 whitespace-nowrap shrink-0"
      >
        <AlertCircle className="w-3.5 h-3.5" />
        <span>Save error</span>
      </span>
    );
  }
  return (
    <span
      data-testid="save-status"
      title={lastSavedAt ? `Last saved at ${lastSavedAt}` : 'Saved to browser storage'}
      className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0"
    >
      <Check className="w-3.5 h-3.5" />
      <span>Saved</span>
    </span>
  );
}

export function Header({
  resume,
  onChangeResumeName,
  saveStatus,
  lastSavedAt,
  themeMode,
  onChangeTheme,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onOpenSettings,
  sidebarCollapsed,
  onToggleSidebar,
}) {
  return (
    <header className="h-14 px-3 sm:px-4 bg-[var(--panel-background)] border-b border-[var(--border-color)] flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Left Zone: Sidebar toggle + Brand + Resume Name + Save Status */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:inline-flex p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] ui-transition shrink-0"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <span className="w-7 h-7 rounded-lg bg-[var(--accent-color)] text-white flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" />
          </span>
          <span className="font-display font-bold text-sm tracking-tight text-[var(--text-primary)] whitespace-nowrap">
            ResumeCraft
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden md:inline text-[var(--border-strong)] select-none"
        >
          /
        </span>

        <input
          type="text"
          value={resume.resumeName}
          onChange={(e) => onChangeResumeName(e.target.value)}
          aria-label="Resume document name"
          placeholder="Untitled Resume"
          className="hidden md:block w-44 lg:w-56 px-2 py-1 rounded-md text-xs font-medium text-[var(--text-primary)] bg-transparent border border-transparent hover:border-[var(--border-color)] focus:border-[var(--accent-color)] focus:bg-[var(--surface-subtle)] focus:outline-none truncate ui-transition"
        />

        <div className="flex items-center pl-1 sm:pl-2 sm:border-l border-[var(--border-color)] shrink-0">
          <span className="sm:hidden inline-flex items-center" title={`Status: ${saveStatus}`}>
            {saveStatus === 'saving' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--accent-color)]" />
            ) : saveStatus === 'unsaved' ? (
              <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            ) : saveStatus === 'error' ? (
              <AlertCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
            ) : (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            )}
          </span>
          <div className="hidden sm:flex items-center">
            <SaveStatusIndicator status={saveStatus} lastSavedAt={lastSavedAt} />
          </div>
        </div>
      </div>

      {/* Right Zone: History + Theme + Settings + Export */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Undo / Redo */}
        <div
          className="flex items-center rounded-lg border border-[var(--border-color)] bg-[var(--surface-subtle)] p-0.5"
          role="group"
          aria-label="Undo and Redo"
        >
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo"
            title="Undo (Ctrl+Z)"
            className="p-1.5 rounded-md text-[var(--text-secondary)] hover:bg-[var(--panel-background)] hover:text-[var(--text-primary)] disabled:opacity-35 disabled:pointer-events-none ui-transition"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo"
            title="Redo (Ctrl+Y or Ctrl+Shift+Z)"
            className="p-1.5 rounded-md text-[var(--text-secondary)] hover:bg-[var(--panel-background)] hover:text-[var(--text-primary)] disabled:opacity-35 disabled:pointer-events-none ui-transition"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Light / Dark / System Theme Selector */}
        <div
          className="hidden sm:flex items-center rounded-lg border border-[var(--border-color)] bg-[var(--surface-subtle)] p-0.5"
          role="group"
          aria-label="Theme mode"
        >
          {[
            { mode: 'light', label: 'Light theme', icon: Sun },
            { mode: 'dark', label: 'Dark theme', icon: Moon },
            { mode: 'system', label: 'System theme', icon: Monitor },
          ].map(({ mode, label, icon: Icon }) => {
            const active = themeMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onChangeTheme(mode)}
                aria-label={label}
                aria-pressed={active}
                title={label}
                className={`p-1.5 rounded-md ui-transition ${
                  active
                    ? 'bg-[var(--panel-background)] text-[var(--accent-color)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>

        {/* Settings */}
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open settings"
          title="Settings"
          className="p-2 rounded-lg border border-[var(--border-color)] bg-[var(--panel-background)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] ui-transition"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Export Actions */}
        <ExportButtons resume={resume} compact />
      </div>
    </header>
  );
}
