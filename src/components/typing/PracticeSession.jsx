import { useEffect, useRef, useState } from 'react';
import useTypingSession from '../../hooks/useTypingSession.js';
import TypingText from './TypingText.jsx';
import ResultsScreen from './ResultsScreen.jsx';
import SaveStatus from '../history/SaveStatus.jsx';
import formatTime from './formatTime.js';
import { handleTypingKey } from '../../features/typing/keyHandler.js';

export default function PracticeSession({ text, mode, onRestart, onChooseAnother, limitMs, onFinish, resultProps, renderKeyboard, history }) {
  const [pressed, setPressed] = useState(null); // last physical key, for the keyboard
  const { id, session, stats, type, backspace, pause, resume } = useTypingSession(text, mode, limitMs);
  const boxRef = useRef(null);
  const paused = session.status === 'paused';

  // Focus the typing box, unless the person is still using a dropdown
  useEffect(() => {
    if (document.activeElement?.tagName !== 'SELECT') boxRef.current?.focus();
  }, []);

  // Tell the parent once, when the session ends
  useEffect(() => {
    if (session.status === 'finished') onFinish?.(stats);
  }, [session.status]);

  const progress = limitMs ? Math.round((stats.ms / limitMs) * 100) : stats.progress;
  const time = limitMs ? Math.ceil((limitMs - stats.ms) / 1000) * 1000 : stats.ms;

  function handleKeyDown(event) {
    const wrong = event.key.length === 1 && event.key !== text[session.typed.length];
    if (renderKeyboard && !paused) setPressed({ code: event.code, wrong });
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    handleTypingKey(event, { type, backspace, pause });
  }

  function togglePause() {
    if (paused) { resume(); boxRef.current.focus(); } else pause();
  }

  if (session.status === 'finished') {
    return <ResultsScreen stats={stats} mode={mode} onRetry={onRestart} onChooseAnother={onChooseAnother} {...resultProps}
      footer={<SaveStatus id={id} stats={stats} {...history} />} />;
  }

  return (
    <>
      <dl className="stats">
        <div><dt>WPM</dt><dd>{stats.ms < 1000 ? '-' : stats.wpm}</dd></div>
        <div><dt>Accuracy</dt><dd>{stats.accuracy}%</dd></div>
        <div><dt>Errors</dt><dd>{stats.errors}</dd></div>
        <div><dt>{limitMs ? 'Time left' : 'Time'}</dt><dd>{formatTime(time)}</dd></div>
        <div><dt>Progress</dt><dd>{progress}%</dd></div>
      </dl>
      <progress max="100" value={progress} aria-label="Completion" />
      <div ref={boxRef} tabIndex={0} role="textbox" aria-label={`Type this text: ${text}`}
        className={`typing-box ${session.rejected ? 'rejected' : ''}`} onKeyDown={handleKeyDown}>
        <TypingText target={text} typed={session.typed} />
      </div>
      {renderKeyboard?.({ nextChar: text[session.typed.length], pressed })}
      <p role="status" className="hint">
        {paused ? 'Paused. Press Resume to continue.'
          : session.rejected ? 'Wrong key. Try again.'
          : 'Click the text and type. Esc pauses.'}
      </p>
      <div className="controls">
        <button type="button" onClick={togglePause} disabled={session.status === 'ready'}>
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button type="button" onClick={onRestart}>Restart</button>
        <a href="#dashboard">Exit to dashboard</a>
      </div>
    </>
  );
}
