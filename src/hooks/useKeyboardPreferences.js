import { useEffect, useState } from 'react';
import { cleanPreferences, loadPreferences, savePreferences } from '../features/keyboard/preferences.js';

export default function useKeyboardPreferences() {
  const [prefs, setPrefs] = useState(() => loadPreferences());
  useEffect(() => savePreferences(prefs), [prefs]);
  const update = (changes) => setPrefs((current) => cleanPreferences({ ...current, ...changes }));
  return [prefs, update];
}
