import { useEffect, useState } from 'react';
import { createId } from '../features/history/createRecord.js';
import * as engine from '../features/typing/typingEngine.js';

// Connects the plain-JavaScript engine to React state
export default function useTypingSession(target, mode, limitMs) {
  const [session, setSession] = useState(() => engine.createSession(target, mode, limitMs));
  const [id] = useState(createId); // one id per attempt, so it is saved only once
  const [now, setNow] = useState(() => performance.now());

  // Redraw the clock four times a second, only while running
  useEffect(() => {
    if (session.status !== 'running') return;
    const timer = setInterval(() => {
      const time = performance.now();
      setNow(time);
      setSession((current) => engine.tick(current, time)); // ends timed tests
    }, 100);
    return () => clearInterval(timer);
  }, [session.status]);

  const apply = (action, ...args) => {
    const time = performance.now();
    setNow(time);
    setSession((current) => action(current, ...args, time));
  };

  return {
    id,
    session,
    stats: engine.getStats(session, Math.max(now, session.startedAt ?? 0)),
    start: () => apply(engine.start),
    type: (char) => apply(engine.typeChar, char),
    backspace: () => apply(engine.backspace),
    pause: () => apply(engine.pause),
    resume: () => apply(engine.resume),
  };
}
