// ROLE: game flow — sixteen giants in order, four minutes each, click
// either picture to catch a lie, wrong clicks cost five seconds,
// three hints per giant, stars and progress saved between visits.

import { COUNTS, HINTS_PER_SCENE, SECONDS_PER_SCENE } from './data.js';
import { buildLevel, lieAt, PANEL_H, PANEL_W } from './engine.js';
import { LEFT_X, paintFrame, PANEL_Y, RIGHT_X, VIEW_H, VIEW_W } from './render.js';
import { soundClear, soundFound, soundHint, soundWrong, toggleMute } from './audio.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);

const save = loadSave();
const state = {
  sceneIndex: 0,
  found: new Set(),
  wrongMarks: [],
  hintLie: null,
  hintsLeft: HINTS_PER_SCENE,
  secondsLeft: SECONDS_PER_SCENE,
  score: 0,
  mistakes: 0,
  cleared: new Set(save.cleared),
  banner: null,
  bannerSub: null,
  message: '',
  over: false,
};
let level = null;
let lastTick = performance.now();

function loadSave() {
  try {
    const raw = localStorage.getItem('seven-lies-save');
    if (raw) return JSON.parse(raw);
  } catch { /* private mode: play without saving */ }
  return { cleared: [], stars: {} };
}
function storeSave() {
  try {
    localStorage.setItem('seven-lies-save', JSON.stringify({
      cleared: [...state.cleared], stars: save.stars,
    }));
  } catch { /* ignore */ }
}

function startScene(index, seed = 1) {
  state.sceneIndex = ((index % COUNTS.giants) + COUNTS.giants) % COUNTS.giants;
  level = buildLevel(state.sceneIndex, seed + state.sceneIndex * 31);
  state.found = new Set();
  state.wrongMarks = [];
  state.hintLie = null;
  state.hintsLeft = HINTS_PER_SCENE;
  state.secondsLeft = SECONDS_PER_SCENE;
  state.mistakes = 0;
  state.banner = null;
  state.bannerSub = null;
  state.over = false;
}

function catchLie(lie) {
  state.found.add(lie.id);
  state.score += 100 + Math.round(state.secondsLeft / 4);
  if (state.hintLie && state.hintLie.id === lie.id) state.hintLie = null;
  soundFound(state.found.size);
  if (state.found.size === level.lies.length) clearScene();
}

function clearScene() {
  state.over = true;
  state.cleared.add(state.sceneIndex);
  const stars = state.mistakes === 0 && state.hintsLeft === HINTS_PER_SCENE ? 3
    : state.mistakes <= 2 ? 2 : 1;
  save.stars[state.sceneIndex] = Math.max(save.stars[state.sceneIndex] || 0, stars);
  storeSave();
  soundClear();
  const done = state.cleared.size >= COUNTS.giants;
  state.banner = done ? 'EVERY GIANT IS HONEST AGAIN!' : `${level.scene.name.toUpperCase()} — ALL 7 LIES CAUGHT`;
  state.bannerSub = done
    ? `Final score ${state.score} · press R to play again`
    : `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} · click or press SPACE for the next giant`;
}

function timeUp() {
  state.over = true;
  state.banner = 'TIME! THE LIES WIN THIS ONE';
  state.bannerSub = `${state.found.size} of 7 lies caught · press R to try this giant again`;
  soundWrong();
}

function panelClick(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * VIEW_W;
  const y = ((clientY - rect.top) / rect.height) * VIEW_H;
  if (state.over) {
    if (state.found.size === level.lies.length && state.cleared.size < COUNTS.giants) {
      startScene(state.sceneIndex + 1);
    }
    return;
  }
  for (const originX of [LEFT_X, RIGHT_X]) {
    const px = x - originX;
    const py = y - PANEL_Y;
    if (px < 0 || px > PANEL_W || py < 0 || py > PANEL_H) continue;
    const lie = lieAt(level.lies, state.found, px, py);
    if (lie) catchLie(lie);
    else {
      state.mistakes += 1;
      state.secondsLeft = Math.max(0, state.secondsLeft - 5);
      state.score = Math.max(0, state.score - 25);
      state.wrongMarks.push({ panelX: originX, x: px, y: py, at: performance.now() });
      soundWrong();
    }
    return;
  }
}

function useHint() {
  if (state.over || state.hintsLeft <= 0) return;
  const open = level.lies.filter((l) => !state.found.has(l.id));
  if (!open.length) return;
  state.hintsLeft -= 1;
  state.hintLie = open[Math.floor(Math.random() * open.length)];
  soundHint();
}

canvas.addEventListener('pointerdown', (e) => panelClick(e.clientX, e.clientY));
window.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'm') toggleMute();
  else if (key === 'r') startScene(state.sceneIndex);
  else if (key === 'n' || key === ' ') {
    if (state.over && state.found.size === level.lies.length) startScene(state.sceneIndex + 1);
    e.preventDefault();
  } else if (key === 'arrowright') startScene(state.sceneIndex + 1);
  else if (key === 'arrowleft') startScene(state.sceneIndex - 1);
});

function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (!state.over && !params.has('shot')) {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) { state.secondsLeft = 0; timeUp(); }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 700);
  paintFrame(ctx, level, state, now);
  requestAnimationFrame(frame);
}

// Screenshot mode: ?shot=1&scene=0&found=3&seed=7 freezes a scene with
// some lies already ringed, exactly as a player mid-game would see it.
function applyShot() {
  const scene = Number(params.get('scene') || 0);
  const seed = Number(params.get('seed') || 7);
  const found = Number(params.get('found') || 0);
  startScene(scene, seed);
  state.score = found * 140;
  state.secondsLeft = 187;
  for (let i = 0; i < Math.min(found, level.lies.length); i++) {
    state.found.add(level.lies[i].id);
  }
  if (params.has('hint')) {
    const open = level.lies.filter((l) => !state.found.has(l.id));
    state.hintLie = open[0] || null;
    state.hintsLeft = HINTS_PER_SCENE - 1;
  }
  document.title = 'SEVEN LIES — shot ready';
}

if (params.has('shot')) applyShot();
else startScene(0);
requestAnimationFrame(frame);

// Exposed for the robot self-test: the same objects the player uses.
window.__sevenLies = { state, get level() { return level; }, startScene, catchLie, useHint };
