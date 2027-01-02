// Turns a keyboard event into a typing action. Shared by practice and racing.
export function handleTypingKey(event, { type, backspace, pause }) {
  if (event.ctrlKey || event.metaKey || event.altKey) return; // keep browser shortcuts
  if (event.key === 'Escape') pause();
  else if (event.key === 'Backspace') { event.preventDefault(); backspace(); }
  else if (event.key.length === 1) { event.preventDefault(); type(event.key); }
}
