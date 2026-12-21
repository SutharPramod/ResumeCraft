import assert from 'node:assert/strict';
import test from 'node:test';
import { createSampleResume } from '../data/sampleData.js';
import { normalizeExternalUrl } from '../utils/url.js';
import { buildResumePDF } from './ResumePDF.js';

test('buildResumePDF embeds clickable PDF link annotations for LinkedIn, GitHub, email, website, project, and cert URLs', () => {
  const resume = createSampleResume();
  const doc = buildResumePDF(resume);
  const rawPdf = doc.output();

  assert.ok(rawPdf.includes('/Subtype /Link'), 'Expected PDF Link annotations');
  assert.ok(
    rawPdf.includes(`/URI (mailto:${resume.personal.email})`),
    'Expected clickable email'
  );
  assert.ok(
    rawPdf.includes(`/URI (${normalizeExternalUrl(resume.personal.website)})`),
    'Expected clickable website'
  );
  for (const social of resume.socialLinks) {
    assert.ok(
      rawPdf.includes(`/URI (${normalizeExternalUrl(social.url)})`),
      `Expected clickable social URI for ${social.platform || social.label}`
    );
  }
  for (const project of resume.projects) {
    if (project.link) {
      assert.ok(
        rawPdf.includes(`/URI (${normalizeExternalUrl(project.link)})`),
        'Expected clickable project URI'
      );
    }
  }
  for (const cert of resume.certifications) {
    if (cert.url) {
      assert.ok(
        rawPdf.includes(`/URI (${normalizeExternalUrl(cert.url)})`),
        'Expected clickable certification URI'
      );
    }
  }
});

test('buildResumePDF converts domain-like social label into clickable https URI even if URL field is blank', () => {
  const resume = createSampleResume();
  resume.socialLinks = [
    { id: 's1', platform: 'LinkedIn', label: 'linkedin.com/in/testuser', url: '' },
    { id: 's2', platform: 'GitHub', label: 'github.com/testuser', url: '' },
  ];
  const doc = buildResumePDF(resume);
  const rawPdf = doc.output();

  assert.ok(
    rawPdf.includes('/URI (https://linkedin.com/in/testuser)'),
    'Expected LinkedIn fallback URI'
  );
  assert.ok(
    rawPdf.includes('/URI (https://github.com/testuser)'),
    'Expected GitHub fallback URI'
  );
});
