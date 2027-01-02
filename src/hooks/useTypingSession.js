import { useEffect, useState } from 'react';
import * as engine from '../features/typing/typingEngine.js';

// Connects the plain-JavaScript engine to React state
export default function useTypingSession(target, mode) {
  const [session, setSession] = useState(() => engine.createSession(target, mode));
  const [now, setNow] = useState(() => performance.now());

  // Redraw the clock four times a second, only while running
  useEffect(() => {
    if (session.status !== 'running') return;
    const timer = setInterval(() => setNow(performance.now()), 250);
    return () => clearInterval(timer);
  }, [session.status]);

  const apply = (action, ...args) => {
    const time = performance.now();
    setNow(time);
    setSession((current) => action(current, ...args, time));
  };

  return {
    session,
    stats: engine.getStats(session, Math.max(now, session.startedAt ?? 0)),
    type: (char) => apply(engine.typeChar, char),
    backspace: () => setSession(engine.backspace),
    pause: () => apply(engine.pause),
    resume: () => apply(engine.resume),
  };
}
