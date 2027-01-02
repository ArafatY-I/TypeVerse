import { useState } from 'react';
import TestSetup from '../components/speed/TestSetup.jsx';
import PracticeSession from '../components/typing/PracticeSession.jsx';
import { buildText } from '../features/speed/buildText.js';
import { nextLevel } from '../features/speed/difficulty.js';
import { normalizeText } from '../features/typing/typingEngine.js';

const defaults = {
  format: 'time', amount: 30, source: 'generated', category: 'Any',
  level: 'beginner', adaptive: true, mode: 'free', custom: '',
};
const FORMAT_NAMES = { time: (n) => `${n} seconds`, words: (n) => `${n} words`, passage: () => 'Passage' };

export default function SpeedTest() {
  const [settings, setSettings] = useState(defaults);
  const [test, setTest] = useState(null); // null shows the setup screen
  const [attempt, setAttempt] = useState(0);
  const [history, setHistory] = useState([]); // memory only, never saved

  function start() {
    const custom = normalizeText(settings.custom).slice(0, 2000);
    setTest({ ...settings, custom, text: buildText({ ...settings, custom }, settings.level) });
    setAttempt((n) => n + 1);
  }

  // Adaptive difficulty changes only the level used by the NEXT test
  function finish(stats) {
    if (!test.adaptive || test.source === 'custom' || stats.chars < 20) return;
    const results = [...history, stats];
    const level = nextLevel(test.level, results);
    setHistory(level === test.level ? results : []);
    setSettings((current) => ({ ...current, level }));
  }

  return (
    <div className="practice">
      <h1>Speed Test</h1>
      {!test ? (
        <TestSetup settings={settings} onChange={setSettings} level={settings.level} onStart={start} />
      ) : (
        <PracticeSession key={attempt} text={test.text} mode={test.mode} onFinish={finish}
          history={{ mode: 'speed', details: {
            format: test.format, target: test.format === 'passage' ? null : test.amount,
            difficulty: test.source === 'custom' ? null : test.level,
            category: test.source === 'curated' ? test.category : null, source: test.source,
          } }}
          limitMs={test.format === 'time' ? test.amount * 1000 : null}
          onRestart={() => setAttempt((n) => n + 1)} onChooseAnother={() => setTest(null)}
          resultProps={{
            title: 'Test complete', chooseLabel: 'New test',
            details: [
              ['Format', FORMAT_NAMES[test.format](test.amount)],
              ['Difficulty', test.source === 'custom' ? 'Custom text' : test.level],
            ],
            showCounts: true,
          }} />
      )}
    </div>
  );
}
