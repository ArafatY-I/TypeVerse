import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, typeChar, tick, pause, resume, getStats } from '../typing/typingEngine.js';
import { buildText, generateWords } from './buildText.js';
import { nextLevel } from './difficulty.js';
import { library } from '../../data/library.js';

for (const seconds of [15, 30, 60, 120]) {
  test(`${seconds}s test expires with an incomplete passage`, () => {
    const s = typeChar(createSession('abc def', 'free', seconds * 1000), 'a', 0);
    assert.equal(tick(s, seconds * 1000 - 1).status, 'running');
    const done = typeChar(s, 'b', seconds * 1000 + 50); // late key
    assert.equal(done.status, 'finished');
    assert.deepEqual([done.typed.length, getStats(done, 999999).ms], [1, seconds * 1000]);
  });
}

for (const amount of [10, 25, 50, 100]) {
  test(`${amount}-word test completes when fully typed`, () => {
    for (const source of ['generated', 'curated', 'custom']) {
      const text = buildText({ format: 'words', amount, source, category: 'Any', custom: 'one two' }, 'beginner');
      assert.equal(text.split(' ').length, amount);
      const s = [...text].reduce((acc, c) => typeChar(acc, c, 0), createSession(text, 'free'));
      assert.equal(s.status, 'finished');
      assert.equal(getStats(s, 60000).words, amount);
    }
  });
}

test('pause freezes the countdown; restart is a fresh session', () => {
  let s = typeChar(createSession('abc', 'free', 15000), 'a', 0);
  s = resume(pause(s, 5000), 60000);
  assert.equal(tick(s, 69999).status, 'running');
  assert.equal(tick(s, 70000).status, 'finished');
  assert.equal(createSession('abc', 'free', 15000).attempts, 0);
});

test('timed results: WPM, accuracy and mistakes in each mode', () => {
  const run = (mode) => [...'abxde'].reduce((s, c) => typeChar(s, c, 0), createSession('abcde fg', mode, 60000));
  const stats = getStats(tick(run('free'), 60000), 60000);
  assert.deepEqual([stats.wpm, stats.accuracy, stats.uncorrected], [1, 80, 1]);
  assert.equal(run('correct').typed.length, 3);
  assert.equal(run('strict').typed.length, 2);
});

test('library counts and typeable characters', () => {
  const count = (c) => library.filter((p) => p.category === c).length;
  assert.deepEqual(['Everyday English', 'Vocabulary', 'Technology and knowledge', 'Stories', 'Programming'].map(count), [15, 10, 10, 5, 10]);
  assert.ok(library.every((p) => p.level && /^[ -~]+$/.test(p.text)));
});

test('generated words do not repeat back to back', () => {
  const list = generateWords(200, 'beginner').split(' ');
  assert.ok(list.every((w, i) => w !== list[i - 1]));
});

test('adaptive level', () => {
  const good = { wpm: 60, accuracy: 98 };
  const poor = { wpm: 10, accuracy: 70 };
  assert.equal(nextLevel('beginner', [good]), 'beginner');
  assert.equal(nextLevel('beginner', [good, good]), 'intermediate');
  assert.equal(nextLevel('advanced', [poor, poor]), 'intermediate');
});
