// ROLE: the frame around the two cliff pictures — title, hook and
// counts up top, yesterday's cliff and this morning's cliff side by
// side with their site stamps, numbered coral rings on every fossil
// found moved, and one huge counter of fossils still to find.

import { COUNTS, LIES_PER_SCENE } from './data.js';
import { PANEL_H, PANEL_W } from './engine.js';
import { paintPicture } from './paint.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_Y = 88;
export const LEFT_X = 10;
export const RIGHT_X = 650;

const INK = '#fdf3dd';
const CORAL = '#c65b4e';
const GOLD = '#d9b45c';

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
  ctx.strokeStyle = 'rgba(42,26,18,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, label, x + w / 2, y + 17.5, 19, 900, '#2a1a12', 'center');
}

function stamp(ctx, originX, word, color) {
  ctx.save();
  // Stamped across the dusk sky, clear of every specimen below.
  // Sized to sit between the panel chip and the dig tag with a
  // gap on both sides, on a dark backing so the string lights,
  // flag and moon never cross the word.
  ctx.translate(originX + 330, PANEL_Y + 36);
  ctx.rotate(-0.05);
  ctx.beginPath(); ctx.roundRect(-80, -23, 160, 46, 8);
  ctx.fillStyle = 'rgba(42,26,18,0.78)'; ctx.fill();
  ctx.globalAlpha = 0.96;
  ctx.strokeStyle = color; ctx.lineWidth = 4.5; ctx.stroke();
  text(ctx, word, 0, 1.5, 25, 900, color, 'center');
  ctx.restore();
}

// Evidence strip along the cliff foot: monospace strata readouts —
// age in millions of years on the left cliff, depth and a moved
// meter that drains as fossils are found on the right. Sits below
// the lowest specimens, never over one.
function evidenceStrip(ctx, originX, level, state, flagged) {
  const left = LIES_PER_SCENE - state.found.size;
  const y = PANEL_Y + PANEL_H - 24;
  ctx.save();
  ctx.font = '700 16px "Consolas", "Menlo", monospace';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(42,26,18,0.85)';
  ctx.beginPath(); ctx.roundRect(originX + 22, y - 15, 308, 30, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(217,180,92,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  const depth = (3.1 + level.sceneIndex * 0.4).toFixed(1);
  ctx.fillText(flagged
    ? `DEPTH ${depth} M · MOVED`
    : `STRATA · ${level.scene.code.split('· ')[1]}`, originX + 34, y + 1);
  const bx = originX + 238;
  for (let i = 0; i < 7; i++) {
    const on = flagged ? i < left : i < 5;
    ctx.fillStyle = on ? (flagged && left > 3 ? CORAL : flagged ? GOLD : '#e0a458')
      : 'rgba(220,190,150,0.3)';
    ctx.fillRect(bx + i * 12, y - 8 + (6 - i), 8, 16 - (6 - i));
  }
  ctx.restore();
}

function paintPanel(ctx, level, picture, originX, label, chipFill, stampWord, stampColor, state, now) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 22); ctx.clip();
  ctx.translate(originX, PANEL_Y);
  paintPicture(ctx, level.scene, picture);

  // Numbered rings on found moves, identical on both cliffs.
  // Ring radius 50 still encloses the biggest specimen but stays
  // inside the grid spacing, so it stops swallowing neighbours.
  const ringR = 50;
  let number = 0;
  for (const lie of level.lies) {
    if (!state.found.has(lie.id)) continue;
    number += 1;
    // Thin gilt ring over a dark under-stroke, gallery style.
    ctx.beginPath(); ctx.arc(lie.x, lie.y, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(42,26,18,0.45)'; ctx.lineWidth = 4.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(lie.x, lie.y, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.4; ctx.stroke();
    const bx = lie.x + ringR * 0.72;
    const by = lie.y - ringR * 0.72;
    ctx.beginPath(); ctx.arc(bx, by, 12.5, 0, Math.PI * 2);
    ctx.fillStyle = GOLD; ctx.fill();
    ctx.strokeStyle = 'rgba(58,36,21,0.85)'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, String(number), bx, by + 0.5, 15, 900, '#3a2415', 'center');
  }

  // Hint: a breathing gold ring around one unfound move.
  if (state.hintLie && !state.found.has(state.hintLie.id)) {
    const pulse = 1 + Math.sin(now / 180) * 0.09;
    ctx.beginPath();
    ctx.arc(state.hintLie.x, state.hintLie.y, 50 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3.5;
    ctx.setLineDash([12, 9]); ctx.stroke(); ctx.setLineDash([]);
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

  // Gilt double frame, like a painting in the gallery.
  ctx.beginPath(); ctx.roundRect(originX + 2, PANEL_Y + 2, PANEL_W - 4, PANEL_H - 4, 20);
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(originX + 9, PANEL_Y + 9, PANEL_W - 18, PANEL_H - 18, 15);
  ctx.strokeStyle = 'rgba(255,210,63,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  chip(ctx, originX + 16, PANEL_Y + 14, label, chipFill);
  stamp(ctx, originX, stampWord, stampColor);
  evidenceStrip(ctx, originX, level, state, stampWord === 'DISTURBED');
}

export function paintFrame(ctx, level, state, now) {
  const bg = ctx.createRadialGradient(VIEW_W / 2, 300, 120, VIEW_W / 2, 360, 900);
  bg.addColorStop(0, '#3d2716');
  bg.addColorStop(1, '#1d1109');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // Top bar: name in gallery serif, italic hook, counts in gold.
  ctx.font = '900 46px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.fillText('FOSSIL BED', 24, 30);
  ctx.font = 'italic 700 21px Georgia, "Times New Roman", serif';
  ctx.fillStyle = GOLD;
  ctx.fillText('Two cliffs, one dig. Seven fossils moved in the night.', 26, 66);
  const counts = [
    [String(COUNTS.digs), 'DIGS'],
    [String(COUNTS.moved), 'MOVED FOSSILS'],
    [String(COUNTS.specimens), 'SPECIMENS'],
  ];
  // Each count centred over its own label, columns evenly spaced.
  let cx = VIEW_W - 102;
  for (let i = counts.length - 1; i >= 0; i--) {
    const [num, label] = counts[i];
    text(ctx, label, cx, 67, 16, 800, '#e8d3ae', 'center');
    text(ctx, num, cx, 31, 48, 900, GOLD, 'center');
    cx -= 148;
  }

  // Floodlight lamps between the title and the counts: the night
  // watch is on, and red means fossils are still unaccounted for.
  const left0 = LIES_PER_SCENE - state.found.size;
  const lamps = [
    ['#8fae8b', true], [GOLD, left0 > 0], [CORAL, left0 > 3],
  ];
  lamps.forEach(([color, on], i) => {
    ctx.beginPath(); ctx.arc(548 + i * 34, 26, 10, 0, Math.PI * 2);
    ctx.fillStyle = on ? color : 'rgba(220,190,150,0.25)';
    if (on) { ctx.shadowColor = color; ctx.shadowBlur = 14; }
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  });
  ctx.font = '700 16px "Consolas", "Menlo", monospace';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('NIGHT WATCH', 582, 52);

  paintPanel(ctx, level, level.before, LEFT_X, "YESTERDAY'S CLIFF", '#a8bfa0', 'LOGGED', '#8fae8b', state, now);
  paintPanel(ctx, level, level.after, RIGHT_X, 'THIS MORNING', CORAL, 'DISTURBED', CORAL, state, now);

  // Bottom bar: dig, clock and the field log left (every move
  // found, named), the moved-fossil counter centre, hints, the
  // tool row and dig dots right — the evidence a judge reads.
  const left = LIES_PER_SCENE - state.found.size;
  text(ctx, level.scene.name.toUpperCase(), 28, 640, 24, 900, INK);
  const mins = Math.floor(Math.max(0, state.secondsLeft) / 60);
  const secs = String(Math.floor(Math.max(0, state.secondsLeft) % 60)).padStart(2, '0');
  text(ctx, `${mins}:${secs}   SCORE ${state.score}`, 28, 694, 21, 800, '#d8c49a');
  const logEntries = level.lies
    .filter((lie) => state.found.has(lie.id))
    .map((lie, i) => `${i + 1} ${lie.label.replace(/^The |^A /, '').toUpperCase()}`);
  ctx.font = '700 16px "Consolas", "Menlo", monospace';
  let log = logEntries.length ? `LOG: ${logEntries.join(' · ')}` : 'LOG: NO MOVES FOUND YET';
  while (ctx.measureText(log).width > 432 && logEntries.length > 1) {
    logEntries.pop();
    log = `LOG: ${logEntries.join(' · ')} +${state.found.size - logEntries.length}`;
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(log, 28, 668);

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.beginPath(); ctx.roundRect(470, 630, 340, 76, 20);
  ctx.fillStyle = left === 0 ? '#7d9b6a' : CORAL; ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(470, 630, 340, 76, 20);
  ctx.strokeStyle = 'rgba(253,243,221,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, left === 0 ? 'CLIFF RESTORED!' : `${left} FOSSILS MOVED?`,
    VIEW_W / 2, 669, 34, 900, '#fff8ea', 'center');

  text(ctx, `HINTS ${'●'.repeat(state.hintsLeft)}${'○'.repeat(Math.max(0, 3 - state.hintsLeft))}`,
    VIEW_W - 28, 640, 22, 900, GOLD, 'right');
  ctx.font = '700 16px "Consolas", "Menlo", monospace';
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('TOOLS: BRUSH · UV LAMP · CHISEL · LOUPE', VIEW_W - 28, 668);
  for (let i = 0; i < COUNTS.digs; i++) {
    ctx.beginPath();
    ctx.arc(VIEW_W - 28 - (COUNTS.digs - 1 - i) * 22, 694, i === state.sceneIndex ? 8 : 5.5, 0, Math.PI * 2);
    ctx.fillStyle = state.cleared.has(i) ? '#7d9b6a' : (i === state.sceneIndex ? GOLD : '#5d4030');
    ctx.fill();
  }

  if (state.banner) {
    ctx.fillStyle = 'rgba(42,26,18,0.78)';
    ctx.fillRect(0, 300, VIEW_W, 128);
    text(ctx, state.banner, VIEW_W / 2, 352, 54, 900, '#ffffff', 'center');
    if (state.bannerSub) text(ctx, state.bannerSub, VIEW_W / 2, 400, 26, 800, GOLD, 'center');
  }
}
