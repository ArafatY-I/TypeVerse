import Sidebar from './components/layout/Sidebar.jsx';
import TopNav from './components/layout/TopNav.jsx';
import Dashboard from './pages/Dashboard.jsx';
import FreePractice from './pages/FreePractice.jsx';
import SpeedTest from './pages/SpeedTest.jsx';
import GuidedPractice from './pages/GuidedPractice.jsx';
import ComputerRacing from './pages/ComputerRacing.jsx';
import Statistics from './pages/Statistics.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import useHashPage from './hooks/useHashPage.js';
import useTheme from './hooks/useTheme.js';
import { findPage } from './data/pages.js';

export default function App() {
  const pageId = useHashPage();
  const { theme, toggleTheme } = useTheme();
  const page = findPage(pageId);

  return (
    <div className="app">
      <TopNav theme={theme} onToggleTheme={toggleTheme} />
      <Sidebar activeId={page.id} />
      <main className="content">
        {page.id === 'dashboard' ? <Dashboard />
          : page.id === 'free' ? <FreePractice />
          : page.id === 'speed' ? <SpeedTest />
          : page.id === 'guided' ? <GuidedPractice />
          : page.id === 'racing' ? <ComputerRacing />
          : page.id === 'statistics' ? <Statistics />
          : <PlaceholderPage page={page} />}
      </main>
    </div>
  );
}
