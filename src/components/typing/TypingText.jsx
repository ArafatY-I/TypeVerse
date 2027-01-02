import { useEffect, useRef } from 'react';

export default function TypingText({ target, typed }) {
  const currentRef = useRef(null);
  // Scroll so the next character stays in view
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'nearest' });
  }, [typed.length]);

  return [...target].map((char, i) => {
    let state = 'untyped';
    if (i < typed.length) state = typed[i] === char ? 'correct' : 'wrong';
    if (i === typed.length) state = 'current';
    return (
      <span key={i} className={state} ref={i === typed.length ? currentRef : null}>{char}</span>
    );
  });
}
