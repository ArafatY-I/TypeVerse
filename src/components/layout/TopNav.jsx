export default function TopNav({ theme, onToggleTheme }) {
  return (
    <header className="topnav">
      <a className="brand" href="#dashboard">TypeVerse</a>
      <nav className="topnav-actions" aria-label="Account and preferences">
        <button type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Light theme' : 'Dark theme'}
        </button>
        <a href="#settings">Settings</a>
        <a href="#account">Guest account</a>
      </nav>
    </header>
  );
}
