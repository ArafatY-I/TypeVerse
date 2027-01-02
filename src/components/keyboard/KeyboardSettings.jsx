import { MAX_WIDTH, MIN_WIDTH, SIZES } from '../../features/keyboard/preferences.js';

export default function KeyboardSettings({ prefs, onChange }) {
  return (
    <div className="controls">
      <label>Display{' '}
        <select value={prefs.display} onChange={(e) => onChange({ display: e.target.value })}>
          <option value="hidden">Hidden</option>
          <option value="keyboard">Keyboard only</option>
          <option value="hands">Keyboard + hands</option>
        </select>
      </label>
      {Object.entries(SIZES).map(([name, width]) => (
        <button key={name} type="button" aria-pressed={prefs.width === width} onClick={() => onChange({ width })}>{name}</button>
      ))}
      <label>Size{' '}
        <input type="range" min={MIN_WIDTH} max={MAX_WIDTH} step="10" value={prefs.width}
          onChange={(e) => onChange({ width: Number(e.target.value) })} />
      </label>
    </div>
  );
}
