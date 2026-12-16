// ROLE: the frame around the two pictures — title, hook and counts up
// top, the true picture and the lying picture side by side, numbered
// coral rings on every lie found, and one huge counter of lies left.

import { COUNTS, LIES_PER_SCENE } from './data.js';
import { PANEL_H, PANEL_W } from './engine.js';
import { paintPicture } from './paint.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_Y = 116;
export const LEFT_X = 26;
export const RIGHT_X = 658;

const INK = '#f6f2ff';
const CORAL = '#ff4d5e';
const GOLD = '#ffd23f';

function text(ctx, value, x, y, size, weight, fill, align = 'left') {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fill;
  ctx.fillText(value, x, y);
}

function chip(ctx, x, y, label, fill) {
  ctx.font = '900 19px "Trebuchet MS", "Segoe UI", sans-serif';
  const w = ctx.measureText(label).width + 30;
  ctx.beginPath(); ctx.roundRect(x, y, w, 34, 17);
  ctx.fillStyle = fill; ctx.fill();
  text(ctx, label, x + w / 2, y + 18, 19, 900, '#141033', 'center');
}

function paintPanel(ctx, level, picture, originX, label, chipFill, state, now) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 22); ctx.clip();
  ctx.translate(originX, PANEL_Y);
  paintPicture(ctx, level.scene, picture);

  // Numbered rings on found lies, identical on both pictures.
  let number = 0;
  for (const lie of level.lies) {
    if (!state.found.has(lie.id)) continue;
    number += 1;
    ctx.beginPath(); ctx.arc(lie.x, lie.y, Math.min(lie.r, 58), 0, Math.PI * 2);
    ctx.strokeStyle = CORAL; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(lie.x, lie.y, Math.min(lie.r, 58), 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; ctx.stroke();
    const bx = lie.x + Math.min(lie.r, 58) * 0.72;
    const by = lie.y - Math.min(lie.r, 58) * 0.72;
    ctx.beginPath(); ctx.arc(bx, by, 17, 0, Math.PI * 2);
    ctx.fillStyle = CORAL; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
    text(ctx, String(number), bx, by + 1, 20, 900, '#ffffff', 'center');
  }

  // Hint: a breathing gold ring around one unfound lie.
  if (state.hintLie && !state.found.has(state.hintLie.id)) {
    const pulse = 1 + Math.sin(now / 180) * 0.09;
    ctx.beginPath();
    ctx.arc(state.hintLie.x, state.hintLie.y, Math.min(state.hintLie.r, 58) * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]);
  }

  // Wrong clicks leave a fading X.
  for (const mark of state.wrongMarks) {
    if (mark.panelX !== originX) continue;
    const age = now - mark.at;
    if (age > 650) continue;
    ctx.globalAlpha = 1 - age / 650;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mark.x - 18, mark.y - 18); ctx.lineTo(mark.x + 18, mark.y + 18);
    ctx.moveTo(mark.x + 18, mark.y - 18); ctx.lineTo(mark.x - 18, mark.y + 18);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  ctx.beginPath(); ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 22);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 3; ctx.stroke();
  chip(ctx, originX + 16, PANEL_Y + 14, label, chipFill);
}

export function paintFrame(ctx, level, state, now) {
  ctx.fillStyle = '#0d1230';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // Top bar: name, hook, and the content counts in gold.
  text(ctx, 'SEVEN LIES', 28, 40, 52, 900, INK);
  text(ctx, 'One giant in every picture. Seven lies to catch.', 30, 84, 27, 800, GOLD);
  const counts = [
    [String(COUNTS.giants), 'GIANTS'],
    [String(COUNTS.lies), 'LIES'],
    [String(COUNTS.props), 'BIG PROPS'],
  ];
  let cx = VIEW_W - 28;
  for (let i = counts.length - 1; i >= 0; i--) {
    const [num, label] = counts[i];
    text(ctx, label, cx, 84, 17, 800, '#aab4e8', 'right');
    text(ctx, num, cx, 42, 46, 900, GOLD, 'right');
    cx -= 148;
  }

  paintPanel(ctx, level, level.before, LEFT_X, 'THE TRUE PICTURE', '#7ee2a8', state, now);
  paintPanel(ctx, level, level.after, RIGHT_X, 'SEVEN LIES HIDING', CORAL, state, now);

  // Bottom bar: scene and clock left, the giant counter centre,
  // score, hints and scene dots right.
  const left = LIES_PER_SCENE - state.found.size;
  text(ctx, level.scene.name.toUpperCase(), 28, 648, 24, 900, INK);
  const mins = Math.floor(Math.max(0, state.secondsLeft) / 60);
  const secs = String(Math.floor(Math.max(0, state.secondsLeft) % 60)).padStart(2, '0');
  text(ctx, `${mins}:${secs}   SCORE ${state.score}`, 28, 686, 22, 800, '#aab4e8');

  ctx.beginPath(); ctx.roundRect(452, 630, 376, 76, 20);
  ctx.fillStyle = left === 0 ? '#12b76a' : CORAL; ctx.fill();
  text(ctx, left === 0 ? 'ALL LIES CAUGHT!' : `${left} ${left === 1 ? 'LIE' : 'LIES'} LEFT`,
    VIEW_W / 2, 670, 44, 900, '#ffffff', 'center');

  text(ctx, `HINTS ${'●'.repeat(state.hintsLeft)}${'○'.repeat(Math.max(0, 3 - state.hintsLeft))}`,
    VIEW_W - 28, 648, 22, 900, GOLD, 'right');
  for (let i = 0; i < COUNTS.giants; i++) {
    ctx.beginPath();
    ctx.arc(VIEW_W - 28 - (COUNTS.giants - 1 - i) * 22, 686, i === state.sceneIndex ? 8 : 5.5, 0, Math.PI * 2);
    ctx.fillStyle = state.cleared.has(i) ? '#12b76a' : (i === state.sceneIndex ? GOLD : '#3a4478');
    ctx.fill();
  }

  if (state.banner) {
    ctx.fillStyle = 'rgba(10,12,38,0.72)';
    ctx.fillRect(0, 300, VIEW_W, 128);
    text(ctx, state.banner, VIEW_W / 2, 352, 54, 900, '#ffffff', 'center');
    if (state.bannerSub) text(ctx, state.bannerSub, VIEW_W / 2, 400, 26, 800, GOLD, 'center');
  }
}
