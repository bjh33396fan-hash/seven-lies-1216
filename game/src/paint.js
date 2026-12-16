// ROLE: the X-ray picture itself — a suitcase on the scanner belt,
// eighteen glowing items packed inside it (organic orange, metal
// blue, dense white, as a real airport scanner paints them), scan
// lines and the machine frame around it. Both bags are painted by
// this one function, so they can only differ where the engine
// tampered.

import { CONTRABAND, MATERIALS } from './data.js';
import { CASE, PANEL_H, PANEL_W } from './engine.js';

export const ITEM_KINDS = [
  'bottle', 'shoe', 'camera', 'book', 'umbrella', 'hat', 'key', 'phone',
  'scissors', 'banana', 'fish', 'snake', 'skull', 'goldbar', 'diamond',
  'toygun', 'octopus', 'toothbrush', 'headphones', 'watch', 'wallet',
  'sunglasses', 'glove', 'ball', 'guitar', 'binoculars', 'pillbottle',
  'coins', 'shell', 'crown', 'anchor', 'rockettoy',
];

function hexA(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

function glow(ctx, color, draw) {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 24;
  ctx.fillStyle = hexA(color, 0.5);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.9;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  draw(ctx);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = hexA(color, 0.55);
  ctx.lineWidth = 1.6;
  draw(ctx);
  ctx.restore();
}

function shape(ctx, r, points, close = true) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x * r, y * r) : ctx.moveTo(x * r, y * r)));
  if (close) ctx.closePath();
  ctx.fill(); ctx.stroke();
}
function disc(ctx, x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}
function ring(ctx, x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}
function box(ctx, x, y, w, h, r = 4) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke();
}
function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

// Item silhouettes, drawn in a unit box scaled by r (half-width).
const PAINTERS = {
  bottle(ctx, r) {
    shape(ctx, r, [[-0.32, -0.55], [-0.32, -0.95], [0.32, -0.95], [0.32, -0.55],
      [0.55, -0.2], [0.55, 0.95], [-0.55, 0.95], [-0.55, -0.2]]);
    line(ctx, -0.55 * r, 0.25 * r, 0.55 * r, 0.25 * r);
    line(ctx, -0.55 * r, 0.6 * r, 0.55 * r, 0.6 * r);
  },
  shoe(ctx, r) {
    shape(ctx, r, [[-0.95, 0.55], [-0.95, -0.5], [-0.45, -0.5], [-0.1, 0.05],
      [0.55, 0.2], [0.95, 0.45], [0.95, 0.75], [-0.95, 0.75]]);
    line(ctx, -0.95 * r, 0.55 * r, 0.95 * r, 0.55 * r);
    line(ctx, -0.6 * r, -0.2 * r, -0.25 * r, 0.1 * r);
  },
  camera(ctx, r) {
    box(ctx, -0.95 * r, -0.55 * r, 1.9 * r, 1.25 * r, 8);
    box(ctx, -0.35 * r, -0.85 * r, 0.7 * r, 0.32 * r, 5);
    disc(ctx, 0, 0.08 * r, 0.42 * r);
    ring(ctx, 0, 0.08 * r, 0.24 * r);
    disc(ctx, 0.68 * r, -0.32 * r, 0.1 * r);
  },
  book(ctx, r) {
    box(ctx, -0.7 * r, -0.9 * r, 1.4 * r, 1.8 * r, 5);
    line(ctx, -0.45 * r, -0.9 * r, -0.45 * r, 0.9 * r);
    line(ctx, -0.2 * r, -0.5 * r, 0.45 * r, -0.5 * r);
    line(ctx, -0.2 * r, -0.15 * r, 0.45 * r, -0.15 * r);
    line(ctx, -0.2 * r, 0.2 * r, 0.3 * r, 0.2 * r);
  },
  umbrella(ctx, r) {
    ctx.beginPath();
    ctx.arc(0, 0.15 * r, 0.95 * r, Math.PI, 0);
    ctx.quadraticCurveTo(0.48 * r, -0.12 * r, 0, 0.15 * r);
    ctx.quadraticCurveTo(-0.48 * r, -0.12 * r, -0.95 * r, 0.15 * r);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    line(ctx, 0, -0.8 * r, 0, 0.7 * r);
    ctx.beginPath(); ctx.arc(0.18 * r, 0.7 * r, 0.18 * r, Math.PI, 0, true); ctx.stroke();
    line(ctx, -0.5 * r, -0.55 * r, -0.25 * r, 0.05 * r);
    line(ctx, 0.5 * r, -0.55 * r, 0.25 * r, 0.05 * r);
  },
  hat(ctx, r) {
    shape(ctx, r, [[-0.55, 0.35], [-0.45, -0.65], [0.45, -0.65], [0.55, 0.35]]);
    box(ctx, -0.98 * r, 0.35 * r, 1.96 * r, 0.3 * r, 8);
    line(ctx, -0.5 * r, 0.05 * r, 0.5 * r, 0.05 * r);
  },
  key(ctx, r) {
    ring(ctx, -0.5 * r, -0.35 * r, 0.42 * r);
    ring(ctx, -0.5 * r, -0.35 * r, 0.2 * r);
    line(ctx, -0.18 * r, -0.05 * r, 0.85 * r, 0.8 * r);
    line(ctx, 0.55 * r, 0.5 * r, 0.85 * r, 0.35 * r);
    line(ctx, 0.78 * r, 0.72 * r, 0.95 * r, 0.5 * r);
  },
  phone(ctx, r) {
    box(ctx, -0.5 * r, -0.95 * r, 1.0 * r, 1.9 * r, 10);
    box(ctx, -0.36 * r, -0.72 * r, 0.72 * r, 1.3 * r, 4);
    disc(ctx, 0, 0.78 * r, 0.09 * r);
  },
  scissors(ctx, r) {
    ring(ctx, -0.55 * r, 0.62 * r, 0.3 * r);
    ring(ctx, 0.05 * r, 0.78 * r, 0.3 * r);
    line(ctx, -0.4 * r, 0.4 * r, 0.8 * r, -0.9 * r);
    line(ctx, -0.05 * r, 0.5 * r, -0.75 * r, -0.85 * r);
    disc(ctx, -0.18 * r, -0.05 * r, 0.09 * r);
  },
  banana(ctx, r) {
    ctx.beginPath();
    ctx.arc(-0.1 * r, -0.55 * r, 1.05 * r, 0.25, 2.5);
    ctx.arc(0.12 * r, -0.72 * r, 0.92 * r, 2.35, 0.4, true);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    line(ctx, 0.78 * r, -0.62 * r, 0.95 * r, -0.95 * r);
  },
  fish(ctx, r) {
    ctx.beginPath();
    ctx.ellipse(-0.15 * r, 0, 0.72 * r, 0.45 * r, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    shape(ctx, r, [[0.45, 0], [0.98, -0.55], [0.98, 0.55]]);
    disc(ctx, -0.55 * r, -0.12 * r, 0.09 * r);
    ctx.beginPath(); ctx.arc(-0.25 * r, 0, 0.3 * r, -1.1, 1.1); ctx.stroke();
    line(ctx, -0.1 * r, -0.42 * r, 0.15 * r, -0.75 * r);
    line(ctx, 0.15 * r, -0.75 * r, 0.3 * r, -0.35 * r);
  },
  snake(ctx, r) {
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-0.85 * r, 0.7 * r);
    ctx.bezierCurveTo(-0.2 * r, 0.95 * r, 0.75 * r, 0.55 * r, 0.45 * r, 0.05 * r);
    ctx.bezierCurveTo(0.15 * r, -0.45 * r, -0.55 * r, -0.3 * r, -0.35 * r, -0.75 * r);
    ctx.stroke();
    ctx.lineWidth = 3.4;
    disc(ctx, -0.32 * r, -0.82 * r, 0.24 * r);
    disc(ctx, -0.4 * r, -0.88 * r, 0.05 * r);
    line(ctx, -0.12 * r, -0.95 * r, 0.18 * r, -1.05 * r);
    line(ctx, 0.18 * r, -1.05 * r, 0.3 * r, -0.92 * r);
  },
  skull(ctx, r) {
    disc(ctx, 0, -0.18 * r, 0.68 * r);
    box(ctx, -0.38 * r, 0.3 * r, 0.76 * r, 0.55 * r, 6);
    disc(ctx, -0.28 * r, -0.2 * r, 0.17 * r);
    disc(ctx, 0.28 * r, -0.2 * r, 0.17 * r);
    shape(ctx, r, [[0, 0.02], [-0.11, 0.3], [0.11, 0.3]]);
    line(ctx, -0.18 * r, 0.55 * r, -0.18 * r, 0.82 * r);
    line(ctx, 0.02 * r, 0.55 * r, 0.02 * r, 0.82 * r);
    line(ctx, 0.22 * r, 0.55 * r, 0.22 * r, 0.82 * r);
  },
  goldbar(ctx, r) {
    shape(ctx, r, [[-0.55, -0.45], [0.55, -0.45], [0.9, 0.5], [-0.9, 0.5]]);
    shape(ctx, r, [[-0.55, -0.45], [0.55, -0.45], [0.72, 0.05], [-0.72, 0.05]]);
  },
  diamond(ctx, r) {
    shape(ctx, r, [[-0.85, -0.35], [-0.4, -0.8], [0.4, -0.8], [0.85, -0.35], [0, 0.9]]);
    line(ctx, -0.85 * r, -0.35 * r, 0.85 * r, -0.35 * r);
    line(ctx, -0.4 * r, -0.8 * r, -0.25 * r, -0.35 * r);
    line(ctx, 0.4 * r, -0.8 * r, 0.25 * r, -0.35 * r);
    line(ctx, -0.25 * r, -0.35 * r, 0, 0.9 * r);
    line(ctx, 0.25 * r, -0.35 * r, 0, 0.9 * r);
  },
  toygun(ctx, r) {
    shape(ctx, r, [[-0.95, -0.55], [0.75, -0.55], [0.75, -0.15], [0.1, -0.15],
      [0.25, 0.75], [-0.25, 0.75], [-0.45, -0.15], [-0.95, -0.15]]);
    box(ctx, 0.75 * r, -0.5 * r, 0.22 * r, 0.3 * r, 3);
    disc(ctx, -0.55 * r, -0.35 * r, 0.12 * r);
    line(ctx, -0.45 * r, 0.2 * r, 0.05 * r, 0.2 * r);
  },
  octopus(ctx, r) {
    ctx.beginPath(); ctx.arc(0, -0.1 * r, 0.62 * r, Math.PI, 0);
    ctx.lineTo(0.62 * r, 0.25 * r); ctx.lineTo(-0.62 * r, 0.25 * r);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    for (const dx of [-0.48, -0.18, 0.14, 0.46]) {
      ctx.beginPath();
      ctx.moveTo(dx * r, 0.25 * r);
      ctx.quadraticCurveTo((dx - 0.18) * r, 0.6 * r, dx * r, 0.88 * r);
      ctx.stroke();
    }
    disc(ctx, -0.24 * r, -0.28 * r, 0.09 * r);
    disc(ctx, 0.24 * r, -0.28 * r, 0.09 * r);
  },
  toothbrush(ctx, r) {
    box(ctx, -0.14 * r, -0.25 * r, 0.28 * r, 1.2 * r, 8);
    box(ctx, -0.2 * r, -0.95 * r, 0.4 * r, 0.72 * r, 8);
    for (const y of [-0.8, -0.58, -0.36]) line(ctx, 0.2 * r, y * r, 0.45 * r, y * r);
  },
  headphones(ctx, r) {
    ctx.beginPath(); ctx.arc(0, 0.25 * r, 0.8 * r, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0.25 * r, 0.62 * r, Math.PI, 0); ctx.stroke();
    box(ctx, -0.95 * r, 0.15 * r, 0.34 * r, 0.72 * r, 10);
    box(ctx, 0.61 * r, 0.15 * r, 0.34 * r, 0.72 * r, 10);
  },
  watch(ctx, r) {
    box(ctx, -0.24 * r, -0.98 * r, 0.48 * r, 1.96 * r, 8);
    disc(ctx, 0, 0, 0.55 * r);
    ring(ctx, 0, 0, 0.4 * r);
    line(ctx, 0, 0, 0, -0.32 * r);
    line(ctx, 0, 0, 0.24 * r, 0.1 * r);
  },
  wallet(ctx, r) {
    box(ctx, -0.92 * r, -0.6 * r, 1.84 * r, 1.2 * r, 10);
    box(ctx, 0.25 * r, -0.28 * r, 0.67 * r, 0.56 * r, 8);
    disc(ctx, 0.58 * r, 0, 0.1 * r);
    line(ctx, -0.92 * r, -0.28 * r, 0.25 * r, -0.28 * r);
  },
  sunglasses(ctx, r) {
    box(ctx, -0.95 * r, -0.35 * r, 0.78 * r, 0.66 * r, 14);
    box(ctx, 0.17 * r, -0.35 * r, 0.78 * r, 0.66 * r, 14);
    line(ctx, -0.17 * r, -0.2 * r, 0.17 * r, -0.2 * r);
    line(ctx, -0.8 * r, 0.18 * r, -0.35 * r, -0.22 * r);
    line(ctx, 0.32 * r, 0.18 * r, 0.77 * r, -0.22 * r);
  },
  glove(ctx, r) {
    shape(ctx, r, [[-0.45, 0.95], [-0.5, -0.1], [-0.72, -0.45], [-0.45, -0.62],
      [-0.3, -0.35], [-0.28, -0.85], [-0.02, -0.85], [0.02, -0.4],
      [0.12, -0.95], [0.38, -0.9], [0.4, -0.35], [0.62, -0.7],
      [0.85, -0.5], [0.6, 0.2], [0.5, 0.95]]);
    line(ctx, -0.47 * r, 0.62 * r, 0.52 * r, 0.62 * r);
  },
  ball(ctx, r) {
    disc(ctx, 0, 0, 0.88 * r);
    shape(ctx, r, [[0, -0.38], [0.36, -0.12], [0.22, 0.32], [-0.22, 0.32], [-0.36, -0.12]]);
    line(ctx, 0, -0.38 * r, 0, -0.88 * r);
    line(ctx, 0.36 * r, -0.12 * r, 0.82 * r, -0.3 * r);
    line(ctx, -0.36 * r, -0.12 * r, -0.82 * r, -0.3 * r);
    line(ctx, 0.22 * r, 0.32 * r, 0.5 * r, 0.74 * r);
    line(ctx, -0.22 * r, 0.32 * r, -0.5 * r, 0.74 * r);
  },
  guitar(ctx, r) {
    disc(ctx, -0.35 * r, 0.45 * r, 0.52 * r);
    disc(ctx, -0.08 * r, 0.08 * r, 0.4 * r);
    ring(ctx, -0.28 * r, 0.32 * r, 0.2 * r);
    shape(ctx, r, [[0.12, -0.18], [0.78, -0.85], [0.95, -0.68], [0.32, 0.02]]);
    line(ctx, 0.3 * r, -0.05 * r, -0.55 * r, 0.72 * r);
  },
  binoculars(ctx, r) {
    box(ctx, -0.88 * r, -0.55 * r, 0.68 * r, 1.35 * r, 12);
    box(ctx, 0.2 * r, -0.55 * r, 0.68 * r, 1.35 * r, 12);
    box(ctx, -0.2 * r, -0.35 * r, 0.4 * r, 0.3 * r, 5);
    ring(ctx, -0.54 * r, 0.55 * r, 0.24 * r);
    ring(ctx, 0.54 * r, 0.55 * r, 0.24 * r);
    line(ctx, -0.88 * r, -0.2 * r, -0.2 * r, -0.2 * r);
    line(ctx, 0.2 * r, -0.2 * r, 0.88 * r, -0.2 * r);
  },
  pillbottle(ctx, r) {
    box(ctx, -0.55 * r, -0.45 * r, 1.1 * r, 1.4 * r, 10);
    box(ctx, -0.62 * r, -0.9 * r, 1.24 * r, 0.45 * r, 6);
    line(ctx, -0.35 * r, 0.05 * r, 0.35 * r, 0.05 * r);
    line(ctx, 0, -0.18 * r, 0, 0.28 * r);
    line(ctx, -0.35 * r, 0.55 * r, 0.35 * r, 0.55 * r);
  },
  coins(ctx, r) {
    for (const [x, y] of [[-0.45, 0.45], [0.05, 0.6], [0.5, 0.4], [-0.2, 0.05], [0.3, -0.05], [0.02, -0.45]]) {
      disc(ctx, x * r, y * r, 0.34 * r);
    }
    ring(ctx, 0.02 * r, -0.45 * r, 0.18 * r);
  },
  shell(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, 0.75 * r);
    ctx.arc(0, 0.1 * r, 0.85 * r, Math.PI * 0.15, Math.PI * 0.85, true);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
      line(ctx, 0, 0.75 * r, Math.sin(a) * 0.82 * r, 0.1 * r - Math.cos(a) * 0.82 * r);
    }
    ctx.beginPath(); ctx.arc(0, 0.1 * r, 0.5 * r, Math.PI, 0); ctx.stroke();
  },
  crown(ctx, r) {
    shape(ctx, r, [[-0.9, 0.6], [-0.9, -0.55], [-0.42, -0.05], [0, -0.85],
      [0.42, -0.05], [0.9, -0.55], [0.9, 0.6]]);
    disc(ctx, -0.9 * r, -0.68 * r, 0.13 * r);
    disc(ctx, 0, -0.98 * r, 0.13 * r);
    disc(ctx, 0.9 * r, -0.68 * r, 0.13 * r);
    line(ctx, -0.9 * r, 0.32 * r, 0.9 * r, 0.32 * r);
    disc(ctx, 0, 0.05 * r, 0.13 * r);
  },
  anchor(ctx, r) {
    ring(ctx, 0, -0.72 * r, 0.2 * r);
    line(ctx, 0, -0.52 * r, 0, 0.75 * r);
    line(ctx, -0.55 * r, -0.3 * r, 0.55 * r, -0.3 * r);
    ctx.beginPath(); ctx.arc(0, 0.05 * r, 0.72 * r, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    shape(ctx, r, [[-0.72, 0.28], [-0.95, 0.02], [-0.45, 0.02]]);
    shape(ctx, r, [[0.72, 0.28], [0.95, 0.02], [0.45, 0.02]]);
  },
  rockettoy(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, -0.98 * r);
    ctx.quadraticCurveTo(0.5 * r, -0.45 * r, 0.42 * r, 0.35 * r);
    ctx.lineTo(-0.42 * r, 0.35 * r);
    ctx.quadraticCurveTo(-0.5 * r, -0.45 * r, 0, -0.98 * r);
    ctx.fill(); ctx.stroke();
    disc(ctx, 0, -0.3 * r, 0.2 * r);
    shape(ctx, r, [[-0.42, 0.05], [-0.85, 0.7], [-0.42, 0.62]]);
    shape(ctx, r, [[0.42, 0.05], [0.85, 0.7], [0.42, 0.62]]);
    shape(ctx, r, [[-0.22, 0.5], [0, 0.98], [0.22, 0.5]]);
  },
};

// Inner structure lines, drawn bright over the silhouette so each
// item reads at thumbnail size: lens rings, laces, page lines,
// scale arcs, eye sockets, strings, gem points.
const DETAILS = {
  bottle(ctx, r) { line(ctx, -0.32*r, -0.78*r, 0.32*r, -0.78*r); ring(ctx, 0, 0.42*r, 0.2*r); },
  shoe(ctx, r) { for (let i=0;i<3;i++) line(ctx, (-0.55+i*0.28)*r, (-0.28+i*0.16)*r, (-0.3+i*0.28)*r, (-0.05+i*0.16)*r); },
  camera(ctx, r) { ring(ctx, 0, 0.08*r, 0.55*r); disc(ctx, -0.14*r, -0.06*r, 0.08*r); line(ctx, -0.95*r, -0.2*r, 0.95*r, -0.2*r); },
  book(ctx, r) { line(ctx, -0.2*r, 0.5*r, 0.45*r, 0.5*r); ring(ctx, 0.12*r, -0.62*r, 0.14*r); },
  umbrella(ctx, r) { ring(ctx, 0, -0.82*r, 0.1*r); },
  hat(ctx, r) { disc(ctx, 0, -0.35*r, 0.14*r); },
  key(ctx, r) { disc(ctx, -0.5*r, -0.35*r, 0.08*r); },
  phone(ctx, r) { line(ctx, -0.36*r, -0.3*r, 0.36*r, -0.3*r); line(ctx, -0.36*r, 0.05*r, 0.2*r, 0.05*r); },
  scissors(ctx, r) { ring(ctx, -0.55*r, 0.62*r, 0.16*r); ring(ctx, 0.05*r, 0.78*r, 0.16*r); },
  banana(ctx, r) { ctx.beginPath(); ctx.arc(-0.02*r, -0.6*r, 0.95*r, 0.35, 2.3); ctx.stroke(); },
  fish(ctx, r) { for (const dx of [-0.05, 0.18]) { ctx.beginPath(); ctx.arc(dx*r, 0, 0.3*r, -1.1, 1.1); ctx.stroke(); } },
  snake(ctx, r) { for (const [x,y] of [[-0.55,0.72],[-0.05,0.78],[0.42,0.42],[0.28,-0.05],[-0.2,-0.35]]) { ctx.beginPath(); ctx.arc(x*r, y*r, 0.13*r, 0.3, 2.6); ctx.stroke(); } },
  skull(ctx, r) { ring(ctx, -0.28*r, -0.2*r, 0.24*r); ring(ctx, 0.28*r, -0.2*r, 0.24*r); },
  goldbar(ctx, r) { line(ctx, -0.4*r, 0.28*r, 0.4*r, 0.28*r); disc(ctx, 0, -0.2*r, 0.11*r); },
  diamond(ctx, r) { line(ctx, -0.4*r, -0.8*r, 0.4*r, -0.8*r); disc(ctx, -0.55*r, -0.62*r, 0.07*r); disc(ctx, 0.55*r, -0.62*r, 0.07*r); },
  toygun(ctx, r) { ring(ctx, -0.55*r, -0.35*r, 0.2*r); line(ctx, -0.9*r, -0.35*r, 0.7*r, -0.35*r); },
  octopus(ctx, r) { for (const dx of [-0.48,-0.18,0.14,0.46]) disc(ctx, dx*r, 0.62*r, 0.07*r); ctx.beginPath(); ctx.arc(0, -0.05*r, 0.3*r, 0.4, 2.7); ctx.stroke(); },
  toothbrush(ctx, r) { line(ctx, 0, -0.1*r, 0, 0.8*r); },
  headphones(ctx, r) { line(ctx, -0.78*r, 0.35*r, -0.78*r, 0.68*r); line(ctx, 0.78*r, 0.35*r, 0.78*r, 0.68*r); },
  watch(ctx, r) { for (let i=0;i<4;i++){ const a=i*Math.PI/2; disc(ctx, Math.sin(a)*0.47*r, -Math.cos(a)*0.47*r, 0.05*r);} },
  wallet(ctx, r) { line(ctx, -0.7*r, 0.35*r, 0.05*r, 0.35*r); },
  sunglasses(ctx, r) { disc(ctx, -0.56*r, -0.02*r, 0.1*r); disc(ctx, 0.56*r, -0.02*r, 0.1*r); },
  glove(ctx, r) { line(ctx, -0.3*r, 0.3*r, 0.35*r, 0.3*r); },
  ball(ctx, r) { ring(ctx, 0, 0, 0.62*r); },
  guitar(ctx, r) { for (const o of [-0.09, 0, 0.09]) line(ctx, (0.35+o)*r, (-0.12+o)*r, (-0.5+o)*r, (0.68+o)*r); disc(ctx, 0.85*r, -0.78*r, 0.09*r); },
  binoculars(ctx, r) { disc(ctx, -0.54*r, 0.55*r, 0.1*r); disc(ctx, 0.54*r, 0.55*r, 0.1*r); },
  pillbottle(ctx, r) { for (const x of [-0.4,-0.13,0.13,0.4]) line(ctx, x*r, -0.88*r, x*r, -0.5*r); },
  coins(ctx, r) { ring(ctx, -0.45*r, 0.45*r, 0.18*r); ring(ctx, 0.5*r, 0.4*r, 0.18*r); },
  shell(ctx, r) { ctx.beginPath(); ctx.arc(0, 0.1*r, 0.68*r, Math.PI, 0); ctx.stroke(); disc(ctx, 0, 0.62*r, 0.1*r); },
  crown(ctx, r) { disc(ctx, -0.48*r, 0.05*r, 0.1*r); disc(ctx, 0.48*r, 0.05*r, 0.1*r); disc(ctx, 0, 0.48*r, 0.09*r); },
  anchor(ctx, r) { disc(ctx, 0, -0.72*r, 0.08*r); },
  rockettoy(ctx, r) { ring(ctx, 0, -0.3*r, 0.3*r); line(ctx, -0.42*r, 0.35*r, 0.42*r, 0.35*r); },
};

function paintItem(ctx, item) {
  if (item.gone) return;
  ctx.save();
  ctx.translate(item.x, item.y);
  if (item.flip) ctx.scale(-1, 1);
  // Contraband category halo: a faint red dotted ring on every
  // should-not-be-there kind, in both bags alike — it flags the
  // category, never which one was tampered with.
  if (CONTRABAND.includes(item.kind)) {
    ctx.beginPath(); ctx.arc(0, 0, item.r * 1.32, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,77,94,0.4)'; ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 7]); ctx.stroke(); ctx.setLineDash([]);
  }
  glow(ctx, MATERIALS[item.material], (c) => PAINTERS[item.kind](c, item.r * 1.13));
  const detail = DETAILS[item.kind];
  if (detail) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.fillStyle = 'rgba(10,20,45,0.85)';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    detail(ctx, item.r * 1.13);
    ctx.restore();
  }
  ctx.restore();
}

// Folded clothes under the items: soft X-ray blocks, stripes and
// mesh pockets filling the case so no corner reads empty. Seeded
// only by the scene code, so both bags match pixel for pixel.
function paintClothing(ctx, scene) {
  const { x, y, w, h } = CASE;
  let seed = 0;
  for (const ch of scene.code) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => {
    seed ^= seed << 13; seed >>>= 0;
    seed ^= seed >> 17;
    seed ^= seed << 5; seed >>>= 0;
    return seed / 4294967296;
  };
  const tones = ['rgba(255,154,42,0.13)', 'rgba(53,182,255,0.12)',
    'rgba(190,215,255,0.10)', 'rgba(255,120,90,0.11)'];
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, h - 20, 28); ctx.clip();
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const bx = x + 18 + col * ((w - 36) / 3) + (rnd() - 0.5) * 14;
      const by = y + 18 + row * ((h - 36) / 3) + (rnd() - 0.5) * 12;
      const bw = (w - 36) / 3 - 14;
      const bh = (h - 36) / 3 - 14;
      ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 16);
      ctx.fillStyle = tones[Math.floor(rnd() * tones.length)]; ctx.fill();
      ctx.strokeStyle = 'rgba(200,225,255,0.20)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = 'rgba(220,240,255,0.13)'; ctx.lineWidth = 5;
      for (let s = 1; s <= 3; s++) {
        ctx.beginPath();
        ctx.moveTo(bx + 10, by + (bh * s) / 4);
        ctx.lineTo(bx + bw - 10, by + (bh * s) / 4);
        ctx.stroke();
      }
      ctx.beginPath(); ctx.roundRect(bx + bw - 44, by + 10, 32, 26, 6);
      ctx.strokeStyle = 'rgba(220,240,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(160,205,255,0.10)'; ctx.lineWidth = 1.5;
  for (let gx = x + 24; gx < x + w - 16; gx += 18) {
    ctx.beginPath(); ctx.moveTo(gx, y + 14); ctx.lineTo(gx, y + h - 14); ctx.stroke();
  }
  ctx.restore();
}

// One travel sticker per trip, stuck on the case corner: sun,
// briefcase, snowflake, paw, note, fish, tent, heart, rocket,
// chef hat, camera, skull-and-crossbones.
function paintSticker(ctx, scene, cx, cy) {
  const n = parseInt(scene.code.slice(4, 6), 10) || 1;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);
  ctx.beginPath(); ctx.arc(0, 0, 23, 0, Math.PI * 2);
  ctx.fillStyle = '#f6f2ff'; ctx.fill();
  ctx.strokeStyle = scene.shell; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = '#141033'; ctx.fillStyle = '#141033';
  ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const r = 13;
  if (n === 1) { disc(ctx, 0, 0, 6); for (let i=0;i<8;i++){const a=i*Math.PI/4; line(ctx, Math.cos(a)*9, Math.sin(a)*9, Math.cos(a)*14, Math.sin(a)*14);} }
  else if (n === 2) { box(ctx, -11, -6, 22, 15, 3); line(ctx, -5, -6, -5, -11); line(ctx, 5, -6, 5, -11); line(ctx, -5, -11, 5, -11); }
  else if (n === 3) { for (let i=0;i<6;i++){const a=i*Math.PI/3; line(ctx, 0, 0, Math.cos(a)*13, Math.sin(a)*13);} }
  else if (n === 4) { disc(ctx, 0, 5, 7); for (const [x,y] of [[-10,-4],[-4,-9],[4,-9],[10,-4]]) disc(ctx, x, y, 3.4); }
  else if (n === 5) { disc(ctx, -5, 8, 5); line(ctx, 0, 8, 0, -12); line(ctx, 0, -12, 10, -8); line(ctx, 10, -8, 10, 4); disc(ctx, 5, 4, 5); }
  else if (n === 6) { ctx.beginPath(); ctx.ellipse(-2, 0, 10, 6, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke(); shape(ctx, 1, [[7,0],[14,-6],[14,6]]); }
  else if (n === 7) { shape(ctx, 1, [[0,-13],[14,10],[-14,10]]); shape(ctx, 1, [[0,-2],[6,10],[-6,10]]); }
  else if (n === 8) { ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-16, 0, -9, -13, 0, -5); ctx.bezierCurveTo(9, -13, 16, 0, 0, 12); ctx.fill(); }
  else if (n === 9) { ctx.beginPath(); ctx.moveTo(0,-14); ctx.quadraticCurveTo(7,-5,6,5); ctx.lineTo(-6,5); ctx.quadraticCurveTo(-7,-5,0,-14); ctx.fill(); disc(ctx, 0, -3, 3); shape(ctx, 1, [[-4,8],[0,15],[4,8]]); }
  else if (n === 10) { disc(ctx, -6, -4, 6); disc(ctx, 6, -4, 6); disc(ctx, 0, -8, 6); box(ctx, -9, 2, 18, 9, 2); }
  else if (n === 11) { box(ctx, -13, -8, 26, 17, 3); ring(ctx, 0, 0, 6); disc(ctx, 9, -4, 2); }
  else { disc(ctx, 0, -4, 9); box(ctx, -5, 3, 10, 7, 2); line(ctx, -13, 13, 13, 5); line(ctx, -13, 5, 13, 13); }
  void r;
  ctx.restore();
}

function paintCase(ctx, scene) {
  const { x, y, w, h } = CASE;
  ctx.strokeStyle = 'rgba(180,205,255,0.85)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 70, y); ctx.lineTo(x + w / 2 - 70, y - 42);
  ctx.lineTo(x + w / 2 + 70, y - 42); ctx.lineTo(x + w / 2 + 70, y);
  ctx.stroke();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 34);
  ctx.fillStyle = 'rgba(24,52,110,0.55)'; ctx.fill();
  ctx.strokeStyle = scene.shell; ctx.lineWidth = 7;
  ctx.shadowColor = scene.shell; ctx.shadowBlur = 16; ctx.stroke();
  ctx.shadowBlur = 0;
  for (const [px, py] of [[x + 6, y + 6], [x + w - 6, y + 6], [x + 6, y + h - 6], [x + w - 6, y + h - 6]]) {
    ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2);
    ctx.fillStyle = scene.shell; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2.5; ctx.stroke();
  }
  ctx.beginPath(); ctx.roundRect(x + 14, y + 14, w - 28, h - 28, 26);
  ctx.strokeStyle = 'rgba(190,215,255,0.35)'; ctx.lineWidth = 2.5; ctx.stroke();
  paintClothing(ctx, scene);
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = 'rgba(220,235,255,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 8, y + h / 2); ctx.lineTo(x + w - 8, y + h / 2); ctx.stroke();
  ctx.setLineDash([]);
  for (const fx of [0.18, 0.5, 0.82]) {
    ctx.beginPath();
    ctx.moveTo(x + w * fx, y + 16); ctx.lineTo(x + w * fx, y + h - 16);
    ctx.strokeStyle = 'rgba(160,190,240,0.16)'; ctx.lineWidth = 12; ctx.stroke();
  }
  for (const dx of [52, w - 52]) {
    ctx.beginPath(); ctx.arc(x + dx, y + h + 16, 17, 0, Math.PI * 2);
    ctx.fillStyle = '#0a1730'; ctx.fill();
    ctx.strokeStyle = 'rgba(190,215,255,0.8)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + dx, y + h + 16, 6, 0, Math.PI * 2);
    ctx.fillStyle = scene.shell; ctx.fill();
  }
  ctx.save();
  ctx.font = '900 18px "Trebuchet MS", "Segoe UI", sans-serif';
  const tagW = ctx.measureText(scene.code).width + 34;
  ctx.translate(x + w - tagW / 2 - 18, 40);
  ctx.rotate(0.13);
  ctx.beginPath(); ctx.roundRect(-tagW / 2, -22, tagW, 44, 8);
  ctx.fillStyle = '#ffd23f'; ctx.fill();
  ctx.beginPath(); ctx.arc(-tagW / 2 + 15, 0, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#141033'; ctx.fill();
  ctx.fillStyle = '#141033';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(scene.code, 8, 1);
  ctx.restore();
}

export function paintPicture(ctx, scene, picture) {
  const grad = ctx.createRadialGradient(PANEL_W / 2, 230, 80, PANEL_W / 2, 260, 460);
  grad.addColorStop(0, '#16305f');
  grad.addColorStop(1, '#081228');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  ctx.strokeStyle = 'rgba(110,160,230,0.5)';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.roundRect(14, 14, PANEL_W - 28, PANEL_H - 28, 30); ctx.stroke();
  ctx.strokeStyle = 'rgba(110,160,230,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(30, 30, PANEL_W - 60, PANEL_H - 60, 24); ctx.stroke();
  for (const [bx, by] of [[34, 34], [PANEL_W - 34, 34], [34, PANEL_H - 34], [PANEL_W - 34, PANEL_H - 34]]) {
    ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#9fc2f2'; ctx.fill();
  }
  // Scanner tunnel dressing: warning light strips down both
  // sides, the emitter bar and its light curtain on top, a dim
  // airport sign behind the case, and belt reflection below.
  for (const sx of [38, PANEL_W - 38]) {
    for (let i = 0; i < 9; i++) {
      ctx.beginPath(); ctx.arc(sx, 78 + i * 46, 7, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? 'rgba(255,77,94,0.75)' : 'rgba(255,210,63,0.85)';
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12;
      ctx.fill(); ctx.shadowBlur = 0;
    }
  }
  ctx.fillStyle = 'rgba(140,200,255,0.35)';
  ctx.beginPath(); ctx.roundRect(120, 30, PANEL_W - 240, 14, 7); ctx.fill();
  const curtain = ctx.createLinearGradient(0, 44, 0, CASE.y + 60);
  curtain.addColorStop(0, 'rgba(120,220,255,0.20)');
  curtain.addColorStop(1, 'rgba(120,220,255,0)');
  ctx.fillStyle = curtain;
  for (let i = 0; i < 13; i++) {
    ctx.fillRect(132 + i * ((PANEL_W - 264) / 12), 44, 7, CASE.y + 16);
  }
  ctx.save();
  ctx.globalAlpha = 0.20;
  ctx.fillStyle = '#bfe0ff';
  ctx.font = '900 30px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('X-RAY 07 · SECURITY', PANEL_W / 2 - 30, 62);
  ctx.restore();
  const refl = ctx.createRadialGradient(PANEL_W / 2, CASE.y + CASE.h + 52, 30,
    PANEL_W / 2, CASE.y + CASE.h + 52, 300);
  refl.addColorStop(0, 'rgba(120,200,255,0.22)');
  refl.addColorStop(1, 'rgba(120,200,255,0)');
  ctx.fillStyle = refl;
  ctx.fillRect(24, CASE.y + CASE.h + 30, PANEL_W - 48, 48);
  ctx.fillStyle = '#0d1d3d';
  ctx.fillRect(24, CASE.y + CASE.h + 34, PANEL_W - 48, 34);
  ctx.strokeStyle = 'rgba(140,180,240,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(24, CASE.y + CASE.h + 34); ctx.lineTo(PANEL_W - 24, CASE.y + CASE.h + 34);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const rx = 52 + i * 46;
    const ry = CASE.y + CASE.h + 51;
    ctx.beginPath(); ctx.arc(rx, ry, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#12294f'; ctx.fill();
    ctx.strokeStyle = 'rgba(160,200,250,0.65)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(rx, ry, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#9fc2f2'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,210,63,0.5)'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(rx + 14, ry - 8); ctx.lineTo(rx + 22, ry); ctx.lineTo(rx + 14, ry + 8);
    ctx.stroke();
  }
  paintCase(ctx, scene);
  for (const item of picture.items) paintItem(ctx, item);
  paintSticker(ctx, scene, CASE.x + 4, CASE.y + 2);
  paintSticker(ctx, scene, CASE.x + 4, CASE.y + CASE.h - 2);
  ctx.fillStyle = 'rgba(160,205,255,0.055)';
  for (let y = 0; y < PANEL_H; y += 6) ctx.fillRect(0, y, PANEL_W, 2);
  const sweep = ctx.createLinearGradient(0, 0, PANEL_W, 0);
  sweep.addColorStop(0, 'rgba(120,220,255,0)');
  sweep.addColorStop(0.5, 'rgba(120,220,255,0.10)');
  sweep.addColorStop(1, 'rgba(120,220,255,0)');
  ctx.fillStyle = sweep;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
