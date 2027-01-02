import Select from './Select.jsx';
import { LEVELS } from '../../features/speed/difficulty.js';
import { normalizeText } from '../../features/typing/typingEngine.js';

const same = (items) => items.map((item) => [item, item]);
const AMOUNTS = { time: [15, 30, 60, 120], words: [10, 25, 50, 100] };
const CATEGORIES = ['Any', 'Everyday English', 'Vocabulary', 'Technology and knowledge', 'Stories', 'Programming'];

export default function TestSetup({ settings, onChange, level, onStart }) {
  const { format, amount, source, category, adaptive, mode, custom } = settings;
  const set = (changes) => onChange({ ...settings, ...changes });
  const missingText = source === 'custom' && !normalizeText(custom);

  return (
    <div className="setup">
      <Select label="Format" value={format} options={[['time', 'Time'], ['words', 'Word count'], ['passage', 'Passage']]}
        onChange={(v) => set({ format: v, amount: v === 'time' ? 30 : 25 })} />
      {format !== 'passage' && (
        <Select label={format === 'time' ? 'Seconds' : 'Words'} value={amount}
          options={same(AMOUNTS[format])} onChange={(v) => set({ amount: Number(v) })} />
      )}
      <Select label="Text" value={source} options={[['generated', 'Generated'], ['curated', 'Curated passages'], ['custom', 'My own text']]}
        onChange={(v) => set({ source: v })} />
      {source === 'curated' && (
        <Select label="Category" value={category} options={same(CATEGORIES)} onChange={(v) => set({ category: v })} />
      )}
      {source === 'custom' ? (
        <textarea rows="4" maxLength={2000} aria-label="Custom text" placeholder="Paste up to 2000 characters"
          value={custom} onChange={(e) => set({ custom: e.target.value })} />
      ) : (
        <>
          <label><input type="checkbox" checked={adaptive} onChange={(e) => set({ adaptive: e.target.checked })} /> Adaptive difficulty</label>
          <Select label="Difficulty" value={level} options={same(LEVELS)} disabled={adaptive}
            onChange={(v) => set({ level: v })} />
        </>
      )}
      <details>
        <summary>Settings</summary>
        <Select label="Mistakes" value={mode} onChange={(v) => set({ mode: v })}
          options={[['free', 'Free flow'], ['correct', 'Correct before continuing'], ['strict', 'Strict key']]} />
      </details>
      <button type="button" className="start" disabled={missingText} onClick={onStart}>Start test</button>
    </div>
  );
}
