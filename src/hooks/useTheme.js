import { useEffect, useState } from 'react';

const KEY = 'typeverse-theme';

function readSavedTheme() {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark'; // storage can be blocked by the browser
  }
}

export default function useTheme() {
  const [theme, setTheme] = useState(readSavedTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme; // CSS reads this
    try { localStorage.setItem(KEY, theme); } catch { /* not saved */ }
  }, [theme]);
  const toggleTheme = () => setTheme((now) => (now === 'dark' ? 'light' : 'dark'));
  return { theme, toggleTheme };
}
