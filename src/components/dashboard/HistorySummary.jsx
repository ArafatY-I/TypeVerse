import Card from '../ui/Card.jsx';
import useHistory from '../../hooks/useHistory.js';
import { MODE_NAMES } from '../../features/history/createRecord.js';
import { formatDuration, summarize } from '../../features/history/statistics.js';

export default function HistorySummary() {
  const { sessions, loading, error } = useHistory();
  const total = summarize(sessions);
  const empty = loading ? 'Loading...' : error ? 'Saved history is unavailable in this browser.' : 'No sessions yet. Finish a practice to start.';

  return (
    <>
      <Card title="Progress overview" color="cyan">
        {sessions.length ? (
          <p>{total.count} sessions, best {total.best} WPM, {total.accuracy}% accuracy, {formatDuration(total.totalMs)} practised.</p>
        ) : <p>{empty}</p>}
        <a href="#statistics">View statistics</a>
      </Card>
      <Card title="Recent activity" color="orange">
        {sessions.length ? (
          <ul>
            {sessions.slice(0, 3).map((s) => (
              <li key={s.id}>{MODE_NAMES[s.mode]}: {s.wpm} WPM, {s.accuracy}% ({new Date(s.completedAt).toLocaleDateString()})</li>
            ))}
          </ul>
        ) : <p>{empty}</p>}
      </Card>
    </>
  );
}
