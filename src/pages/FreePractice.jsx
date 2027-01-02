import { useState } from 'react';
import PracticeSession from '../components/typing/PracticeSession.jsx';
import { passages } from '../data/passages.js';
import { MODES, normalizeText } from '../features/typing/typingEngine.js';

const MAX_LENGTH = 2000;

export default function FreePractice() {
  const [text, setText] = useState(passages[0].text);
  const [mode, setMode] = useState(MODES.CORRECT);
  const [attempt, setAttempt] = useState(0);
  const [draft, setDraft] = useState('');
  const index = passages.findIndex((p) => p.text === text); // -1 means custom text

  const restart = () => setAttempt((n) => n + 1);
  const choose = (newText) => { setText(newText); restart(); };
  const nextPassage = () => choose(passages[(index + 1) % passages.length].text);

  return (
    <div className="practice">
      <h1>Free Practice</h1>
      <div className="controls">
        <label>Passage{' '}
          <select value={index} onChange={(e) => choose(passages[e.target.value].text)}>
            {index === -1 && <option value={-1}>Custom text</option>}
            {passages.map((p, i) => <option key={p.title} value={i}>{p.title}</option>)}
          </select>
        </label>
        <label>Mistakes{' '}
          <select value={mode} onChange={(e) => { setMode(e.target.value); restart(); }}>
            <option value={MODES.CORRECT}>Correct before continuing</option>
            <option value={MODES.FREE}>Free flow</option>
            <option value={MODES.STRICT}>Strict key</option>
          </select>
        </label>
      </div>
      <details>
        <summary>Use your own text</summary>
        <textarea rows="4" maxLength={MAX_LENGTH} value={draft} aria-label="Custom text"
          onChange={(e) => setDraft(e.target.value)} />
        <p className="hint">Up to {MAX_LENGTH} characters. Line breaks become spaces; unsupported symbols are removed.</p>
        <button type="button" disabled={!normalizeText(draft)}
          onClick={() => choose(normalizeText(draft).slice(0, MAX_LENGTH))}>Practise this text</button>
      </details>
      {/* A new key throws away the old session and starts a fresh one */}
      <PracticeSession key={attempt} text={text} mode={mode} onRestart={restart} onChooseAnother={nextPassage}
        history={{ mode: 'free', details: { title: passages[index]?.title ?? 'Custom text' } }} />
    </div>
  );
}
