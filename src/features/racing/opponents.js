// Local computer opponents. Plain JavaScript: same seed in, same race out.
export const LEVEL_WPM = { beginner: 20, intermediate: 40, advanced: 60, pro: 90 };

export const DRIVERS = [
  { name: 'Comet Bot', color: 'orange', factor: 0.85 },
  { name: 'Pixel Bot', color: 'pink', factor: 1 },
  { name: 'Turbo Bot', color: 'green', factor: 1.12 },
];

// A small seeded random number generator (mulberry32)
export function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Auto uses the player's last 3 races; with fewer than 2 it uses intermediate
export function targetWpm(level, playerWpms = []) {
  if (level !== 'auto') return LEVEL_WPM[level];
  const recent = playerWpms.slice(-3);
  if (recent.length < 2) return LEVEL_WPM.intermediate;
  const average = recent.reduce((sum, wpm) => sum + wpm, 0) / recent.length;
  return Math.max(10, Math.round(average));
}

// Plan the whole race in chunks of 5 characters
function planRace(length, wpm, random) {
  const points = [{ ms: 0, chars: 0 }];
  let ms = 0;
  for (let chars = 0; chars < length;) {
    const size = Math.min(5, length - chars);
    const speed = wpm * (0.8 + random() * 0.4); // speed varies by up to 20%
    if (random() < 0.08) { // simulated mistake: the car stops while "fixing" it
      ms += 300 + random() * 700;
      points.push({ ms, chars });
    }
    chars += size;
    ms += (size / 5 / speed) * 60000;
    points.push({ ms, chars });
  }
  return points;
}

export function createOpponents(level, length, seed, playerWpms) {
  const random = seededRandom(seed);
  const wpm = targetWpm(level, playerWpms);
  return DRIVERS.map((driver) => {
    const points = planRace(length, wpm * driver.factor, random);
    return { ...driver, points, finishMs: points.at(-1).ms };
  });
}

// How many characters has this opponent typed after `ms`?
export function charsAt(opponent, ms) {
  const { points } = opponent;
  const i = points.findIndex((p) => p.ms >= ms);
  if (i === -1) return points.at(-1).chars;
  if (i === 0) return 0;
  const from = points[i - 1];
  const to = points[i];
  return from.chars + ((ms - from.ms) / (to.ms - from.ms)) * (to.chars - from.chars);
}
