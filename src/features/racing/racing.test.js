import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOpponents, charsAt, targetWpm } from './opponents.js';
import { countdownLabel, pickRaceText, livePosition, finalStandings, ordinal } from './race.js';
import { createSession, start, typeChar, backspace, getStats } from '../typing/typingEngine.js';

test('difficulty changes speed; Auto needs two races', () => {
  const time = (level) => createOpponents(level, 500, 7)[1].finishMs;
  assert.ok(time('beginner') > time('intermediate'));
  assert.ok(time('intermediate') > time('advanced'));
  assert.ok(time('advanced') > time('pro'));
  assert.equal(targetWpm('auto', [80]), 40);
  assert.equal(targetWpm('auto', [50, 70]), 60);
});

test('simulation is repeatable, only moves forward and finishes', () => {
  const [a] = createOpponents('intermediate', 200, 42);
  assert.deepEqual(createOpponents('intermediate', 200, 42)[0], a);
  assert.equal(charsAt(a, 0), 0);
  let before = 0;
  for (let ms = 0; ms < a.finishMs; ms += 250) {
    assert.ok(charsAt(a, ms) >= before);
    before = charsAt(a, ms);
  }
  assert.equal(charsAt(a, a.finishMs + 1), 200);
});

test('countdown then race clock starts at GO', () => {
  assert.deepEqual([0, 1000, 2999, 3000].map(countdownLabel), ['3', '2', '1', 'GO!']);
  const s = start(createSession('ab'), 3000);
  assert.equal(getStats(s, 5000).ms, 2000);
});

test('only correct typing moves the player; mistakes must be fixed', () => {
  let s = typeChar(start(createSession('cat'), 0), 'c', 100);
  s = typeChar(s, 'x', 200);
  assert.equal(getStats(s, 200).chars, 1);
  s = typeChar(typeChar(backspace(s, 300), 'a', 400), 't', 6000);
  const stats = getStats(s, 9999);
  assert.deepEqual([s.status, stats.chars, stats.errors, stats.corrected, stats.uncorrected], ['finished', 3, 1, 1, 0]);
  assert.deepEqual([stats.ms, stats.accuracy], [6000, 75]);
});

test('positions and final rankings', () => {
  const opponents = createOpponents('intermediate', 100, 1);
  assert.equal(livePosition(0, opponents, 10000), 4);
  assert.equal(livePosition(100, opponents, 10000), 1);
  assert.equal(finalStandings({ ms: 1, wpm: 99 }, opponents, 100)[0].name, 'You');
  const slow = finalStandings({ ms: 1e7, wpm: 1 }, opponents, 100);
  assert.deepEqual([slow[3].name, slow[3].position, ordinal(4)], ['You', 4, '4th']);
});

test('recent passages are avoided', () => {
  const first = pickRaceText('Everyday English', 'beginner');
  const second = pickRaceText('Everyday English', 'beginner', first.parts);
  assert.ok(second.parts.every((p) => !first.parts.includes(p)));
});
