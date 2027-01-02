import { indexedDbBackend } from './database.js';

export function createRepository(backend) {
  const listeners = new Set();
  const changed = () => listeners.forEach((listener) => listener());

  return {
    async save(record) {
      try {
        await backend.add(record);
      } catch (error) {
        if (error?.name === 'ConstraintError') return 'duplicate'; // already saved
        throw error;
      }
      changed();
      return 'saved';
    },
    // Newest first, optionally only one mode and only the first `limit`
    async list({ mode, limit } = {}) {
      const all = await backend.getAll();
      return all.filter((s) => !mode || s.mode === mode)
        .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
        .slice(0, limit);
    },
    async clear() {
      await backend.clear();
      changed();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

export const repository = createRepository(indexedDbBackend);
