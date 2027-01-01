import { sidebarPages } from '../../data/pages.js';

export default function Sidebar({ activeId }) {
  return (
    <nav className="sidebar" aria-label="Main">
      {sidebarPages.map((page) => (
        <a key={page.id} href={`#${page.id}`} className={page.color}
          aria-current={page.id === activeId ? 'page' : undefined}>
          {page.label}
        </a>
      ))}
    </nav>
  );
}
