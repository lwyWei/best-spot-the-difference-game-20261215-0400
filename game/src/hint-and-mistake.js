// Hint button logic and mistake feedback for the difference hunt.
import { firstUnfoundDifference } from './difference-scenes.js';

export function useHint(state, scene) {
  if (state.hintsLeft <= 0 || state.over) {
    return { ok: false, message: 'No hints left — trust your detective eyes! 👀' };
  }
  const index = firstUnfoundDifference(scene, state.found);
  if (index < 0) return { ok: false, message: 'Every difference is already found!' };
  state.hintsLeft -= 1;
  state.hintIndex = index;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 25);
  return { ok: true, message: '💡 Hint: look inside the dashed golden ring!' };
}

export function registerMistake(state, x, y, side) {
  state.mistakes += 1;
  state.score = Math.max(0, state.score - 40);
  state.mistakeMarks.push({ x, y, side, at: performance.now() });
  if (state.mistakes >= 3) {
    state.over = true;
    return '💔 Three mistakes — scene over! Press R to try again.';
  }
  return `✗ Not a difference! ${3 - state.mistakes} ${3 - state.mistakes === 1 ? 'heart' : 'hearts'} left.`;
}

export function registerFound(state, scene, index) {
  state.found.add(index);
  state.hintIndex = -1;
  state.score += 100;
  const remaining = scene.differences.length - state.found.size;
  const label = scene.differences[index].label;
  if (remaining === 0) {
    state.over = true;
    state.won = true;
    return `🎉 Last one — ${label}! Scene solved!`;
  }
  return `✓ Found it — ${label}! ${remaining} still hiding.`;
}
