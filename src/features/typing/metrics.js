// Initial metric definitions. Change them here without touching the interface.
export function calculateWpm(correctChars, ms) {
  if (ms <= 0) return 0; // never divide by zero
  return correctChars / 5 / (ms / 60000);
}

export function calculateAccuracy(correctAttempts, totalAttempts) {
  if (totalAttempts <= 0) return 100; // nothing typed, so no mistakes yet
  return (correctAttempts / totalAttempts) * 100;
}
