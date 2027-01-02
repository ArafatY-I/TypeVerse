import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keyForChar, ROWS, FINGERS } from './keyboardLayout.js';
import { DEFAULTS, loadPreferences, savePreferences } from './preferences.js';

test('characters map to keys and Shift on the opposite hand', () => {
  assert.deepEqual(keyForChar('a'), { code: 'KeyA', finger: 'lp', shift: null });
  assert.equal(keyForChar('A').shift, 'ShiftRight');
  assert.equal(keyForChar('?').shift, 'ShiftLeft');
  assert.equal(keyForChar(' ').code, 'Space');
  assert.equal(keyForChar('é'), null);
  assert.equal(keyForChar(undefined), null);
});

test('recommended fingers', () => {
  const expected = { f: 'li', j: 'ri', d: 'lm', k: 'rm', s: 'lr', l: 'rr', ';': 'rp', 5: 'li', 6: 'ri', ' ': 'th' };
  for (const [char, finger] of Object.entries(expected)) assert.equal(keyForChar(char).finger, finger, char);
  assert.ok(ROWS.flat().every((k) => FINGERS[k.finger]));
});

test('preferences are saved, and bad values are repaired', () => {
  const data = {};
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  assert.deepEqual(loadPreferences(storage), DEFAULTS);
  savePreferences({ display: 'keyboard', width: 5000 }, storage);
  assert.deepEqual(loadPreferences(storage), { display: 'keyboard', width: 920 });
  assert.deepEqual(loadPreferences({ getItem: () => '{broken' }), DEFAULTS);
});
