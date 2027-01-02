import { words } from '../../data/words.js';
import { library } from '../../data/library.js';

const pick = (items, random) => items[Math.floor(random() * items.length)];

// Random words, never repeating one of the previous 10
export function generateWords(count, level, random = Math.random) {
  const result = [];
  while (result.length < count) {
    const recent = result.slice(-10).map((w) => w.toLowerCase().replace(/[.,]/g, ''));
    let word = pick(words[level].filter((w) => !recent.includes(w)), random);
    if (level === 'advanced' && result.length % 8 === 0) word = word[0].toUpperCase() + word.slice(1);
    if (level === 'advanced' && result.length % 8 === 7) word += '.';
    result.push(word);
  }
  return result.join(' ');
}

export function passagesFor(category, level) {
  // "Any" leaves code out, so ordinary tests stay ordinary prose
  const inCategory = library.filter((p) =>
    category === 'Any' ? p.category !== 'Programming' : p.category === category);
  const atLevel = inCategory.filter((p) => p.level === level);
  return atLevel.length ? atLevel : inCategory;
}

// Join chunks (repeating only when all are used up) into exactly `count` words
export function fillWords(chunks, count) {
  const all = chunks.join(' ').split(' ').filter(Boolean);
  if (!all.length) return '';
  return Array.from({ length: count }, (_, i) => all[i % all.length]).join(' ');
}

export function buildText(settings, level, random = Math.random) {
  const { format, amount, source, category, custom } = settings;
  const count = format === 'words' ? amount : Math.ceil((amount / 60) * 250) + 20;

  if (source === 'generated') return generateWords(format === 'passage' ? 40 : count, level, random);
  if (source === 'custom') return format === 'passage' ? custom : fillWords([custom], count);

  const pool = passagesFor(category, level).map((p) => p.text);
  if (format === 'passage') return pick(pool, random);
  // Shuffle so each test starts somewhere different
  const shuffled = pool.map((text) => [random(), text]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return fillWords(shuffled, count);
}
