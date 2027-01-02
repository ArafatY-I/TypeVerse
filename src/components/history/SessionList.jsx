import { MODE_NAMES } from '../../features/history/createRecord.js';
import { formatDuration } from '../../features/history/statistics.js';

export default function SessionList({ sessions }) {
  return (
    <div className="table-scroll">
      <table>
        <thead><tr><th>Date</th><th>Mode</th><th>Duration</th><th>WPM</th><th>Accuracy</th><th>Errors</th></tr></thead>
        <tbody>
          {sessions.map((s) => (
            <tr key={s.id}>
              <td>{new Date(s.completedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td>
              <td>{MODE_NAMES[s.mode]}{s.details.title && <span className="hint"> {s.details.title}</span>}</td>
              <td>{formatDuration(s.durationMs)}</td><td>{s.wpm}</td><td>{s.accuracy}%</td><td>{s.errors}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
