import { useState } from 'react';
import RaceSession from '../components/racing/RaceSession.jsx';
import Select from '../components/speed/Select.jsx';
import { createOpponents, targetWpm } from '../features/racing/opponents.js';
import { pickRaceText } from '../features/racing/race.js';

const CATEGORIES = [['Everyday English', 'Everyday English'], ['Vocabulary', 'Challenging words'],
  ['Technology and knowledge', 'Technology'], ['Programming', 'Programming']];
const LEVELS = ['beginner', 'intermediate', 'advanced'].map((v) => [v, v]);
const OPPONENTS = ['beginner', 'intermediate', 'advanced', 'pro', 'auto'].map((v) => [v, v]);

export default function ComputerRacing() {
  const [settings, setSettings] = useState({ category: 'Everyday English', level: 'beginner', opponents: 'beginner', mode: 'correct' });
  const [passage, setPassage] = useState(() => pickRaceText('Everyday English', 'beginner'));
  const [recent, setRecent] = useState([]);   // recently raced passages (memory only)
  const [wpms, setWpms] = useState([]);       // your race speeds, for Auto (memory only)
  const [race, setRace] = useState(null);     // null shows the lobby
  const [focusDifficulty, setFocusDifficulty] = useState(false);

  const newPassage = (next = settings, used = recent) =>
    pickRaceText(next.category, next.level, [...used, ...passage.parts]);

  function change(changes) {
    const next = { ...settings, ...changes };
    setSettings(next);
    if (changes.category || changes.level) setPassage(newPassage(next));
  }

  function startRace(chosen) {
    const seed = Math.floor(Math.random() * 2 ** 32);
    setPassage(chosen);
    setRecent((list) => [...list, ...chosen.parts].slice(-4));
    setRace({ id: seed, level: settings.opponents, text: chosen.text, mode: settings.mode,
      opponents: createOpponents(settings.opponents, chosen.text.length, seed, wpms) });
  }

  function leave(toDifficulty) {
    setFocusDifficulty(toDifficulty);
    setPassage(newPassage());
    setRace(null);
  }

  return (
    <div className="practice racing">
      <h1>Computer Racing</h1>
      {race ? (
        <RaceSession key={race.id} text={race.text} mode={race.mode} opponents={race.opponents} level={race.level}
          onFinish={(stats) => setWpms((list) => [...list, stats.wpm])}
          onAgain={() => startRace(newPassage())}
          onChangeDifficulty={() => leave(true)} onLeave={() => leave(false)} />
      ) : (
        <div className="setup">
          <p>Race three computer drivers. These are simulations on your device, not real people.</p>
          <div ref={(el) => { if (el && focusDifficulty) el.querySelector('select').focus(); }}>
            <Select label="Opponents" value={settings.opponents} options={OPPONENTS} onChange={(v) => change({ opponents: v })} />
          </div>
          <p className="hint">Typical speed: about {targetWpm(settings.opponents, wpms)} WPM.
            {settings.opponents === 'auto' && wpms.length < 2 && ' Finish 2 races so Auto can match you.'}</p>
          <Select label="Passage type" value={settings.category} options={CATEGORIES} onChange={(v) => change({ category: v })} />
          <Select label="Passage difficulty" value={settings.level} options={LEVELS} onChange={(v) => change({ level: v })} />
          <blockquote>{passage.text}</blockquote>
          <button type="button" onClick={() => setPassage(newPassage())}>Different passage</button>
          <details>
            <summary>Settings</summary>
            <Select label="Mistakes" value={settings.mode} onChange={(v) => change({ mode: v })}
              options={[['correct', 'Correct before continuing'], ['strict', 'Strict key']]} />
          </details>
          <button type="button" className="start" onClick={() => startRace(passage)}>Start race</button>
        </div>
      )}
    </div>
  );
}
