import { exercises } from '../../data/exercises.js';

export const findExercise = (id) => exercises.find((e) => e.id === id) ?? null;

// "Skip" goes to the following exercise and wraps around; nothing is ever locked
export function nextExercise(id) {
  const index = exercises.findIndex((e) => e.id === id);
  return exercises[(index + 1) % exercises.length];
}
