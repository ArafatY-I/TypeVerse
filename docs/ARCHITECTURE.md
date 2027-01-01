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
