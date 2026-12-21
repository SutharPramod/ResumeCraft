import { useEffect, useRef, useState } from 'react';
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import { getResumeMetrics } from '../utils/storage.js';
import { A4_MIN_HEIGHT_PX, A4_WIDTH_PX, Preview } from './Preview.jsx';

const ZOOM_MIN = 0.45;
const ZOOM_MAX = 1.4;
const ZOOM_STEP = 0.1;

export function PreviewPanel({ resume, onInlineUpdate }) {
  const containerRef = useRef(null);
  const [manualZoom, setManualZoom] = useState(null);
  const [fitZoom, setFitZoom] = useState(0.72);

  const activeZoom = manualZoom ?? fitZoom;
  const metrics = getResumeMetrics(resume);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeFit = () => {
      const available = el.clientWidth - 40;
      if (available <= 0) return;
      const ratio = Math.min(1, Math.max(0.36, available / A4_WIDTH_PX));
      setFitZoom(Number(ratio.toFixed(2)));
    };

    computeFit();
    const observer = new ResizeObserver(computeFit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleZoomOut = () => {
    setManualZoom((prev) => {
      const base = prev ?? fitZoom;
      return Math.max(ZOOM_MIN, Number((base - ZOOM_STEP).toFixed(2)));
    });
  };

  const handleZoomIn = () => {
    setManualZoom((prev) => {
      const base = prev ?? fitZoom;
      return Math.min(ZOOM_MAX, Number((base + ZOOM_STEP).toFixed(2)));
    });
  };

  const handleFit = () => {
    setManualZoom(null);
  };

  return (
    <section
      aria-label="Live Resume Preview"
      className="flex flex-col h-full bg-[var(--canvas-backdrop)]"
    >
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--panel-background)] border-b border-[var(--border-color)] shrink-0">
        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-mono-tabular">
          <span>A4</span>
          <span aria-hidden="true">·</span>
          <span>
            {metrics.estimatedPages} {metrics.estimatedPages === 1 ? 'page' : 'pages'} est.
          </span>
          <span aria-hidden="true">·</span>
          <span>{metrics.wordCount} words</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline font-ui">Click text on sheet to edit</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out preview"
            className="p-1.5 rounded-md text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] ui-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="w-12 text-center text-xs font-mono-tabular text-[var(--text-primary)]">
            {Math.round(activeZoom * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in preview"
            className="p-1.5 rounded-md text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] ui-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleFit}
            aria-label="Fit preview to panel"
            className={`ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ui-transition whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] ${
              manualZoom === null
                ? 'bg-[var(--accent-soft)] text-[var(--accent-color)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Fit</span>
          </button>
        </div>
      </div>

      {/* Scrollable Document Stage */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center items-start"
      >
        <div
          style={{
            width: `${A4_WIDTH_PX * activeZoom}px`,
            minHeight: `${A4_MIN_HEIGHT_PX * activeZoom}px`,
          }}
          className="relative shrink-0"
        >
          <div
            style={{
              width: `${A4_WIDTH_PX}px`,
              transform: `scale(${activeZoom})`,
              transformOrigin: 'top left',
            }}
          >
            <Preview resume={resume} onInlineUpdate={onInlineUpdate} />
          </div>
        </div>
      </div>
    </section>
  );
}
