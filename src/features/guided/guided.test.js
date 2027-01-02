import { test } from 'node:test';
import assert from 'node:assert/strict';
import { categories, exercises } from '../../data/exercises.js';
import { findExercise, nextExercise } from './selectExercise.js';
import { keyForChar } from '../keyboard/keyboardLayout.js';
import { createSession, typeChar, MODES } from '../typing/typingEngine.js';

test('every category has exercises and every character is on the keyboard', () => {
  assert.equal(categories.length, 7);
  assert.ok(categories.every((c) => exercises.some((e) => e.category === c)));
  assert.equal(new Set(exercises.map((e) => e.id)).size, exercises.length);
  for (const e of exercises) assert.ok([...e.text].every(keyForChar), e.id);
});

test('any exercise can be selected, and skip wraps around', () => {
  assert.ok(exercises.every((e) => findExercise(e.id) === e));
  assert.equal(findExercise('missing'), null);
  assert.equal(nextExercise(exercises.at(-1).id), exercises[0]);
});

test('Strict Key: wrong keys do not advance, right keys do', () => {
  let s = createSession('as', MODES.STRICT);
  s = typeChar(s, 'x', 0);
  assert.deepEqual([s.typed.length, s.mistakes], [0, 1]);
  s = typeChar(typeChar(s, 'a', 0), 's', 100);
  assert.equal(s.status, 'finished');
});
