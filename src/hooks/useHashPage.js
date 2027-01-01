import { useEffect, useState } from 'react';

const readHash = () => window.location.hash.slice(1) || 'dashboard';

// Tiny router: "#speed" in the address bar shows the Speed Test page.
export default function useHashPage() {
  const [pageId, setPageId] = useState(readHash);
  useEffect(() => {
    const update = () => setPageId(readHash());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update); // cleanup
  }, []);
  return pageId;
}
