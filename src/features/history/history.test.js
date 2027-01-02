import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRecord, createId, MODE_NAMES } from './createRecord.js';
import { createRepository } from './sessionRepository.js';
import { summarize, byDay, filterRange, keyPerformance, exportJson } from './statistics.js';
import { createSession, typeChar, backspace, getStats, MODES } from '../typing/typingEngine.js';

// Stands in for IndexedDB, which Node does not have
function memory() {
  const rows = new Map();
  return {
    add: async (r) => {
      if (rows.has(r.id)) throw Object.assign(new Error(), { name: 'ConstraintError' });
      rows.set(r.id, r);
    },
    getAll: async () => [...rows.values()],
    clear: async () => rows.clear(),
  };
}

const now = new Date(2027, 0, 10, 12);
const record = (over) => ({ id: createId(), mode: 'free', completedAt: now.toISOString(),
  durationMs: 60000, wpm: 50, correctChars: 250, attempts: 100, correctAttempts: 90, words: 50, keys: {}, ...over });
const type = (s, text) => [...text].reduce((a, c) => typeChar(a, c, 0), s);

test('per-key tracking ignores blocked keys and merges case', () => {
  let s = type(createSession('Aa b'), 'xz'); // z is blocked
  s = type(backspace(s), 'Aa b');
  assert.deepEqual(s.keys.a, { attempts: 3, correct: 2, incorrect: 1 });
  assert.equal(s.keys.Space.attempts, 1);
  assert.equal(type(createSession('a', MODES.STRICT), 'qa').keys.a.attempts, 2);
});

test('records have unique ids, real statistics and no text', () => {
  const stats = getStats(type(createSession('ab', 'free'), 'ax'), 0);
  const made = createRecord({ id: createId(), mode: 'guided', stats, now });
  assert.deepEqual([made.attempts, made.correctAttempts, made.errors, made.uncorrected, made.textLength], [2, 1, 1, 1, 2]);
  assert.equal('text' in made, false);
  assert.notEqual(createId(), createId());
});

test('saves all modes once, filters, orders, clears', async () => {
  const repo = createRepository(memory());
  const records = Object.keys(MODE_NAMES).map((mode, i) => record({ mode, completedAt: `2027-01-0${i + 1}T00:00:00Z` }));
  for (const r of records) assert.equal(await repo.save(r), 'saved');
  assert.equal(await repo.save(records[0]), 'duplicate');
  assert.deepEqual((await repo.list()).map((r) => r.mode), ['racing', 'guided', 'speed', 'free']);
  assert.equal((await repo.list({ mode: 'speed' })).length, 1);
  assert.equal((await repo.list({ limit: 2 })).length, 2);
  await repo.clear(); // touches only the history backend, never preferences
  assert.equal((await repo.list()).length, 0);
});

test('a failing backend is reported', async () => {
  const repo = createRepository({ add: async () => { throw new Error('full'); } });
  await assert.rejects(repo.save(record()));
});

test('totals are weighted by time and attempts', () => {
  const total = summarize([record(), record({ durationMs: 180000, wpm: 10, correctChars: 150, attempts: 300, correctAttempts: 300 })]);
  assert.deepEqual([total.wpm, total.accuracy, total.totalMs, total.best, total.words], [20, 97, 240000, 50, 100]);
  assert.equal(summarize([]).wpm, null);
});

test('date ranges and daily grouping', () => {
  const list = [record(), record(), record({ completedAt: new Date(2027, 0, 1).toISOString() })];
  assert.equal(filterRange(list, 7, now).length, 2);
  assert.equal(filterRange(list, null, now).length, 3);
  const days = byDay(list, 7, now);
  assert.deepEqual([days.length, days[6].count, days[6].totalMs, days[0].wpm], [7, 2, 120000, null]);
});

test('key strengths need 10 attempts', () => {
  const keys = { a: { attempts: 10, correct: 10 }, b: { attempts: 10, correct: 5 }, c: { attempts: 2, correct: 0 } };
  const result = keyPerformance([record({ keys })]);
  assert.deepEqual([result.strongest.map((k) => k.key), result.weakest.map((k) => k.key)], [['a'], ['b']]);
});

test('export holds every session', () => {
  assert.equal(JSON.parse(exportJson([record(), record()], now)).sessions.length, 2);
});
