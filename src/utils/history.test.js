import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canRedo,
  canUndo,
  createHistoryState,
  MAX_HISTORY_LENGTH,
  pushHistoryState,
  redoHistoryState,
  undoHistoryState,
} from './history.js';

test('createHistoryState initializes empty past and future', () => {
  const h = createHistoryState('initial');
  assert.equal(h.present, 'initial');
  assert.equal(canUndo(h), false);
  assert.equal(canRedo(h), false);
});

test('push, undo, and redo transition states and clear future on new edit', () => {
  let h = createHistoryState(1);
  h = pushHistoryState(h, 2);
  h = pushHistoryState(h, 3);
  assert.equal(h.present, 3);
  assert.equal(canUndo(h), true);
  assert.equal(canRedo(h), false);

  h = undoHistoryState(h);
  assert.equal(h.present, 2);
  assert.equal(canRedo(h), true);

  h = undoHistoryState(h);
  assert.equal(h.present, 1);
  assert.equal(canUndo(h), false);

  h = redoHistoryState(h);
  assert.equal(h.present, 2);

  // Branching edit clears redo stack
  h = pushHistoryState(h, 99);
  assert.equal(h.present, 99);
  assert.equal(canRedo(h), false);
});

test('coalesce option updates present without bloating past stack during typing bursts', () => {
  let h = createHistoryState('a');
  h = pushHistoryState(h, 'ab'); // start of typing burst
  h = pushHistoryState(h, 'abc', { coalesce: true });
  h = pushHistoryState(h, 'abcd', { coalesce: true });

  assert.equal(h.present, 'abcd');
  assert.equal(h.past.length, 1);
  assert.equal(h.past[0], 'a');

  h = undoHistoryState(h);
  assert.equal(h.present, 'a');
});

test('history stack enforces maximum history length', () => {
  let h = createHistoryState(0);
  for (let i = 1; i <= MAX_HISTORY_LENGTH + 15; i += 1) {
    h = pushHistoryState(h, i);
  }
  assert.equal(h.past.length, MAX_HISTORY_LENGTH);
  assert.equal(h.present, MAX_HISTORY_LENGTH + 15);
});
