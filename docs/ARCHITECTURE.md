# Architecture

    src/
      main.jsx            starts React
      App.jsx             layout and page choice
      components/layout/  TopNav, Sidebar
      components/dashboard/  dashboard-only parts
      components/ui/      reusable pieces (Card)
      pages/              one component per screen
      hooks/              reusable state logic
      data/               plain lists (pages)
      styles/             theme.css (colours), layout.css (everything else)

Flow: URL hash -> useHashPage -> App -> page component.
State: local React state; theme and keyboard preferences saved in localStorage.

## Typing engine (Stage 1)
`features/typing/typingEngine.js` holds pure functions: session in, new session out.
`metrics.js` holds formulas; `useTypingSession` connects them to React; components only display.
Key press -> PracticeSession -> hook -> engine -> new session -> re-render.

- WPM = currently matching characters / 5 / minutes (0 if no time has passed)
- Accuracy = correct attempts / all attempts x 100, rounded down (100 before typing)
- Errors = wrong attempts; uncorrected = characters still wrong; corrected = wrong characters erased
- Keys ignored while blocked in correct mode are not attempts. Paused time is excluded.

## Speed Test (Stage 2)
- `features/speed/buildText.js` makes the target text; `difficulty.js` picks the level.
- `data/library.js` holds 50 original passages; `data/words.js` holds generator words.
- The engine takes an optional `limitMs`; `tick()` finishes an expired session.
- `pages/SpeedTest.jsx` reuses `PracticeSession` and `ResultsScreen`.

## Guided Practice (Stage 3)
- `data/exercises.js` holds exercises; `features/guided/selectExercise.js` finds and skips.
- `features/keyboard/` holds the layout data and preference rules (no React).
- `components/keyboard/VirtualKeyboard.jsx` is reusable: pass `nextChar`, `pressed`, `display`, `width`.
- `PracticeSession` shows a keyboard only when given `renderKeyboard`. The engine is unchanged.

## Not implemented
Online multiplayer, games, assessment, Firebase, cloud database, component tests.

## Computer Racing (Stage 4)
- `features/racing/opponents.js` plans each opponent's race from a seed: every 5 characters the
  speed varies up to 20%, with an 8% chance of a 0.3-1 s "mistake" stop. `charsAt(opponent, ms)` reads it.
- Levels: 20/40/60/90 WPM (drivers x0.85, x1, x1.12). Auto averages your last 3 races (needs 2).
- The race clock is the engine's clock (`start()` at GO), so pausing also freezes opponents.
- `features/racing/race.js`: countdown, passage choice, positions, standings.
- `features/typing/keyHandler.js` is shared by practice and racing.

## Saved history and statistics (Stage 5)
- Flow: results screen -> `SaveStatus` -> `createRecord` -> repository -> IndexedDB.
- IndexedDB `typeverse` version 1, store `sessions` (key `id`, indexes `completedAt`, `mode`).
- `database.js` is the only IndexedDB code; another backend needs `add`, `getAll`, `clear`.
- Each attempt has one id and `add()` refuses repeats. Passage text is never stored.
- Overall WPM = all correct characters / 5 / all active minutes. Accuracy = all correct / all attempts.
- Per key: results count against the expected key (lowercased; "Space"). Ignored keys are not counted.
- Strong/weak keys need 10 attempts. Days use local time.
