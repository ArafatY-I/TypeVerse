// Only how the keyboard LOOKS is saved. No practice history.
export const STORAGE_KEY = 'typeverse-keyboard';
export const DISPLAYS = ['hidden', 'keyboard', 'hands'];
export const SIZES = { Compact: 520, Standard: 720, Large: 920 };
export const MIN_WIDTH = 400;
export const MAX_WIDTH = 920;
export const DEFAULTS = { display: 'hands', width: SIZES.Standard };

// Replace anything missing or invalid with a safe value
export function cleanPreferences(saved) {
  const width = Number(saved?.width) || DEFAULTS.width;
  return {
    display: DISPLAYS.includes(saved?.display) ? saved.display : DEFAULTS.display,
    width: Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width)),
  };
}

export function loadPreferences(storage) {
  try {
    return cleanPreferences(JSON.parse((storage ?? localStorage).getItem(STORAGE_KEY)));
  } catch {
    return DEFAULTS;
  }
}

export function savePreferences(prefs, storage) {
  try {
    (storage ?? localStorage).setItem(STORAGE_KEY, JSON.stringify(cleanPreferences(prefs)));
  } catch { /* storage blocked: settings last until the page closes */ }
}
