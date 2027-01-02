export const LEVELS = ['beginner', 'intermediate', 'advanced'];

// Initial thresholds, easy to tune
const UP_WPM = { beginner: 30, intermediate: 50, advanced: Infinity };
const DOWN_WPM = { beginner: 0, intermediate: 20, advanced: 35 };

// results: recent { wpm, accuracy } at the current level, oldest first
export function nextLevel(level, results) {
  const recent = results.slice(-3);
  if (recent.length < 2) return level; // one test is not enough evidence
  const average = (key) => recent.reduce((sum, r) => sum + r[key], 0) / recent.length;
  const wpm = average('wpm');
  const accuracy = average('accuracy');
  let step = 0;
  if (accuracy < 85 || wpm < DOWN_WPM[level]) step = -1;
  else if (accuracy >= 95 && wpm >= UP_WPM[level]) step = 1;
  const index = Math.min(2, Math.max(0, LEVELS.indexOf(level) + step));
  return LEVELS[index];
}
