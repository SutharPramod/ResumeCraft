import { jsPDF } from 'jspdf';
import { displayUrl, normalizeExternalUrl, sanitizeFilename } from '../utils/url.js';

function ensureSpace(cursor, needed) {
  if (cursor.y + needed > cursor.pageHeight - cursor.marginBottom) {
    cursor.doc.addPage();
    cursor.y = cursor.marginTop;
  }
}

function writeWrappedText(cursor, text, x, maxWidth, lineHeight, options = {}) {
  if (!text.trim()) return;
  const {
    bold = false,
    italic = false,
    fontSize = 10,
    color = [20, 20, 20],
    font = 'times',
  } = options;

  const style = bold && italic ? 'bolditalic' : bold ? 'bold' : italic ? 'italic' : 'normal';
  cursor.doc.setFont(font, style);
  cursor.doc.setFontSize(fontSize);
  cursor.doc.setTextColor(color[0], color[1], color[2]);

  const lines = cursor.doc.splitTextToSize(text, maxWidth);
  for (const line of lines) {
    ensureSpace(cursor, lineHeight);
    cursor.doc.text(line, x, cursor.y);
    cursor.y += lineHeight;
  }
}

function drawSectionHeading(cursor, title, x, width) {
  ensureSpace(cursor, 24);
  cursor.y += 6;
  cursor.doc.setFont('helvetica', 'bold');
  cursor.doc.setFontSize(10);
  cursor.doc.setTextColor(0, 0, 0);
  cursor.doc.text(title.toUpperCase(), x, cursor.y);
  cursor.y += 4;
  cursor.doc.setDrawColor(0, 0, 0);
  cursor.doc.setLineWidth(0.75);
  cursor.doc.line(x, cursor.y, x + width, cursor.y);
  cursor.y += 12;
}

function drawCenteredContactTokens(cursor, tokens, contentWidth) {
  if (tokens.length === 0) return;

  const { doc, pageWidth } = cursor;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  const sep = ' · ';
  const sepWidth = doc.getTextWidth(sep);

  const lines = [];
  let currentLine = [];
  let currentWidth = 0;

  for (const token of tokens) {
    const tokenWidth = doc.getTextWidth(token.text);
    const addedWidth = currentLine.length > 0 ? sepWidth + tokenWidth : tokenWidth;
    if (currentLine.length > 0 && currentWidth + addedWidth > contentWidth) {
      lines.push(currentLine);
      currentLine = [token];
      currentWidth = tokenWidth;
    } else {
      currentLine.push(token);
      currentWidth += addedWidth;
    }
  }
  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  for (const line of lines) {
    ensureSpace(cursor, 13);
    const totalLineWidth =
      line.reduce((acc, item) => acc + doc.getTextWidth(item.text), 0) +
      sepWidth * Math.max(0, line.length - 1);

    let x = (pageWidth - totalLineWidth) / 2;

    for (let i = 0; i < line.length; i++) {
      if (i > 0) {
        doc.setTextColor(45, 45, 45);
        doc.text(sep, x, cursor.y);
        x += sepWidth;
      }

      const item = line[i];
      if (item.url) {
        doc.setTextColor(25, 25, 25);
        doc.textWithLink(item.text, x, cursor.y, { url: item.url });
      } else {
        doc.setTextColor(45, 45, 45);
        doc.text(item.text, x, cursor.y);
      }
      x += doc.getTextWidth(item.text);
    }

    cursor.y += 12;
  }
}

export function buildResumePDF(resume) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 44;
  const contentWidth = pageWidth - marginX * 2;

  const cursor = {
    doc,
    y: 44,
    pageWidth,
    pageHeight,
    marginX,
    marginTop: 44,
    marginBottom: 42,
  };

  // Centered Classic ATS Header
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(0, 0, 0);
  doc.text(resume.personal.fullName || 'Your Name', pageWidth / 2, cursor.y, {
    align: 'center',
  });
  cursor.y += 18;

  if (resume.personal.jobTitle) {
    doc.setFont('times', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(40, 40, 40);
    doc.text(resume.personal.jobTitle, pageWidth / 2, cursor.y, { align: 'center' });
    cursor.y += 15;
  }

  const contactTokens = [];
  if (resume.personal.email.trim()) {
    const email = resume.personal.email.trim();
    contactTokens.push({ text: email, url: `mailto:${email}` });
  }
  if (resume.personal.phone.trim()) {
    contactTokens.push({ text: resume.personal.phone.trim() });
  }
  if (resume.personal.location.trim()) {
    contactTokens.push({ text: resume.personal.location.trim() });
  }
  if (resume.personal.website.trim()) {
    const url = normalizeExternalUrl(resume.personal.website);
    contactTokens.push({
      text: displayUrl(resume.personal.website),
      url: url || undefined,
    });
  }
  for (const link of resume.socialLinks) {
    const text = (link.label || link.platform || displayUrl(link.url)).trim();
    if (!text) continue;
    const rawHref =
      link.url.trim() || (/[a-z0-9-]+\.[a-z]{2,}/i.test(link.label) ? link.label.trim() : '');
    const url = normalizeExternalUrl(rawHref);
    contactTokens.push({
      text,
      url: url || undefined,
    });
  }

  drawCenteredContactTokens(cursor, contactTokens, contentWidth);

  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(1.25);
  doc.line(marginX, cursor.y + 2, pageWidth - marginX, cursor.y + 2);
  cursor.y += 18;

  // Summary
  if (resume.summary.trim()) {
    drawSectionHeading(cursor, 'Professional Summary', marginX, contentWidth);
    writeWrappedText(cursor, resume.summary, marginX, contentWidth, 14, {
      fontSize: 9.8,
      font: 'times',
    });
    cursor.y += 4;
  }

  // Experience
  if (resume.experience.length > 0) {
    drawSectionHeading(cursor, 'Work Experience', marginX, contentWidth);
    for (const exp of resume.experience) {
      ensureSpace(cursor, 34);
      doc.setFont('times', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(0, 0, 0);
      doc.text(exp.role || 'Role', marginX, cursor.y);

      const dateStr = [exp.startDate, exp.current ? 'Present' : exp.endDate]
        .filter(Boolean)
        .join(' – ');
      if (dateStr) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(60, 60, 60);
        doc.text(dateStr, marginX + contentWidth, cursor.y, { align: 'right' });
      }
      cursor.y += 13;

      const sub = [exp.company, exp.location].filter(Boolean).join(' · ');
      if (sub) {
        writeWrappedText(cursor, sub, marginX, contentWidth, 13, {
          italic: true,
          fontSize: 9.6,
          font: 'times',
          color: [45, 45, 45],
        });
      }

      for (const bullet of exp.bullets) {
        if (!bullet.trim()) continue;
        writeWrappedText(cursor, `• ${bullet}`, marginX + 10, contentWidth - 10, 13, {
          fontSize: 9.6,
          font: 'times',
        });
      }
      cursor.y += 6;
    }
  }

  // Projects
  if (resume.projects.length > 0) {
    drawSectionHeading(cursor, 'Selected Projects', marginX, contentWidth);
    for (const proj of resume.projects) {
      ensureSpace(cursor, 30);
      doc.setFont('times', 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(0, 0, 0);
      const title = proj.role ? `${proj.name} — ${proj.role}` : proj.name;
      doc.text(title || 'Project', marginX, cursor.y);
      if (proj.date) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(60, 60, 60);
        doc.text(proj.date, marginX + contentWidth, cursor.y, { align: 'right' });
      }
      cursor.y += 13;

      if (proj.techStack) {
        writeWrappedText(cursor, `Stack: ${proj.techStack}`, marginX, contentWidth, 12, {
          fontSize: 8.8,
          font: 'helvetica',
          color: [60, 60, 60],
        });
      }
      if (proj.link) {
        const href = normalizeExternalUrl(proj.link);
        if (href) {
          ensureSpace(cursor, 13);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8.8);
          doc.setTextColor(0, 0, 0);
          doc.textWithLink(displayUrl(proj.link), marginX, cursor.y, { url: href });
          cursor.y += 13;
        }
      }
      if (proj.description) {
        writeWrappedText(cursor, proj.description, marginX, contentWidth, 13, {
          fontSize: 9.6,
          font: 'times',
        });
      }
      for (const h of proj.highlights) {
        if (!h.trim()) continue;
        writeWrappedText(cursor, `• ${h}`, marginX + 10, contentWidth - 10, 13, {
          fontSize: 9.4,
          font: 'times',
        });
      }
      cursor.y += 5;
    }
  }

  // Education
  if (resume.education.length > 0) {
    drawSectionHeading(cursor, 'Education', marginX, contentWidth);
    for (const edu of resume.education) {
      ensureSpace(cursor, 28);
      doc.setFont('times', 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(0, 0, 0);
      doc.text(edu.institution || 'Institution', marginX, cursor.y);

      const dateStr = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
      if (dateStr) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(60, 60, 60);
        doc.text(dateStr, marginX + contentWidth, cursor.y, { align: 'right' });
      }
      cursor.y += 13;

      const scoreLabel = edu.gpa
        ? /cgpa|gpa|%/i.test(edu.gpa)
          ? edu.gpa
          : `CGPA / GPA: ${edu.gpa}`
        : '';

      const degLine = [
        edu.degree,
        edu.field ? `in ${edu.field}` : '',
        scoreLabel,
        edu.location,
      ]
        .filter(Boolean)
        .join(' · ');

      if (degLine) {
        writeWrappedText(cursor, degLine, marginX, contentWidth, 13, {
          fontSize: 9.6,
          font: 'times',
        });
      }
      if (edu.highlights) {
        writeWrappedText(cursor, edu.highlights, marginX, contentWidth, 12.5, {
          fontSize: 9,
          font: 'times',
          color: [50, 50, 50],
        });
      }
      cursor.y += 4;
    }
  }

  // Skills & Languages
  const { technical, soft, languages } = resume.skills;
  if (technical.length || soft.length || languages.length) {
    drawSectionHeading(cursor, 'Skills & Languages', marginX, contentWidth);
    if (technical.length) {
      writeWrappedText(cursor, `Technical: ${technical.join(', ')}`, marginX, contentWidth, 13, {
        fontSize: 9.6,
        font: 'times',
      });
    }
    if (soft.length) {
      writeWrappedText(
        cursor,
        `Core Competencies: ${soft.join(', ')}`,
        marginX,
        contentWidth,
        13,
        {
          fontSize: 9.6,
          font: 'times',
        }
      );
    }
    if (languages.length) {
      const langStr = languages
        .map((l) => (l.proficiency ? `${l.name} (${l.proficiency})` : l.name))
        .join(', ');
      writeWrappedText(cursor, `Languages: ${langStr}`, marginX, contentWidth, 13, {
        fontSize: 9.6,
        font: 'times',
      });
    }
    cursor.y += 4;
  }

  // Certifications
  if (resume.certifications.length > 0) {
    drawSectionHeading(cursor, 'Certifications', marginX, contentWidth);
    for (const cert of resume.certifications) {
      ensureSpace(cursor, 16);
      const label = [
        cert.name,
        cert.issuer,
        cert.credentialId ? `ID: ${cert.credentialId}` : '',
        cert.date,
      ]
        .filter(Boolean)
        .join(' · ');
      const href = normalizeExternalUrl(cert.url);
      if (href) {
        doc.setFont('times', 'normal');
        doc.setFontSize(9.6);
        doc.setTextColor(0, 0, 0);
        doc.textWithLink(label, marginX, cursor.y, { url: href });
        cursor.y += 14;
      } else {
        writeWrappedText(cursor, label, marginX, contentWidth, 14, {
          fontSize: 9.6,
          font: 'times',
        });
      }
    }
  }

  return doc;
}

export function downloadResumePDF(resume) {
  const doc = buildResumePDF(resume);
  const filename = `${sanitizeFilename(resume.personal.fullName || resume.resumeName)}.pdf`;
  doc.save(filename);
}
