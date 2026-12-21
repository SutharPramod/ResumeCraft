import test from 'node:test';
import assert from 'node:assert/strict';
import { createEmptyResume, createSampleResume } from '../data/sampleData.js';
import {
  getResumeMetrics,
  isResumeEmpty,
  parseStoredResume,
  serializeResumeDocument,
  STORAGE_VERSION,
} from './storage.js';

test('serializeResumeDocument wraps data with schemaVersion and parses back cleanly', () => {
  const sample = createSampleResume();
  sample.personal.fullName = 'Ada Lovelace';
  sample.settings.fontScale = 'compact';

  const json = serializeResumeDocument(sample);
  const rawParsed = JSON.parse(json);
  assert.equal(rawParsed.schemaVersion, STORAGE_VERSION);

  const result = parseStoredResume(json);
  assert.equal(result.status, 'ok');
  assert.equal(result.data?.personal.fullName, 'Ada Lovelace');
  assert.equal(result.data?.settings.template, 'classic-ats');
  assert.equal(result.data?.settings.paperSize, 'a4');
  assert.equal(result.data?.settings.fontScale, 'compact');
});

test('parseStoredResume handles empty, corrupted JSON, and invalid objects safely', () => {
  assert.equal(parseStoredResume(null).status, 'empty');
  assert.equal(parseStoredResume('   ').status, 'empty');
  assert.equal(parseStoredResume('{bad-json').status, 'corrupted');
  assert.equal(parseStoredResume('{"foo": "bar"}').status, 'corrupted');
  assert.equal(parseStoredResume('[1,2,3]').status, 'corrupted');
});

test('parseStoredResume migrates legacy objects and normalizes template/paper to classic-ats and a4', () => {
  const legacy = {
    resumeName: 'Legacy CV',
    personal: { fullName: 'Grace Hopper', email: 'grace@navy.mil' },
    settings: { template: 'creative', paperSize: 'letter', fontScale: 'comfortable' },
  };
  const result = parseStoredResume(JSON.stringify(legacy));
  assert.equal(result.status, 'ok');
  assert.equal(result.data?.personal.fullName, 'Grace Hopper');
  assert.equal(result.data?.settings.template, 'classic-ats');
  assert.equal(result.data?.settings.paperSize, 'a4');
  assert.equal(result.data?.settings.fontScale, 'comfortable');
});

test('isResumeEmpty accurately detects empty vs populated resumes', () => {
  const empty = createEmptyResume();
  assert.equal(isResumeEmpty(empty), true);

  const sample = createSampleResume();
  assert.equal(isResumeEmpty(sample), false);
});

test('getResumeMetrics computes entries, words, and at least 1 page', () => {
  const sample = createSampleResume();
  const metrics = getResumeMetrics(sample);
  assert.equal(metrics.entriesCount, 5);
  assert.ok(metrics.wordCount > 50);
  assert.ok(metrics.estimatedPages >= 1);
});
