// Plain JavaScript, no React. Every function takes a session and returns a NEW one.
// `now` is a time in milliseconds, passed in so that tests can control the clock.
import { calculateAccuracy, calculateWpm } from './metrics.js';

export const MODES = { FREE: 'free', CORRECT: 'correct', STRICT: 'strict' };

export function createSession(target, mode = MODES.CORRECT, limitMs = null) {
  return {
    target, mode, limitMs,     // limitMs is null when there is no time limit
    typed: [],           // characters currently on screen
    attempts: 0,         // every counted key press
    mistakes: 0,         // wrong key presses, even if fixed later
    corrected: 0,        // wrong characters removed with Backspace
    keys: {},            // per expected key: attempts, correct, incorrect
    rejected: false,     // strict mode: was the last key refused?
    status: 'ready',     // ready -> running <-> paused -> finished
    startedAt: null,     // start of the current running stretch
    savedMs: 0,          // time from earlier stretches (before pauses)
  };
}

export const elapsedMs = (s, now) => {
  const ms = s.savedMs + (s.status === 'running' ? now - s.startedAt : 0);
  return s.limitMs ? Math.min(ms, s.limitMs) : ms;
};

// Finish the session if its time limit has run out
export function tick(s, now) {
  const expired = s.limitMs && s.status === 'running' && elapsedMs(s, now) >= s.limitMs;
  return expired ? { ...s, status: 'finished', savedMs: s.limitMs } : s;
}

const canType = (s) => s.status === 'ready' || s.status === 'running';

const hasWrongLast = (s) => {
  const i = s.typed.length - 1;
  return i >= 0 && s.typed[i] !== s.target[i];
};

export function typeChar(session, char, now) {
  const s = tick(session, now); // a key pressed after time is up does not count
  if (!canType(s) || s.typed.length >= s.target.length) return s;
  // Correct-before-continuing: ignore keys until the mistake is removed
  if (s.mode === MODES.CORRECT && hasWrongLast(s)) return s;

  const correct = char === s.target[s.typed.length];
  const refused = !correct && s.mode === MODES.STRICT;
  // Results belong to the key that was EXPECTED; A and a are the same key
  const expected = s.target[s.typed.length];
  const name = expected === ' ' ? 'Space' : expected.toLowerCase();
  const before = s.keys[name] ?? { attempts: 0, correct: 0, incorrect: 0 };
  const keys = { ...s.keys, [name]: {
    attempts: before.attempts + 1,
    correct: before.correct + (correct ? 1 : 0),
    incorrect: before.incorrect + (correct ? 0 : 1),
  } };
  const next = {
    ...s, keys,
    typed: refused ? s.typed : [...s.typed, char],
    attempts: s.attempts + 1,
    mistakes: s.mistakes + (correct ? 0 : 1),
    rejected: refused,
    status: 'running',
    startedAt: s.status === 'ready' ? now : s.startedAt,
  };

  const full = next.typed.length === next.target.length;
  // Free flow may finish with mistakes; the other modes need exact text
  const done = full && (s.mode === MODES.FREE || next.typed.join('') === next.target);
  return done ? { ...next, status: 'finished', savedMs: elapsedMs(next, now) } : next;
}

export function backspace(session, now) {
  const s = tick(session, now);
  if (!canType(s) || s.typed.length === 0) return s;
  return {
    ...s,
    typed: s.typed.slice(0, -1),
    corrected: s.corrected + (hasWrongLast(s) ? 1 : 0),
    rejected: false,
  };
}

// Start the clock without a key press (used by races)
export function start(s, now) {
  return s.status === 'ready' ? { ...s, status: 'running', startedAt: now } : s;
}

export function pause(session, now) {
  const s = tick(session, now);
  return s.status === 'running' ? { ...s, status: 'paused', savedMs: elapsedMs(s, now) } : s;
}

export function resume(s, now) {
  return s.status === 'paused' ? { ...s, status: 'running', startedAt: now } : s;
}

// Numbers for the live display and the results screen
export function getStats(s, now) {
  const ms = elapsedMs(s, now);
  const matching = s.typed.filter((char, i) => char === s.target[i]).length;
  // A word counts when you have reached its end and every letter matches
  let end = 0;
  const words = s.target.split(' ').filter((word) => {
    const start = end;
    end += word.length + 1;
    return s.typed.length >= end - 1 && s.typed.slice(start, end - 1).join('') === word;
  }).length;
  return {
    ms, words, chars: matching,
    attempts: s.attempts, keys: s.keys, textLength: s.target.length,
    wpm: Math.round(calculateWpm(matching, ms)),
    accuracy: Math.floor(calculateAccuracy(s.attempts - s.mistakes, s.attempts)),
    errors: s.mistakes,
    corrected: s.corrected,
    uncorrected: s.typed.length - matching,
    progress: s.target.length ? Math.round((s.typed.length / s.target.length) * 100) : 0,
  };
}

// Make pasted text typeable on a US keyboard
export function normalizeText(text) {
  return text
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...')
    .replace(/\s+/g, ' ')
    .replace(/[^ -~]/g, '')
    .replace(/ {2,}/g, ' ')
    .trim();
}
