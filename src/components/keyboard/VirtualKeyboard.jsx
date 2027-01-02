import { useEffect, useState } from 'react';
import { FINGERS, ROWS, keyForChar } from '../../features/keyboard/keyboardLayout.js';
import Hands from './Hands.jsx';

// Reusable: give it the next character and the last physical key press
export default function VirtualKeyboard({ nextChar, pressed, display, width }) {
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    if (!pressed) return;
    setFlash(pressed);
    const timer = setTimeout(() => setFlash(null), 220);
    return () => clearTimeout(timer);
  }, [pressed]);

  if (display === 'hidden') return null;
  const next = keyForChar(nextChar);

  const className = (k) => {
    const names = ['key', `finger-${k.finger}`];
    if (next && (k.code === next.code || k.code === next.shift)) names.push('next');
    if (flash?.code === k.code) names.push(flash.wrong ? 'miss' : 'hit');
    return names.join(' ');
  };

  return (
    <div className="keyboard-wrap" style={{ maxWidth: width }}>
      <p className="hint">
        {next ? `Recommended: ${FINGERS[next.finger]}${next.shift ? `, with ${next.shift === 'ShiftLeft' ? 'left' : 'right'} Shift` : ''}` : ''}
      </p>
      <div className="keyboard" aria-hidden="true">
        {ROWS.map((row) => (
          <div className="key-row" key={row[0].code}>
            {row.map((k) => (
              <div key={k.code} className={className(k)} style={{ flexGrow: k.width }} title={FINGERS[k.finger]}>{k.label}</div>
            ))}
          </div>
        ))}
      </div>
      {display === 'hands' && (
        <Hands active={next ? [next.finger, next.shift && (next.shift === 'ShiftLeft' ? 'lp' : 'rp')] : []} />
      )}
    </div>
  );
}
