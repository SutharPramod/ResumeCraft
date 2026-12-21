import { useState } from 'react';
import { Check, FileCode2, FileDown } from 'lucide-react';
import { downloadResumeHTML } from './exportHTML.js';
import { downloadResumePDF } from './ResumePDF.js';

export function ExportButtons({ resume, compact = false }) {
  const [exportState, setExportState] = useState('idle');

  const handleExportPDF = () => {
    downloadResumePDF(resume);
    setExportState('pdf');
    window.setTimeout(() => setExportState('idle'), 1800);
  };

  const handleExportHTML = () => {
    downloadResumeHTML(resume);
    setExportState('html');
    window.setTimeout(() => setExportState('idle'), 1800);
  };

  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={handleExportHTML}
        aria-label="Export standalone HTML"
        className={`${
          compact ? 'hidden sm:inline-flex' : 'inline-flex'
        } items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[var(--border-color)] bg-[var(--panel-background)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] ui-transition whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]`}
      >
        {exportState === 'html' ? (
          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <FileCode2 className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
        )}
        <span>{exportState === 'html' ? 'Exported' : 'HTML'}</span>
      </button>

      <button
        type="button"
        onClick={handleExportPDF}
        aria-label="Export PDF resume"
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-medium bg-[var(--accent-color)] text-white hover:bg-[var(--accent-hover)] ui-transition whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-color)]"
      >
        {exportState === 'pdf' ? (
          <Check className="w-3.5 h-3.5" />
        ) : (
          <FileDown className="w-3.5 h-3.5" />
        )}
        <span className="sm:hidden">{exportState === 'pdf' ? 'Saved' : 'PDF'}</span>
        <span className="hidden sm:inline">
          {exportState === 'pdf' ? 'PDF Saved' : 'Export PDF'}
        </span>
      </button>
    </div>
  );
}
