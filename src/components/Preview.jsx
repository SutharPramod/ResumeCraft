import { isResumeEmpty } from '../utils/storage.js';
import { ClassicATSTemplate } from './templates/ClassicATSTemplate.jsx';

export const A4_WIDTH_PX = 794;
export const A4_MIN_HEIGHT_PX = 1123;

export function Preview({ resume, onInlineUpdate }) {
  const { fontScale } = resume.settings;
  const empty = isResumeEmpty(resume);

  const scaleClass =
    fontScale === 'compact'
      ? 'text-[92%]'
      : fontScale === 'comfortable'
      ? 'text-[106%]'
      : 'text-[100%]';

  return (
    <div
      data-testid="resume-paper"
      style={{
        width: `${A4_WIDTH_PX}px`,
        minHeight: `${A4_MIN_HEIGHT_PX}px`,
      }}
      className={`resume-paper relative flex flex-col shadow-md border border-slate-200/90 text-left select-text overflow-hidden p-10 ${scaleClass}`}
    >
      {empty ? (
        <div className="flex flex-col items-center justify-center text-center py-36 px-10 text-slate-500">
          <p className="font-display text-lg font-semibold text-slate-800">
            Your resume canvas is ready
          </p>
          <p className="text-sm text-slate-500 max-w-md mt-2">
            Start typing in the editor panels or click Load Sample Resume from the sidebar to
            populate the A4 template.
          </p>
        </div>
      ) : (
        <ClassicATSTemplate resume={resume} onInlineUpdate={onInlineUpdate} />
      )}
    </div>
  );
}
