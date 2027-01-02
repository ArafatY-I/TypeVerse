function Car() {
  return (
    <svg viewBox="0 0 64 30" aria-hidden="true">
      <path fill="currentColor" d="M2 22v-8l10-2 9-9h18l11 9 11 3q3 1 3 7z" />
      <path fill="var(--surface)" d="M24 6h7v7H17zM34 6h5l8 7H34z" />
      <circle cx="16" cy="23" r="6" fill="var(--text)" /><circle cx="48" cy="23" r="6" fill="var(--text)" />
    </svg>
  );
}

// racers: { name, color, progress (0 to 1), isPlayer }
export default function RaceTrack({ racers }) {
  return (
    <ol className="track" aria-label="Race track">
      {racers.map((r) => (
        <li key={r.name} className={`lane ${r.color} ${r.isPlayer ? 'player' : ''}`}>
          <span className="driver">{r.name} <span className="percent">{Math.floor(r.progress * 100)}%</span></span>
          <div className="road">
            <div className="car" style={{ left: `calc((100% - var(--car) - var(--finish)) * ${r.progress} + var(--finish) * ${r.progress >= 1 ? 1 : 0})` }}>
              <Car />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
