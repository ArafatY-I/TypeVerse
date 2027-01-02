// Pure calculations on saved records. No React, no database.
import { calculateAccuracy, calculateWpm } from '../typing/metrics.js';

const sum = (items, field) => items.reduce((total, item) => total + item[field], 0);

export function summarize(sessions) {
  const attempts = sum(sessions, 'attempts');
  const totalMs = sum(sessions, 'durationMs'); // paused time was never counted
  return {
    count: sessions.length,
    totalMs,
    // From totals, so a long session counts for more than a short one
    wpm: sessions.length ? Math.round(calculateWpm(sum(sessions, 'correctChars'), totalMs)) : null,
    accuracy: attempts ? Math.floor(calculateAccuracy(sum(sessions, 'correctAttempts'), attempts)) : null,
    best: sessions.length ? Math.max(...sessions.map((s) => s.wpm)) : null,
    words: sum(sessions, 'words'),
  };
}

// Calendar day in the person's own time zone
export function dayKey(value) {
  const d = new Date(value);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const daysBack = (now, n) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - n);

// days = 7, 30 or null (all time). "7 days" means today and the 6 before it.
export function filterRange(sessions, days, now = new Date()) {
  if (!days) return sessions;
  const start = daysBack(now, days - 1);
  return sessions.filter((s) => new Date(s.completedAt) >= start);
}

// One entry per day. For a fixed range, quiet days are included with null values.
export function byDay(sessions, days, now = new Date()) {
  const keys = days
    ? Array.from({ length: days }, (_, i) => dayKey(daysBack(now, days - 1 - i)))
    : [...new Set(sessions.map((s) => dayKey(s.completedAt)))].sort();
  return keys.map((day) => {
    const { count, totalMs, wpm, accuracy } = summarize(sessions.filter((s) => dayKey(s.completedAt) === day));
    return { day, count, totalMs, wpm, accuracy };
  });
}

export function keyPerformance(sessions, minimum = 10) {
  const totals = {};
  for (const session of sessions) {
    for (const [key, k] of Object.entries(session.keys ?? {})) {
      totals[key] ??= { key, attempts: 0, correct: 0 };
      totals[key].attempts += k.attempts;
      totals[key].correct += k.correct;
    }
  }
  const ranked = Object.values(totals).filter((k) => k.attempts >= minimum)
    .map((k) => ({ ...k, accuracy: Math.floor((k.correct / k.attempts) * 100) }))
    .sort((a, b) => b.correct / b.attempts - a.correct / a.attempts || b.attempts - a.attempts);
  const weakest = ranked.filter((k) => k.correct < k.attempts).reverse().slice(0, 5);
  const strongest = ranked.filter((k) => !weakest.includes(k)).slice(0, 5);
  return { strongest, weakest, enough: ranked.length > 0 };
}

export const exportJson = (sessions, now = new Date()) =>
  JSON.stringify({ app: 'TypeVerse', version: 1, exportedAt: now.toISOString(), sessions }, null, 2);

export function formatDuration(ms) {
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
}
