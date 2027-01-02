import { useEffect, useState } from 'react';
import { repository } from '../features/history/sessionRepository.js';

// Loads saved sessions, and reloads whenever they change
export default function useHistory() {
  const [state, setState] = useState({ sessions: [], loading: true, error: false });
  useEffect(() => {
    let active = true;
    const load = () => repository.list().then(
      (sessions) => active && setState({ sessions, loading: false, error: false }),
      () => active && setState({ sessions: [], loading: false, error: true }),
    );
    load();
    const unsubscribe = repository.subscribe(load);
    return () => { active = false; unsubscribe(); };
  }, []);
  return state;
}
