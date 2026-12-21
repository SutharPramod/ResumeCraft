import { displayUrl, normalizeExternalUrl, sanitizeFilename } from '../utils/url.js';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLinksHtml(resume) {
  const parts = [];
  if (resume.personal.email) {
    parts.push(
      `<a href="mailto:${escapeHtml(resume.personal.email)}">${escapeHtml(
        resume.personal.email
      )}</a>`
    );
  }
  if (resume.personal.phone) {
    parts.push(`<span>${escapeHtml(resume.personal.phone)}</span>`);
  }
  if (resume.personal.location) {
    parts.push(`<span>${escapeHtml(resume.personal.location)}</span>`);
  }
  if (resume.personal.website) {
    const href = normalizeExternalUrl(resume.personal.website);
    if (href) {
      parts.push(
        `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          displayUrl(resume.personal.website)
        )}</a>`
      );
    }
  }
  resume.socialLinks.forEach((link) => {
    const href = normalizeExternalUrl(link.url);
    if (href) {
      const label = link.label || link.platform || displayUrl(link.url);
      parts.push(
        `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          label
        )}</a>`
      );
    }
  });
  return parts.join('<span class="sep"> · </span>');
}

function renderExperienceList(resume) {
  if (resume.experience.length === 0) return '';
  return resume.experience
    .map((exp) => {
      const dateRange = [exp.startDate, exp.current ? 'Present' : exp.endDate]
        .filter(Boolean)
        .join(' – ');
      const bullets =
        exp.bullets.length > 0
          ? `<ul>${exp.bullets
              .filter((b) => b.trim())
              .map((b) => `<li>${escapeHtml(b)}</li>`)
              .join('')}</ul>`
          : '';
      return `
      <article class="entry">
        <div class="entry-head">
          <strong>${escapeHtml(exp.role || 'Role')}</strong>
          <span class="dates">${escapeHtml(dateRange)}</span>
        </div>
        <div class="entry-sub">
          <span>${escapeHtml(exp.company)}</span>
          ${exp.location ? `<span class="muted"> · ${escapeHtml(exp.location)}</span>` : ''}
        </div>
        ${bullets}
      </article>`;
    })
    .join('');
}

function renderEducationList(resume) {
  if (resume.education.length === 0) return '';
  return resume.education
    .map((edu) => {
      const dateRange = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
      const scoreLabel = edu.gpa
        ? /cgpa|gpa|%/i.test(edu.gpa)
          ? edu.gpa
          : `CGPA / GPA: ${edu.gpa}`
        : '';
      const degreeLine = [
        edu.degree,
        edu.field ? `in ${edu.field}` : '',
        scoreLabel,
      ]
        .filter(Boolean)
        .join(' · ');
      return `
      <article class="entry">
        <div class="entry-head">
          <strong>${escapeHtml(edu.institution)}</strong>
          <span class="dates">${escapeHtml(dateRange)}</span>
        </div>
        <div class="entry-sub">
          <span>${escapeHtml(degreeLine)}</span>
          ${edu.location ? `<span class="muted"> · ${escapeHtml(edu.location)}</span>` : ''}
        </div>
        ${edu.highlights ? `<p class="note">${escapeHtml(edu.highlights)}</p>` : ''}
      </article>`;
    })
    .join('');
}

function renderProjectsList(resume) {
  if (resume.projects.length === 0) return '';
  return resume.projects
    .map((proj) => {
      const linkHref = normalizeExternalUrl(proj.link);
      const highlights =
        proj.highlights.length > 0
          ? `<ul>${proj.highlights
              .filter((h) => h.trim())
              .map((h) => `<li>${escapeHtml(h)}</li>`)
              .join('')}</ul>`
          : '';
      return `
      <article class="entry">
        <div class="entry-head">
          <strong>${escapeHtml(proj.name)}${
            proj.role ? ` <span class="muted">— ${escapeHtml(proj.role)}</span>` : ''
          }</strong>
          ${proj.date ? `<span class="dates">${escapeHtml(proj.date)}</span>` : ''}
        </div>
        ${
          proj.techStack || linkHref
            ? `<p class="meta">${escapeHtml(proj.techStack)}${
                proj.techStack && linkHref ? ' · ' : ''
              }${
                linkHref
                  ? `<a href="${escapeHtml(linkHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                      displayUrl(proj.link)
                    )}</a>`
                  : ''
              }</p>`
            : ''
        }
        ${proj.description ? `<p class="desc">${escapeHtml(proj.description)}</p>` : ''}
        ${highlights}
      </article>`;
    })
    .join('');
}

function renderSkillsHtml(resume) {
  const { technical, soft, languages } = resume.skills;
  if (!technical.length && !soft.length && !languages.length) return '';
  return `
    <div class="skills-block">
      ${technical.length ? `<p><strong>Technical:</strong> ${escapeHtml(technical.join(', '))}</p>` : ''}
      ${soft.length ? `<p><strong>Core Competencies:</strong> ${escapeHtml(soft.join(', '))}</p>` : ''}
      ${
        languages.length
          ? `<p><strong>Languages:</strong> ${escapeHtml(
              languages
                .map((l) => (l.proficiency ? `${l.name} (${l.proficiency})` : l.name))
                .join(', ')
            )}</p>`
          : ''
      }
    </div>
  `;
}

function renderCertificationsHtml(resume) {
  if (resume.certifications.length === 0) return '';
  return `<ul class="cert-list">${resume.certifications
    .map((c) => {
      const href = normalizeExternalUrl(c.url);
      return `<li><span><strong>${escapeHtml(c.name)}</strong>${
        c.issuer ? ` — ${escapeHtml(c.issuer)}` : ''
      }${c.credentialId ? ` (ID: ${escapeHtml(c.credentialId)})` : ''}${
        href
          ? ` · <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">Verify</a>`
          : ''
      }</span>${c.date ? `<span class="dates">${escapeHtml(c.date)}</span>` : ''}</li>`;
    })
    .join('')}</ul>`;
}

export function generateStandaloneHTML(resume) {
  const fullName = escapeHtml(resume.personal.fullName || 'Resume');
  const jobTitle = escapeHtml(resume.personal.jobTitle || '');

  const bodyMarkup = `
    <header class="classic-header">
      <h1>${fullName}</h1>
      ${jobTitle ? `<p class="role">${jobTitle}</p>` : ''}
      <div class="contact-line">${renderLinksHtml(resume)}</div>
    </header>
    ${
      resume.summary
        ? `<section><h2>Professional Summary</h2><p class="summary">${escapeHtml(
            resume.summary
          )}</p></section>`
        : ''
    }
    ${
      resume.experience.length
        ? `<section><h2>Work Experience</h2>${renderExperienceList(resume)}</section>`
        : ''
    }
    ${
      resume.projects.length
        ? `<section><h2>Selected Projects</h2>${renderProjectsList(resume)}</section>`
        : ''
    }
    ${
      resume.education.length
        ? `<section><h2>Education</h2>${renderEducationList(resume)}</section>`
        : ''
    }
    ${
      renderSkillsHtml(resume)
        ? `<section><h2>Skills & Languages</h2>${renderSkillsHtml(resume)}</section>`
        : ''
    }
    ${
      resume.certifications.length
        ? `<section><h2>Certifications</h2>${renderCertificationsHtml(resume)}</section>`
        : ''
    }
  `;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${fullName} — Resume</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Georgia', 'Times New Roman', serif;
      color: #111111;
      background: #f1f5f9;
      padding: 32px 16px;
      line-height: 1.48;
      font-size: 14px;
    }
    .page {
      max-width: 794px;
      margin: 0 auto;
      background: #ffffff;
      padding: 40px 44px;
      box-shadow: 0 4px 24px rgba(15, 23, 42, 0.08);
    }
    a { color: inherit; }
    h1 { font-size: 26px; font-weight: 700; line-height: 1.2; color: #000; }
    h2 {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 8px;
      padding-bottom: 3px;
      border-bottom: 1px solid #000000;
      color: #000000;
    }
    section { margin-bottom: 18px; break-inside: avoid; }
    .role { font-size: 15px; margin-top: 3px; color: #262626; font-weight: 600; }
    .classic-header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 18px; }
    .contact-line { margin-top: 7px; font-size: 12.5px; color: #262626; font-family: sans-serif; }
    .entry { margin-bottom: 12px; break-inside: avoid; }
    .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .entry-sub { font-size: 13px; color: #262626; margin-bottom: 4px; font-style: italic; }
    .dates { font-size: 12px; color: #404040; white-space: nowrap; font-family: sans-serif; }
    .muted { color: #525252; font-weight: normal; font-style: normal; }
    .meta, .desc, .note, .summary { font-size: 13.5px; color: #171717; margin-top: 4px; }
    ul { padding-left: 18px; margin-top: 5px; }
    li { margin-bottom: 3px; font-size: 13.3px; }
    .cert-list { list-style: none; padding-left: 0; }
    .cert-list li { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 6px; }
    .skills-block p { margin-bottom: 5px; font-size: 13.5px; }
    @media (max-width: 680px) {
      .page { padding: 24px 20px; }
    }
    @media print {
      body { background: #fff; padding: 0; }
      .page { box-shadow: none; max-width: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="page">${bodyMarkup}</div>
</body>
</html>`;
}

export function downloadResumeHTML(resume) {
  const html = generateStandaloneHTML(resume);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const filename = `${sanitizeFilename(resume.personal.fullName || resume.resumeName)}.html`;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
