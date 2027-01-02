import { passagesFor } from '../speed/buildText.js';
import { calculateWpm } from '../typing/metrics.js';
import { charsAt } from './opponents.js';

export const COUNTDOWN_MS = 3000;

export function countdownLabel(ms) {
  return ms >= COUNTDOWN_MS ? 'GO!' : String(Math.ceil((COUNTDOWN_MS - ms) / 1000));
}

// Join two passages, preferring ones not used recently
export function pickRaceText(category, level, recent = [], random = Math.random) {
  const pool = passagesFor(category, level).map((p) => p.text);
  const order = pool.map((text) => [recent.includes(text) ? 1 + random() : random(), text])
    .sort((a, b) => a[0] - b[0]).map((pair) => pair[1]);
  const parts = order.slice(0, 2);
  return { text: parts.join(' '), parts };
}

export const livePosition = (playerChars, opponents, ms) =>
  1 + opponents.filter((o) => charsAt(o, ms) > playerChars).length;

export function finalStandings(player, opponents, length) {
  const bots = opponents.map((o) => ({
    name: o.name, color: o.color, ms: o.finishMs, wpm: Math.round(calculateWpm(length, o.finishMs)),
  }));
  const you = { name: 'You', color: 'cyan', ms: player.ms, wpm: player.wpm, isPlayer: true };
  // The player is listed first, so the player wins an exact tie
  return [you, ...bots].sort((a, b) => a.ms - b.ms).map((racer, i) => ({ ...racer, position: i + 1 }));
}

export const ordinal = (n) => `${n}${['st', 'nd', 'rd'][n - 1] ?? 'th'}`;
