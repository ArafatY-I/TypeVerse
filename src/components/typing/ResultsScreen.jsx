import { useEffect, useRef } from 'react';
import formatTime from './formatTime.js';

export default function ResultsScreen({ stats, mode, onRetry, onChooseAnother,
  title = 'Passage complete', chooseLabel = 'Choose another text', details = [], showCounts, footer }) {
  // Focus the heading, not a button: a late Space key must not restart the test
  const headingRef = useRef(null);
  useEffect(() => headingRef.current.focus(), []);

  return (
    <section className="results" aria-live="polite">
      <h2 ref={headingRef} tabIndex={-1}>{title}</h2>
      <dl className="stats">
        <div><dt>WPM</dt><dd>{stats.wpm}</dd></div>
        <div><dt>Accuracy</dt><dd>{stats.accuracy}%</dd></div>
        <div><dt>Total errors</dt><dd>{stats.errors}</dd></div>
        {mode !== 'strict' && <div><dt>Corrected</dt><dd>{stats.corrected}</dd></div>}
        {mode !== 'strict' && <div><dt>Uncorrected</dt><dd>{stats.uncorrected}</dd></div>}
        <div><dt>Time</dt><dd>{formatTime(stats.ms)}</dd></div>
        {showCounts && <div><dt>Words</dt><dd>{stats.words}</dd></div>}
        {showCounts && <div><dt>Characters</dt><dd>{stats.chars}</dd></div>}
        {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      {footer}
      <div className="controls">
        <button type="button" onClick={onRetry}>Try again</button>
        <button type="button" onClick={onChooseAnother}>{chooseLabel}</button>
        <a href="#dashboard">Back to dashboard</a>
      </div>
    </section>
  );
}
