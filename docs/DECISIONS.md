# Decisions

## Confirmed by the owner
React; JavaScript only (no TypeScript); Vite; CSS; Firebase later; GitHub is the source of truth;
no direct pushes to main; few dependencies.

## Made in Stage 0 (open to change)
- Hash-based navigation in a small hook, no router library: enough for now and easy to read.
- Plain CSS with variables for themes, no UI library.
- Google Fonts: Bricolage Grotesque (headings), Figtree (body).

## Still to be decided
Router library later? Test tool (e.g. Vitest)? Firestore data model; hosting provider.

## Stage 1
- Correct Before Continuing is the Free Practice default.
- Engine is pure JavaScript, tested with Node's test runner (no new packages).
- Keys are read with onKeyDown on a focusable box; desktop keyboards only.
- Nothing is saved; progress will be account-based later.

## Stage 2
- Free Flow is the Speed Test default. The timer starts on the first key and stops while paused.
- Adaptive level uses the last 2-3 results in memory; it never changes duration or word count.
- Short text is repeated to fill timed and word-count tests.

## Stage 5
- History lives in IndexedDB on this device; localStorage is only for visual preferences.
- Guests need no account. Cloud sync waits for Firebase.
