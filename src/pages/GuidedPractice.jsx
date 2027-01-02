import { useState } from 'react';
import PracticeSession from '../components/typing/PracticeSession.jsx';
import VirtualKeyboard from '../components/keyboard/VirtualKeyboard.jsx';
import KeyboardSettings from '../components/keyboard/KeyboardSettings.jsx';
import useKeyboardPreferences from '../hooks/useKeyboardPreferences.js';
import { categories, exercises } from '../data/exercises.js';
import { findExercise, nextExercise } from '../features/guided/selectExercise.js';
import { MODES } from '../features/typing/typingEngine.js';

export default function GuidedPractice() {
  const [selectedId, setSelectedId] = useState(null); // null shows the list
  const [attempt, setAttempt] = useState(0);
  const [prefs, updatePrefs] = useKeyboardPreferences();
  const exercise = findExercise(selectedId);

  const open = (id) => { setSelectedId(id); setAttempt((n) => n + 1); };
  const showList = () => setSelectedId(null);

  if (!exercise) {
    return (
      <div className="guided">
        <h1>Guided Practice</h1>
        <p>Pick any exercise. Nothing is locked.</p>
        {categories.map((category) => (
          <section key={category}>
            <h2>{category}</h2>
            <div className="exercise-grid">
              {exercises.filter((e) => e.category === category).map((e) => (
                <button key={e.id} type="button" className="exercise" onClick={() => open(e.id)}>
                  <strong>{e.title}</strong>
                  <span>{e.description}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="guided">
      <h1>{exercise.title}</h1>
      <p>{exercise.description}</p>
      <div className="controls">
        <button type="button" onClick={showList}>All exercises</button>
        <button type="button" onClick={() => open(nextExercise(exercise.id).id)}>Skip to next</button>
      </div>
      <PracticeSession key={attempt} text={exercise.text} mode={MODES.STRICT}
        onRestart={() => setAttempt((n) => n + 1)} onChooseAnother={showList}
        history={{ mode: 'guided', details: { title: exercise.title, category: exercise.category } }}
        resultProps={{ title: 'Exercise complete', chooseLabel: 'Choose another exercise' }}
        renderKeyboard={(keys) => <VirtualKeyboard {...keys} {...prefs} />} />
      <KeyboardSettings prefs={prefs} onChange={updatePrefs} />
    </div>
  );
}
