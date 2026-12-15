// Twin Picture Detective — main spot-the-difference game loop.
// Two near-identical pictures side by side; click either one to ring a
// difference on both, watch the remaining counter fall to zero.
import { differenceScenes, differenceAtPoint } from './difference-scenes.js';
import {
  drawFoundMarker, drawHintMarker, drawMistakeMarker, drawMagnifier,
} from './difference-marker.js';
import { updateRemainingCounter, formatTimer } from './remaining-counter.js';
import { useHint, registerMistake, registerFound } from './hint-and-mistake.js';
import {
  playFoundSound, playMistakeSound, playHintSound, playWinSound,
} from './sound-synth.js';

const els = {
  left: document.getElementById('picture-left'),
  right: document.getElementById('picture-right'),
  level: document.getElementById('level-label'),
  found: document.getElementById('found-counter'),
  remaining: document.getElementById('remaining-counter'),
  timer: document.getElementById('timer-label'),
  mistakes: document.getElementById('mistake-label'),
  hints: document.getElementById('hint-label'),
  score: document.getElementById('score-label'),
  progressBar: document.getElementById('progress-bar'),
  progressText: document.getElementById('progress-text'),
  message: document.getElementById('message-label'),
  levelSelect: document.getElementById('level-select'),
  title: document.getElementById('title-screen'),
  titleScenes: document.getElementById('title-scenes'),
  win: document.getElementById('win-screen'),
  winTitle: document.getElementById('win-title'),
  winStats: document.getElementById('win-stats'),
};
const ctxLeft = els.left.getContext('2d');
const ctxRight = els.right.getContext('2d');

const completedScenes = new Set();
let sceneIndex = 0;
let state = null;
let started = false;

function freshState() {
  return {
    found: new Set(), mistakes: 0, hintsLeft: 3, score: 0,
    hintIndex: -1, hintUntil: 0, mistakeMarks: [],
    over: false, won: false, startAt: performance.now(), frozenSeconds: null,
    cursor: { x: 280, y: 210, side: 'left', visible: false },
  };
}

function scene() { return differenceScenes[sceneIndex]; }

function buildLevelSelect() {
  els.levelSelect.innerHTML = '';
  differenceScenes.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.textContent = `${i + 1}. ${s.icon} ${s.name} (${s.differences.length})`;
    btn.className = `${i === sceneIndex ? 'active' : ''}${completedScenes.has(i) ? ' done' : ''}`;
    btn.onclick = () => { startScene(i); };
    els.levelSelect.appendChild(btn);
  });
  els.titleScenes.innerHTML = differenceScenes
    .map((s) => `<span>${s.icon} ${s.name} · ${s.differences.length} differences</span>`).join('');
}

function startScene(index) {
  sceneIndex = ((index % differenceScenes.length) + differenceScenes.length) % differenceScenes.length;
  state = freshState();
  started = true;
  els.title.classList.add('hidden');
  els.win.classList.add('hidden');
  els.message.textContent =
    `Scene ${sceneIndex + 1}: find all ${scene().differences.length} differences — click either picture!`;
  buildLevelSelect();
  refreshHud();
}

function elapsedSeconds() {
  if (state.frozenSeconds !== null) return state.frozenSeconds;
  return (performance.now() - state.startAt) / 1000;
}

function refreshHud() {
  updateRemainingCounter(els, scene(), sceneIndex, state);
  els.timer.textContent = formatTimer(elapsedSeconds());
}

function drawPicturePair(now) {
  const s = scene();
  const pulse = now / 300;
  for (const [ctx, changed, side] of [[ctxLeft, false, 'left'], [ctxRight, true, 'right']]) {
    ctx.clearRect(0, 0, 560, 420);
    s.drawPicture(ctx, changed);
    for (const index of state.found) drawFoundMarker(ctx, s.differences[index], pulse);
    if (state.hintIndex >= 0 && now < state.hintUntil) {
      drawHintMarker(ctx, s.differences[state.hintIndex], pulse);
    }
    for (const mark of state.mistakeMarks) {
      if (mark.side === side) drawMistakeMarker(ctx, mark.x, mark.y, (now - mark.at) / 900);
    }
    if (state.cursor.visible && state.cursor.side === side && !state.over) {
      drawMagnifier(ctx, state.cursor.x, state.cursor.y);
    }
  }
}

function showWinScreen() {
  const secs = Math.round(elapsedSeconds());
  const bonus = Math.max(0, 300 - secs * 2) + state.hintsLeft * 50;
  state.score += bonus;
  completedScenes.add(sceneIndex);
  els.winTitle.textContent = `🎉 ${scene().name} solved!`;
  els.winStats.innerHTML =
    `All <b>${scene().differences.length} differences</b> ringed on both pictures!<br>` +
    `⏱ Time ${formatTimer(secs).slice(2)} · Mistakes ${state.mistakes} · Hints left ${state.hintsLeft}<br>` +
    `⭐ Score <b>${state.score}</b> (time + hint bonus ${bonus})` +
    (completedScenes.size === differenceScenes.length
      ? '<br>🏆 Every scene solved — Master Detective!' : '');
  els.win.classList.remove('hidden');
  buildLevelSelect();
  refreshHud();
}

function markDifferenceAt(x, y, side) {
  if (!started || state.over) return;
  const index = differenceAtPoint(scene(), state.found, x, y);
  if (index === null) {
    els.message.textContent = registerMistake(state, x, y, side);
    playMistakeSound();
    if (state.over) state.frozenSeconds = elapsedSeconds();
  } else {
    els.message.textContent = registerFound(state, scene(), index);
    playFoundSound();
    if (state.won) {
      state.frozenSeconds = elapsedSeconds();
      playWinSound();
      setTimeout(showWinScreen, 650);
    }
  }
  refreshHud();
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 560,
    y: ((event.clientY - rect.top) / rect.height) * 420,
  };
}

for (const [canvas, side] of [[els.left, 'left'], [els.right, 'right']]) {
  canvas.addEventListener('click', (event) => {
    const p = canvasPoint(canvas, event);
    state.cursor = { x: p.x, y: p.y, side, visible: false };
    markDifferenceAt(p.x, p.y, side);
  });
}

function doHint() {
  if (!started || state.over) return;
  const result = useHint(state, scene());
  els.message.textContent = result.message;
  if (result.ok) playHintSound();
  refreshHud();
}

document.getElementById('hint-button').onclick = doHint;
document.getElementById('restart-button').onclick = () => startScene(sceneIndex);
document.getElementById('next-button').onclick = () => startScene(sceneIndex + 1);
document.getElementById('start-button').onclick = () => startScene(0);
document.getElementById('win-restart').onclick = () => startScene(sceneIndex);
document.getElementById('win-next').onclick = () => startScene(sceneIndex + 1);

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (!started && (key === 'enter' || key === ' ')) { startScene(0); return; }
  if (!started) return;
  const step = event.shiftKey ? 42 : 16;
  const c = state.cursor;
  if (key === 'arrowleft') { c.visible = true; c.x = Math.max(10, c.x - step); event.preventDefault(); }
  else if (key === 'arrowright') { c.visible = true; c.x = Math.min(550, c.x + step); event.preventDefault(); }
  else if (key === 'arrowup') { c.visible = true; c.y = Math.max(10, c.y - step); event.preventDefault(); }
  else if (key === 'arrowdown') { c.visible = true; c.y = Math.min(410, c.y + step); event.preventDefault(); }
  else if (key === 'tab') { c.side = c.side === 'left' ? 'right' : 'left'; c.visible = true; event.preventDefault(); }
  else if (key === 'enter' || key === ' ') { markDifferenceAt(c.x, c.y, c.side); event.preventDefault(); }
  else if (key === 'h') doHint();
  else if (key === 'r') startScene(sceneIndex);
  else if (key === 'n') startScene(sceneIndex + 1);
  else if (['1', '2', '3', '4'].includes(key)) startScene(Number(key) - 1);
});

// Screenshot staging: ?shot=title|play|hint|win presets a readable game state.
function stageScreenshot(shot) {
  if (shot === 'title') { state = freshState(); buildLevelSelect(); refreshHud(); return; }
  startScene(shot === 'hint' ? 2 : 0);
  state.startAt = performance.now() - 84000; // 1:24 on the timer
  if (shot === 'play') {
    [0, 3, 5].forEach((i) => state.found.add(i));
    state.score = 300;
    els.message.textContent = '✓ Found it — the big sail changed colour! 4 still hiding.';
  } else if (shot === 'hint') {
    [1, 4].forEach((i) => state.found.add(i));
    state.score = 175; state.mistakes = 1; state.hintsLeft = 2;
    state.hintIndex = 0; state.hintUntil = performance.now() + 600000;
    state.mistakeMarks.push({ x: 280, y: 240, side: 'right', at: performance.now() + 100000 });
    state.cursor = { x: 96, y: 300, side: 'left', visible: true };
    els.message.textContent = '💡 Hint: look inside the dashed golden ring! ✗ marks a mistake.';
  } else if (shot === 'win') {
    scene().differences.forEach((_, i) => state.found.add(i));
    state.score = 700; state.won = true; state.over = true;
    state.frozenSeconds = 96;
    showWinScreen();
  }
  refreshHud();
}

state = freshState();
buildLevelSelect();
refreshHud();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageScreenshot(shot);

function frame(now) {
  drawPicturePair(now);
  if (started && !state.over) els.timer.textContent = formatTimer(elapsedSeconds());
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
