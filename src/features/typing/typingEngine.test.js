import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODES, createSession, typeChar, backspace, pause, resume, getStats, normalizeText } from './typingEngine.js';
import { calculateWpm, calculateAccuracy } from './metrics.js';

const type = (s, text, now = 0) => [...text].reduce((acc, c) => typeChar(acc, c, now), s);

test('correct input advances and completes', () => {
  const s = type(createSession('cat'), 'ca');
  assert.equal(s.typed.length, 2);
  assert.equal(s.status, 'running');
  assert.equal(typeChar(s, 't', 10).status, 'finished');
});

test('free flow continues after a mistake and can finish with it', () => {
  const s = type(createSession('cat', MODES.FREE), 'cxt');
  assert.equal(s.status, 'finished');
  assert.equal(getStats(s, 0).uncorrected, 1);
});

test('correct mode blocks until Backspace fixes the mistake', () => {
  let s = type(createSession('cat'), 'cxt');
  assert.equal(s.typed.join(''), 'cx');
  assert.equal(s.attempts, 2); // the blocked key is not counted
  s = type(backspace(s), 'at');
  assert.equal(s.status, 'finished');
  assert.deepEqual([s.mistakes, s.corrected], [1, 1]);
});

test('a wrong last character does not complete in correct mode', () => {
  assert.equal(type(createSession('ab'), 'ax').status, 'running');
});

test('strict mode rejects wrong keys', () => {
  const s = type(createSession('cat', MODES.STRICT), 'cx');
  assert.equal(s.typed.join(''), 'c');
  assert.equal(s.rejected, true);
  assert.equal(s.mistakes, 1);
});

test('backspace on an empty session does nothing', () => {
  const s = createSession('a');
  assert.equal(backspace(s), s);
});

test('paused time is not counted and paused input is ignored', () => {
  let s = pause(type(createSession('abc'), 'a', 1000), 3000);
  assert.equal(typeChar(s, 'b', 4000), s);
  s = resume(s, 10000);
  assert.equal(getStats(s, 11000).ms, 3000);
});

test('WPM and accuracy formulas', () => {
  assert.equal(calculateWpm(250, 60000), 50);
  assert.equal(calculateAccuracy(9, 10), 90);
});

test('empty and zero-duration sessions stay finite', () => {
  const stats = getStats(createSession(''), 0);
  assert.deepEqual([stats.wpm, stats.accuracy, stats.progress], [0, 100, 0]);
  assert.equal(calculateWpm(5, 0), 0);
});

test('pasted text is normalised', () => {
  assert.equal(normalizeText('  “Hi” —\n there é '), '"Hi" - there');
});
