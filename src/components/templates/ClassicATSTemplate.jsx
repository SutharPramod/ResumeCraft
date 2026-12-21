import { displayUrl, normalizeExternalUrl } from '../../utils/url.js';
import { InlineEditText } from '../InlineEditText.jsx';

export function ClassicATSTemplate({ resume, onInlineUpdate }) {
  const { personal, socialLinks, summary, experience, education, projects, skills, certifications } =
    resume;

  const commitPersonal = (field, value) => {
    if (!onInlineUpdate) return;
    onInlineUpdate(
      (prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } }),
      `inline-personal-${field}`
    );
  };

  const commitSummary = (value) => {
    if (!onInlineUpdate) return;
    onInlineUpdate((prev) => ({ ...prev, summary: value }), 'inline-summary');
  };

  const commitExpField = (id, field, value) => {
    if (!onInlineUpdate) return;
    onInlineUpdate(
      (prev) => ({
        ...prev,
        experience: prev.experience.map((item) =>
          item.id === id ? { ...item, [field]: value } : item
        ),
      }),
      `inline-exp-${id}-${field}`
    );
  };

  const commitExpBullet = (id, bulletIdx, value) => {
    if (!onInlineUpdate) return;
    onInlineUpdate(
      (prev) => ({
        ...prev,
        experience: prev.experience.map((item) =>
          item.id === id
            ? {
                ...item,
                bullets: item.bullets.map((b, i) => (i === bulletIdx ? value : b)),
              }
            : item
        ),
      }),
      `inline-exp-${id}-bullet-${bulletIdx}`
    );
  };

  const hasSkills =
    skills.technical.length > 0 || skills.soft.length > 0 || skills.languages.length > 0;

  return (
    <div className="font-resume-serif text-[#111111] leading-[1.45] text-[10.5pt]">
      {/* Header */}
      <header className="text-center border-b-2 border-black pb-3 mb-4">
        <h1 className="text-[20pt] font-bold tracking-tight text-black leading-tight">
          <InlineEditText
            value={personal.fullName}
            placeholder="Your Full Name"
            ariaLabel="Edit full name"
            onCommit={onInlineUpdate ? (v) => commitPersonal('fullName', v) : undefined}
          />
        </h1>
        {(personal.jobTitle || onInlineUpdate) && (
          <p className="text-[11pt] font-semibold text-neutral-800 mt-0.5">
            <InlineEditText
              value={personal.jobTitle}
              placeholder="Target Role / Job Title"
              ariaLabel="Edit job title"
              onCommit={onInlineUpdate ? (v) => commitPersonal('jobTitle', v) : undefined}
            />
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 mt-2 text-[9.5pt] text-neutral-800 font-sans">
          {personal.email && (
            <a href={`mailto:${personal.email}`} className="hover:underline">
              {personal.email}
            </a>
          )}
          {personal.phone && (
            <>
              {personal.email && <span aria-hidden="true">·</span>}
              <span>{personal.phone}</span>
            </>
          )}
          {personal.location && (
            <>
              {(personal.email || personal.phone) && <span aria-hidden="true">·</span>}
              <span>{personal.location}</span>
            </>
          )}
          {personal.website && (
            <>
              {(personal.email || personal.phone || personal.location) && (
                <span aria-hidden="true">·</span>
              )}
              <a
                href={normalizeExternalUrl(personal.website)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {displayUrl(personal.website)}
              </a>
            </>
          )}
          {socialLinks.map((link) => (
            <span key={link.id} className="inline-flex items-center gap-2.5">
              <span aria-hidden="true">·</span>
              <a
                href={normalizeExternalUrl(link.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {link.label || link.platform || displayUrl(link.url)}
              </a>
            </span>
          ))}
        </div>
      </header>

      {/* Summary */}
      {(summary.trim() || onInlineUpdate) && (
        <section className="mb-4 break-inside-avoid">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 font-sans">
            Professional Summary
          </h2>
          <p className="text-[10pt] text-neutral-900">
            <InlineEditText
              value={summary}
              placeholder="Write a concise 2–3 sentence summary of your impact and expertise."
              multiline
              ariaLabel="Edit professional summary"
              onCommit={onInlineUpdate ? commitSummary : undefined}
            />
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2 font-sans">
            Work Experience
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <article key={exp.id} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-bold text-[10.5pt]">
                    <InlineEditText
                      value={exp.role}
                      placeholder="Role Title"
                      ariaLabel={`Edit role at ${exp.company}`}
                      onCommit={
                        onInlineUpdate ? (v) => commitExpField(exp.id, 'role', v) : undefined
                      }
                    />
                  </div>
                  <div className="text-[9.5pt] font-sans text-neutral-700 shrink-0 tabular-nums">
                    {exp.startDate}
                    {(exp.startDate || exp.endDate || exp.current) && ' – '}
                    {exp.current ? 'Present' : exp.endDate}
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-4 text-[10pt] italic text-neutral-800">
                  <InlineEditText
                    value={exp.company}
                    placeholder="Company Name"
                    ariaLabel="Edit company name"
                    onCommit={
                      onInlineUpdate ? (v) => commitExpField(exp.id, 'company', v) : undefined
                    }
                  />
                  {exp.location && (
                    <span className="font-sans not-italic text-[9.5pt] text-neutral-700">
                      {exp.location}
                    </span>
                  )}
                </div>
                {exp.bullets.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[9.8pt]">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>
                        <InlineEditText
                          value={bullet}
                          placeholder="Describe measurable impact..."
                          ariaLabel={`Edit achievement ${idx + 1}`}
                          onCommit={
                            onInlineUpdate
                              ? (v) => commitExpBullet(exp.id, idx, v)
                              : undefined
                          }
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2 font-sans">
            Selected Projects
          </h2>
          <div className="space-y-2.5">
            {projects.map((proj) => (
              <article key={proj.id} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-bold text-[10.2pt]">
                    {proj.name}
                    {proj.role && (
                      <span className="font-normal italic text-neutral-800"> — {proj.role}</span>
                    )}
                  </div>
                  <div className="text-[9.5pt] font-sans text-neutral-700 shrink-0 tabular-nums">
                    {proj.date}
                  </div>
                </div>
                {proj.techStack && (
                  <p className="text-[9pt] font-sans text-neutral-700">
                    Stack: {proj.techStack}
                    {proj.link && (
                      <>
                        {' · '}
                        <a
                          href={normalizeExternalUrl(proj.link)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          {displayUrl(proj.link)}
                        </a>
                      </>
                    )}
                  </p>
                )}
                {proj.description && <p className="text-[9.8pt] mt-0.5">{proj.description}</p>}
                {proj.highlights.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[9.6pt]">
                    {proj.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2 font-sans">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-bold text-[10.2pt]">{edu.institution}</div>
                  <div className="text-[9.5pt] font-sans text-neutral-700 shrink-0 tabular-nums">
                    {edu.startDate}
                    {(edu.startDate || edu.endDate) && ' – '}
                    {edu.endDate}
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-4 text-[9.8pt]">
                  <span>
                    {edu.degree}
                    {edu.field ? ` in ${edu.field}` : ''}
                    {edu.gpa
                      ? ` · ${
                          /cgpa|gpa|%/i.test(edu.gpa) ? edu.gpa : `CGPA / GPA: ${edu.gpa}`
                        }`
                      : ''}
                  </span>
                  {edu.location && (
                    <span className="font-sans text-[9.2pt] text-neutral-700">{edu.location}</span>
                  )}
                </div>
                {edu.highlights && (
                  <p className="text-[9.3pt] text-neutral-800 mt-0.5">{edu.highlights}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills & Languages */}
      {hasSkills && (
        <section className="mb-4 break-inside-avoid">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 font-sans">
            Skills & Languages
          </h2>
          <div className="space-y-1 text-[9.8pt]">
            {skills.technical.length > 0 && (
              <p>
                <span className="font-bold font-sans">Technical: </span>
                {skills.technical.join(', ')}
              </p>
            )}
            {skills.soft.length > 0 && (
              <p>
                <span className="font-bold font-sans">Core Competencies: </span>
                {skills.soft.join(', ')}
              </p>
            )}
            {skills.languages.length > 0 && (
              <p>
                <span className="font-bold font-sans">Languages: </span>
                {skills.languages
                  .map((l) => (l.proficiency ? `${l.name} (${l.proficiency})` : l.name))
                  .join(', ')}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="break-inside-avoid">
          <h2 className="text-[10.5pt] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 font-sans">
            Certifications
          </h2>
          <ul className="space-y-1 text-[9.8pt]">
            {certifications.map((cert) => (
              <li key={cert.id} className="flex items-baseline justify-between gap-4">
                <span>
                  <span className="font-semibold">{cert.name}</span>
                  {cert.issuer && ` — ${cert.issuer}`}
                  {cert.credentialId && ` (ID: ${cert.credentialId})`}
                  {cert.url && (
                    <>
                      {' · '}
                      <a
                        href={normalizeExternalUrl(cert.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-sans text-[9pt]"
                      >
                        Verify
                      </a>
                    </>
                  )}
                </span>
                {cert.date && (
                  <span className="font-sans text-[9.2pt] text-neutral-700 shrink-0 tabular-nums">
                    {cert.date}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
