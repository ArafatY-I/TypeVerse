export const MODE_NAMES = { free: 'Free Practice', speed: 'Speed Test', guided: 'Guided Practice', racing: 'Computer Racing' };

export const createId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

// Turn engine statistics into what we store. The typed text itself is never included.
export function createRecord({ id, mode, stats, details = {}, now = new Date() }) {
  return {
    id, mode, details,
    completedAt: now.toISOString(),
    durationMs: Math.round(stats.ms),
    wpm: stats.wpm,
    accuracy: stats.accuracy,
    attempts: stats.attempts,
    correctAttempts: stats.attempts - stats.errors,
    errors: stats.errors,
    corrected: stats.corrected,
    uncorrected: stats.uncorrected,
    correctChars: stats.chars,
    words: stats.words,
    textLength: stats.textLength,
    keys: stats.keys,
  };
}
