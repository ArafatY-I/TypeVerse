// One list of pages, used by the sidebar and the placeholder screens.
export const sidebarPages = [
  { id: 'dashboard', label: 'Dashboard', color: 'cyan' },
  { id: 'guided', label: 'Guided Practice', color: 'purple', about: 'Step-by-step lessons for US QWERTY.' },
  { id: 'free', label: 'Free Practice', color: 'cyan', about: 'Type at your own pace.' },
  { id: 'speed', label: 'Speed Test', color: 'orange', about: 'Timed tests of speed and accuracy.' },
  { id: 'games', label: 'Games', color: 'pink', about: 'Typing games. Online multiplayer is Coming Soon.' },
  { id: 'racing', label: 'Computer Racing', color: 'purple', about: 'Race computer opponents by typing.' },
  { id: 'assessment', label: 'Skill Assessment', color: 'green', about: 'Find your starting level.' },
  { id: 'statistics', label: 'Statistics', color: 'orange', about: 'Your progress over time.' },
];

const otherPages = [
  { id: 'account', label: 'Account', color: 'purple', about: 'Google sign-in and cloud-synced progress.' },
  { id: 'settings', label: 'Settings', color: 'cyan', about: 'Your preferences.' },
];

export function findPage(id) {
  return [...sidebarPages, ...otherPages].find((page) => page.id === id) ?? sidebarPages[0];
}
