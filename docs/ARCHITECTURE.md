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
State: local React state; theme saved in localStorage.

## Not implemented
Typing engine, racing, Firebase, database, statistics, automated tests.
Planned: typing logic will live apart from UI components so it can be tested.

## Typing engine (Stage 1, replaces "typing engine" under Not implemented)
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
