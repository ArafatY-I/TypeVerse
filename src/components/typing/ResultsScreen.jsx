import formatTime from './formatTime.js';

export default function ResultsScreen({ stats, mode, onRetry, onChooseAnother }) {
  return (
    <section className="results" aria-live="polite">
      <h2>Passage complete</h2>
      <dl className="stats">
        <div><dt>WPM</dt><dd>{stats.wpm}</dd></div>
        <div><dt>Accuracy</dt><dd>{stats.accuracy}%</dd></div>
        <div><dt>Total errors</dt><dd>{stats.errors}</dd></div>
        {mode !== 'strict' && <div><dt>Corrected</dt><dd>{stats.corrected}</dd></div>}
        {mode !== 'strict' && <div><dt>Uncorrected</dt><dd>{stats.uncorrected}</dd></div>}
        <div><dt>Time</dt><dd>{formatTime(stats.ms)}</dd></div>
      </dl>
      <div className="controls">
        <button type="button" onClick={onRetry} autoFocus>Try again</button>
        <button type="button" onClick={onChooseAnother}>Choose another text</button>
        <a href="#dashboard">Back to dashboard</a>
      </div>
    </section>
  );
}
