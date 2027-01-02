import { useState } from 'react';
import useHistory from '../hooks/useHistory.js';
import Chart from '../components/history/Chart.jsx';
import SessionList from '../components/history/SessionList.jsx';
import { MODE_NAMES } from '../features/history/createRecord.js';
import { repository } from '../features/history/sessionRepository.js';
import { byDay, exportJson, filterRange, formatDuration, keyPerformance, summarize } from '../features/history/statistics.js';

const RANGES = [['7 days', 7], ['30 days', 30], ['All time', null]];
const PAGE = 20;

function download(text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  Object.assign(document.createElement('a'), { href: url, download: 'typeverse-history.json' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Keys({ title, keys, color }) {
  return (
    <div className={`card ${color}`}>
      <h2>{title}</h2>
      {keys.length ? (
        <ul className="keys-list">
          {keys.map((k) => <li key={k.key}><kbd>{k.key}</kbd> {k.accuracy}% of {k.attempts} attempts</li>)}
        </ul>
      ) : <p>Nothing to list.</p>}
    </div>
  );
}

export default function Statistics() {
  const { sessions, loading, error } = useHistory();
  const [days, setDays] = useState(7);
  const [mode, setMode] = useState('');
  const [shown, setShown] = useState(PAGE);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState('');

  if (loading) return <p role="status">Loading your history...</p>;
  if (error) return <p role="alert">Saved history could not be read. Browser storage may be blocked.</p>;

  const inRange = filterRange(sessions, days);
  const total = summarize(inRange);
  const daily = byDay(inRange, days);
  const keys = keyPerformance(inRange);
  const list = inRange.filter((s) => !mode || s.mode === mode);
  const points = (field) => daily.map((d) => ({ label: d.day.slice(5), value: d[field] }));
  const tiles = [
    ['Sessions', total.count], ['Practice time', formatDuration(total.totalMs)],
    ['Overall WPM', total.wpm ?? '-'], ['Average accuracy', total.accuracy === null ? '-' : `${total.accuracy}%`],
    ['Personal best (all time)', summarize(sessions).best ?? '-'], ['Words typed', total.words],
  ];

  async function clear() {
    try {
      await repository.clear();
      setMessage('History cleared.');
    } catch {
      setMessage('History could not be cleared.');
    }
    setConfirming(false);
  }

  return (
    <div className="statistics">
      <h1>Statistics</h1>
      <p className="hint">History is stored only in this browser on this device. Cloud sync comes in a later stage.</p>
      <p role="status">{message}</p>
      {!sessions.length ? (
        <p>No saved sessions yet. <a href="#free">Complete a practice session</a> to see your progress.</p>
      ) : (
        <>
          <div className="controls" role="group" aria-label="Time range">
            {RANGES.map(([name, value]) => (
              <button key={name} type="button" aria-pressed={days === value} onClick={() => { setDays(value); setShown(PAGE); }}>{name}</button>
            ))}
          </div>
          <dl className="tiles">{tiles.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {!inRange.length ? <p>No sessions in this time range.</p> : (
            <>
              <div className="grid">
                <Chart title="WPM by day" points={points('wpm')} />
                <Chart title="Accuracy by day" points={points('accuracy')} unit="%" color="green" />
                <Chart title="Practice time by day" points={points('totalMs')} color="orange" format={formatDuration} />
                <Chart title="Sessions by mode" color="pink"
                  points={Object.entries(MODE_NAMES).map(([id, name]) => ({ label: name, value: inRange.filter((s) => s.mode === id).length }))} />
              </div>
              <ul className="hint">
                {Object.entries(MODE_NAMES).map(([id, name]) => <li key={id}>{name}: {inRange.filter((s) => s.mode === id).length}</li>)}
              </ul>
              {keys.enough ? (
                <div className="grid">
                  <Keys title="Strongest keys" keys={keys.strongest} color="green" />
                  <Keys title="Keys to practise" keys={keys.weakest} color="pink" />
                </div>
              ) : <p>Key strengths appear after a key has at least 10 attempts in this range.</p>}
              <h2>History</h2>
              <label>Mode{' '}
                <select value={mode} onChange={(e) => { setMode(e.target.value); setShown(PAGE); }}>
                  <option value="">All modes</option>
                  {Object.entries(MODE_NAMES).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                </select>
              </label>
              {list.length ? <SessionList sessions={list.slice(0, shown)} /> : <p>No sessions for this mode.</p>}
              {list.length > shown && <button type="button" onClick={() => setShown(shown + PAGE)}>Load more</button>}
            </>
          )}
          <div className="controls">
            <button type="button" onClick={() => download(exportJson(sessions))}>Export history (JSON)</button>
            {confirming ? (
              <>
                <span>Delete all {sessions.length} sessions? This cannot be undone.</span>
                <button type="button" onClick={clear}>Yes, delete all</button>
                <button type="button" onClick={() => setConfirming(false)}>Cancel</button>
              </>
            ) : <button type="button" onClick={() => setConfirming(true)}>Clear history</button>}
          </div>
        </>
      )}
    </div>
  );
}
