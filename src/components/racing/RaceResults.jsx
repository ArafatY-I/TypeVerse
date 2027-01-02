import { useEffect, useRef } from 'react';
import formatTime from '../typing/formatTime.js';
import { ordinal } from '../../features/racing/race.js';

export default function RaceResults({ stats, standings, onAgain, onChangeDifficulty, onLeave, footer }) {
  const headingRef = useRef(null);
  useEffect(() => headingRef.current.focus(), []); // a late Space must not press a button
  const you = standings.find((r) => r.isPlayer);

  return (
    <section className="results race-results">
      <h2 ref={headingRef} tabIndex={-1}>{you.position === 1 ? 'You won!' : `You finished ${ordinal(you.position)}`}</h2>
      <dl className="stats">
        <div><dt>WPM</dt><dd>{stats.wpm}</dd></div>
        <div><dt>Accuracy</dt><dd>{stats.accuracy}%</dd></div>
        <div><dt>Time</dt><dd>{(stats.ms / 1000).toFixed(1)}s</dd></div>
      </dl>
      {footer}
      <ol className="standings">
        {standings.map((r) => (
          <li key={r.name} className={`${r.color} ${r.isPlayer ? 'player' : ''}`}>
            <strong>{ordinal(r.position)} {r.name}</strong>
            <span>{r.wpm} WPM, {formatTime(r.ms)}</span>
          </li>
        ))}
      </ol>
      <details>
        <summary>Your mistakes</summary>
        <p>Total: {stats.errors}. Corrected: {stats.corrected}. Uncorrected: {stats.uncorrected}.</p>
      </details>
      <div className="controls">
        <button type="button" onClick={onAgain}>Race again</button>
        <button type="button" onClick={onChangeDifficulty}>Change difficulty</button>
        <button type="button" onClick={onLeave}>Return to Computer Racing</button>
      </div>
    </section>
  );
}
