// The found / remaining counter, progress bar and HUD labels.
export function remainingCount(scene, foundSet) {
  return scene.differences.length - foundSet.size;
}

export function updateRemainingCounter(els, scene, sceneIndex, state) {
  const total = scene.differences.length;
  const found = state.found.size;
  const remaining = remainingCount(scene, state.found);
  els.level.textContent = `Scene ${sceneIndex + 1} · ${scene.icon} ${scene.name}`;
  els.found.textContent = `✓ Found ${found}`;
  els.remaining.textContent = `🔎 Remaining ${remaining}`;
  els.progressBar.style.width = `${(found / total) * 100}%`;
  els.progressText.textContent =
    `${found} / ${total} differences found — ${remaining} still hiding!`;
  els.mistakes.textContent =
    `Mistakes ${'♥'.repeat(Math.max(0, 3 - state.mistakes))}${'♡'.repeat(Math.min(3, state.mistakes))}`;
  els.hints.textContent = `Hints ${'💡'.repeat(state.hintsLeft)}${state.hintsLeft === 0 ? '—' : ''}`;
  els.score.textContent = `Score ${state.score}`;
}

export function formatTimer(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `⏱ ${m}:${String(s).padStart(2, '0')}`;
}
