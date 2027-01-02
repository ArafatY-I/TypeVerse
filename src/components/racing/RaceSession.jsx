import { useEffect, useRef, useState } from 'react';
import useTypingSession from '../../hooks/useTypingSession.js';
import TypingText from '../typing/TypingText.jsx';
import SaveStatus from '../history/SaveStatus.jsx';
import RaceTrack from './RaceTrack.jsx';
import RaceResults from './RaceResults.jsx';
import { handleTypingKey } from '../../features/typing/keyHandler.js';
import { charsAt } from '../../features/racing/opponents.js';
import { COUNTDOWN_MS, countdownLabel, finalStandings, livePosition, ordinal } from '../../features/racing/race.js';

export default function RaceSession({ text, mode, opponents, level, onFinish, ...resultActions }) {
  const { id, session, stats, start, type, backspace, pause, resume } = useTypingSession(text, mode);
  const [countdown, setCountdown] = useState(countdownLabel(0));
  const boxRef = useRef(null);
  const waiting = session.status === 'ready';
  const paused = session.status === 'paused';

  // 3, 2, 1, GO! The race clock starts at GO, even before the first key
  useEffect(() => {
    boxRef.current.focus();
    const began = performance.now();
    const timer = setInterval(() => {
      const passed = performance.now() - began;
      setCountdown(countdownLabel(passed));
      if (passed >= COUNTDOWN_MS) { clearInterval(timer); start(); }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (session.status === 'finished') onFinish(stats);
  }, [session.status]);

  if (session.status === 'finished') {
    const standings = finalStandings(stats, opponents, text.length);
    const details = { opponents: level, position: standings.find((r) => r.isPlayer).position };
    return <RaceResults stats={stats} standings={standings} {...resultActions}
      footer={<SaveStatus id={id} mode="racing" stats={stats} details={details} />} />;
  }

  const racers = [
    { name: 'You', color: 'cyan', isPlayer: true, progress: stats.chars / text.length },
    ...opponents.map((o) => ({ name: o.name, color: o.color, progress: charsAt(o, stats.ms) / text.length })),
  ];

  return (
    <>
      <dl className="stats">
        <div><dt>Position</dt><dd>{waiting ? '-' : ordinal(livePosition(stats.chars, opponents, stats.ms))}</dd></div>
        <div><dt>WPM</dt><dd>{stats.ms < 1000 ? '-' : stats.wpm}</dd></div>
        <div><dt>Accuracy</dt><dd>{stats.accuracy}%</dd></div>
      </dl>
      <p className="countdown" role="status">
        {paused ? 'Paused' : waiting || stats.ms < 800 ? countdown : ''}
      </p>
      <RaceTrack racers={racers} />
      <div ref={boxRef} tabIndex={0} role="textbox" aria-label={`Type this text: ${text}`}
        className={`typing-box ${session.rejected ? 'rejected' : ''}`}
        onKeyDown={(e) => { if (!waiting) handleTypingKey(e, { type, backspace, pause }); }}>
        <TypingText target={text} typed={session.typed} />
      </div>
      <div className="controls">
        <button type="button" disabled={waiting} onClick={() => { if (paused) { resume(); boxRef.current.focus(); } else pause(); }}>
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button type="button" onClick={resultActions.onAgain}>New race</button>
        <button type="button" onClick={resultActions.onLeave}>Leave race</button>
      </div>
    </>
  );
}
