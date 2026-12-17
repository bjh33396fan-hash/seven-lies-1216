// ROLE: the cliff picture itself — a dusk sky and grass lip with
// the dig camp on top, six wavy strata layers below (topsoil, red
// sandstone, ochre, limestone, shale, coal), one great beast's
// skeleton laid across the middle strata, and twenty-four
// specimens buried in the rock, cream bone and amber against warm
// earth. Both cliffs are painted by this one function, so they can
// only differ where the engine moved a fossil in the night.

import { MATERIALS } from './data.js';
import { CLIFF, makeRng, PANEL_H, PANEL_W } from './engine.js';

export const ITEM_KINDS = [
  'ammonite', 'trilobite', 'fish', 'fern', 'egg', 'skull', 'rib',
  'claw', 'tooth', 'shell', 'starfish', 'turtle', 'tusk', 'amber',
  'meteor', 'coin', 'pot', 'arrowhead', 'flute', 'spine', 'jaw',
  'horn', 'footprint', 'leaf', 'crab', 'coral', 'belemnite', 'dung',
  'phone', 'can', 'key', 'plasticdino', 'bottlecap', 'sunglasses',
];

const OUTLINE = '#3a2415';
const DETAIL = 'rgba(58,36,21,0.75)';

// Deterministic texture: seeded only by the dig, so yesterday's
// cliff and this morning's are pixel-identical rock.
function sceneSeed(scene) {
  let h = 7;
  for (const ch of scene.code + scene.name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

function layerPath(ctx, topY, bottomY, wave, phase) {
  ctx.beginPath();
  ctx.moveTo(0, bottomY);
  ctx.lineTo(0, topY + Math.sin(phase) * wave);
  for (let x = 0; x <= PANEL_W; x += 31) {
    ctx.lineTo(x, topY + Math.sin(phase + x / 97) * wave
      + Math.sin(phase * 2 + x / 41) * wave * 0.4);
  }
  ctx.lineTo(PANEL_W, bottomY);
  ctx.closePath();
}

function paintSky(ctx, scene, rng) {
  const grad = ctx.createLinearGradient(0, 0, 0, CLIFF.y + 26);
  grad.addColorStop(0, scene.sky[0]);
  grad.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, CLIFF.y + 26);
  // Nebula wash and early stars, a few with sparkle crosses.
  for (const [nx, ny, nr, nc] of [[150, 30, 130, 'rgba(120,90,200,0.20)'],
    [430, 18, 110, 'rgba(70,110,200,0.18)'], [300, 52, 90, 'rgba(240,140,90,0.14)']]) {
    const neb = ctx.createRadialGradient(nx, ny, 4, nx, ny, nr);
    neb.addColorStop(0, nc); neb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = neb;
    ctx.fillRect(nx - nr, ny - nr, nr * 2, nr * 2);
  }
  for (let i = 0; i < 70; i++) {
    const x = rng() * PANEL_W;
    const y = rng() * 74;
    const r = rng() * 1.6 + 0.5;
    ctx.fillStyle = `rgba(255,246,220,${0.45 + rng() * 0.55})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (r > 1.85) {
      ctx.strokeStyle = 'rgba(255,246,220,0.65)'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
      ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6);
      ctx.stroke();
    }
  }
  // Crescent moon: the fossils moved in the night, and the sky
  // says so before the hook line is read.
  // Hung low at the right edge, below the dig tag, so the tag
  // and stamp never slice the crescent in half.
  ctx.beginPath(); ctx.arc(PANEL_W - 64, 74, 36, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,233,168,0.16)'; ctx.fill();
  ctx.beginPath(); ctx.arc(PANEL_W - 64, 74, 24, 0, Math.PI * 2);
  ctx.fillStyle = '#ffeec2'; ctx.fill();
  ctx.beginPath(); ctx.arc(PANEL_W - 50, 65, 20, 0, Math.PI * 2);
  ctx.fillStyle = scene.sky[0]; ctx.fill();
  ctx.beginPath(); ctx.arc(PANEL_W - 72, 82, 3.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(210,180,120,0.7)'; ctx.fill();
  // Far ridge first, paler and higher: two silhouette layers put
  // real distance behind the camp instead of one flat horizon.
  ctx.fillStyle = 'rgba(122,84,110,0.5)';
  ctx.beginPath();
  ctx.moveTo(0, CLIFF.y + 4);
  ctx.lineTo(60, CLIFF.y - 44); ctx.lineTo(150, CLIFF.y - 30);
  ctx.lineTo(240, CLIFF.y - 52); ctx.lineTo(360, CLIFF.y - 34);
  ctx.lineTo(470, CLIFF.y - 48); ctx.lineTo(560, CLIFF.y - 32);
  ctx.lineTo(PANEL_W, CLIFF.y - 42); ctx.lineTo(PANEL_W, CLIFF.y + 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,220,180,0.35)';
  ctx.beginPath();
  ctx.moveTo(240, CLIFF.y - 52); ctx.lineTo(268, CLIFF.y - 40);
  ctx.lineTo(214, CLIFF.y - 40); ctx.closePath(); ctx.fill();
  // Distant mesas on the horizon.
  ctx.fillStyle = 'rgba(90,48,52,0.75)';
  ctx.beginPath();
  ctx.moveTo(0, CLIFF.y + 4); ctx.lineTo(70, CLIFF.y - 26);
  ctx.lineTo(210, CLIFF.y - 26); ctx.lineTo(268, CLIFF.y + 4);
  ctx.lineTo(430, CLIFF.y + 4); ctx.lineTo(486, CLIFF.y - 18);
  ctx.lineTo(PANEL_W, CLIFF.y - 18); ctx.lineTo(PANEL_W, CLIFF.y + 4);
  ctx.closePath(); ctx.fill();
}

function paintCamp(ctx, scene) {
  const gy = CLIFF.y + 6;
  // Tent, floodlight tripod and crates silhouetted on the grass lip.
  ctx.fillStyle = '#3a2742';
  ctx.beginPath();
  ctx.moveTo(38, gy); ctx.lineTo(92, gy - 52); ctx.lineTo(146, gy);
  ctx.closePath(); ctx.fill();
  // Lit left face, shaded right face, glowing door.
  ctx.fillStyle = 'rgba(255,190,120,0.20)';
  ctx.beginPath();
  ctx.moveTo(38, gy); ctx.lineTo(92, gy - 52); ctx.lineTo(92, gy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(10,6,16,0.35)';
  ctx.beginPath();
  ctx.moveTo(92, gy - 52); ctx.lineTo(146, gy); ctx.lineTo(92, gy);
  ctx.closePath(); ctx.fill();
  const door = ctx.createLinearGradient(0, gy - 34, 0, gy);
  door.addColorStop(0, '#ffe9a8'); door.addColorStop(1, scene.accent);
  ctx.fillStyle = door;
  ctx.beginPath();
  ctx.moveTo(80, gy); ctx.lineTo(92, gy - 34); ctx.lineTo(104, gy);
  ctx.closePath(); ctx.fill();
  // Guy ropes and pegs, a seam down the lit face, a warm pool of
  // door-light on the grass: the tent sits in the scene, not on it.
  ctx.strokeStyle = 'rgba(44,28,48,0.85)'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(52, gy - 26); ctx.lineTo(18, gy + 2);
  ctx.moveTo(132, gy - 26); ctx.lineTo(166, gy + 2);
  ctx.moveTo(92, gy - 52); ctx.lineTo(92, gy - 34);
  ctx.stroke();
  ctx.fillStyle = '#2c1c30';
  ctx.fillRect(14, gy - 3, 8, 6); ctx.fillRect(162, gy - 3, 8, 6);
  const pool = ctx.createRadialGradient(92, gy + 4, 2, 92, gy + 4, 58);
  pool.addColorStop(0, 'rgba(255,217,140,0.4)');
  pool.addColorStop(1, 'rgba(255,217,140,0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(92, gy + 5, 58, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1c30'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(520, gy); ctx.lineTo(538, gy - 44); ctx.lineTo(556, gy);
  ctx.moveTo(538, gy - 44); ctx.lineTo(538, gy - 8);
  ctx.stroke();
  const lampGlow = ctx.createRadialGradient(538, gy - 50, 2, 538, gy - 50, 46);
  lampGlow.addColorStop(0, 'rgba(255,233,168,0.75)');
  lampGlow.addColorStop(1, 'rgba(255,233,168,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(492, gy - 96, 92, 92);
  ctx.beginPath(); ctx.arc(538, gy - 50, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#fff3c8'; ctx.fill();
  ctx.strokeStyle = '#2c1c30'; ctx.lineWidth = 3; ctx.stroke();
  // Floodlight cone raking down the cliff face: the night watch
  // caught the disturbance, and the light pool reads at a glance.
  const cone = ctx.createLinearGradient(538, gy - 50, 470, gy + 190);
  cone.addColorStop(0, 'rgba(255,233,168,0.34)');
  cone.addColorStop(1, 'rgba(255,233,168,0.05)');
  ctx.beginPath();
  ctx.moveTo(538, gy - 50); ctx.lineTo(392, gy + 196); ctx.lineTo(596, gy + 196);
  ctx.closePath();
  ctx.fillStyle = cone; ctx.fill();
  ctx.beginPath(); ctx.ellipse(494, gy + 196, 102, 17, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,233,168,0.18)'; ctx.fill();
  // String lights from tent to flag to floodlight.
  ctx.strokeStyle = 'rgba(42,26,18,0.8)'; ctx.lineWidth = 2;
  for (const [x0, y0, x1, y1] of [[92, gy - 52, 300, gy - 58], [300, gy - 58, 538, gy - 50]]) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 26, x1, y1);
    ctx.stroke();
    for (let i = 1; i < 8; i++) {
      const t = i / 8;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 15 + 6;
      const halo = ctx.createRadialGradient(x, y, 1, x, y, 17);
      halo.addColorStop(0, i % 2 ? 'rgba(255,210,63,0.55)' : 'rgba(255,154,42,0.55)');
      halo.addColorStop(1, 'rgba(255,190,80,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? '#e3c078' : '#d99a5b'; ctx.fill();
      ctx.beginPath(); ctx.arc(x - 1.6, y - 1.6, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,252,235,0.95)'; ctx.fill();
    }
  }
  // Boot prints crossing the grass lip toward the cliff edge:
  // somebody was here in the night. Same on both cliffs.
  ctx.fillStyle = 'rgba(24,14,4,0.88)';
  for (let i = 0; i < 7; i++) {
    const x = 356 + i * 26;
    const y = gy + 9 + (i % 2) * 7;
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.5);
    ctx.beginPath(); ctx.ellipse(0, 0, 10, 5.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-9, 0, 4, 3.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Owl on the crates, witness to the whole thing. A pale rim
  // keeps the silhouette from melting into the dusk mesas.
  ctx.fillStyle = '#2c1c30';
  ctx.beginPath(); ctx.ellipse(185, gy - 38, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,233,168,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(174, gy - 50); ctx.lineTo(179, gy - 38); ctx.lineTo(169, gy - 38);
  ctx.moveTo(196, gy - 50); ctx.lineTo(191, gy - 38); ctx.lineTo(201, gy - 38);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath(); ctx.arc(180, gy - 40, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(190, gy - 40, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(168, gy - 20, 34, 20);
  ctx.fillRect(206, gy - 14, 26, 14);
  ctx.strokeStyle = 'rgba(255,210,150,0.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(168, gy - 20); ctx.lineTo(202, gy - 20);
  ctx.moveTo(206, gy - 14); ctx.lineTo(232, gy - 14);
  ctx.moveTo(168, gy - 10); ctx.lineTo(202, gy - 10);
  ctx.stroke();
  // Flag on a pole marking the dig.
  ctx.strokeStyle = '#2c1c30'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(300, gy); ctx.lineTo(300, gy - 58); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(300, gy - 58); ctx.lineTo(336, gy - 48); ctx.lineTo(300, gy - 38);
  ctx.closePath(); ctx.fillStyle = scene.accent; ctx.fill();
  // Excavation grid strings pegged across the cliff top, marker
  // pins where finds were logged, tools dropped in the grass and
  // a patch of freshly turned earth: a worked site, mid-dig.
  ctx.strokeStyle = 'rgba(255,246,220,0.4)'; ctx.lineWidth = 1.6;
  for (const gx of [150, 250, 350, 450]) {
    ctx.beginPath(); ctx.moveTo(gx, gy + 16); ctx.lineTo(gx - 8, gy + 118); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(120, gy + 62); ctx.lineTo(500, gy + 52); ctx.stroke();
  for (const [px, py] of [[196, gy + 44], [318, gy + 96], [428, gy + 38], [262, gy + 150]]) {
    ctx.strokeStyle = 'rgba(42,26,18,0.8)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - 17); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px, py - 17); ctx.lineTo(px + 15, py - 12); ctx.lineTo(px, py - 7);
    ctx.closePath();
    ctx.fillStyle = 'rgba(217,180,92,0.9)'; ctx.fill();
  }
  ctx.beginPath();
  ctx.ellipse(398, gy + 13, 52, 10, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(52,32,16,0.75)'; ctx.fill();
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.arc(362 + (i * 29) % 76, gy + 8 + (i * 13) % 10, 2.4 + (i % 3), 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? 'rgba(30,18,8,0.8)' : 'rgba(150,104,60,0.8)';
    ctx.fill();
  }
  // Pick, brush and bucket left where the digging stopped.
  ctx.strokeStyle = '#2c1c30'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(238, gy + 12); ctx.lineTo(272, gy - 8); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(258, gy - 16); ctx.quadraticCurveTo(276, gy - 14, 284, gy - 2);
  ctx.stroke();
  ctx.fillStyle = '#8a5a34';
  ctx.beginPath(); ctx.roundRect(452, gy - 4, 30, 10, 4); ctx.fill();
  ctx.fillStyle = '#c9a86a';
  for (let i = 0; i < 6; i++) ctx.fillRect(454 + i * 5, gy + 5, 3, 8);
  ctx.beginPath();
  ctx.moveTo(492, gy - 16); ctx.lineTo(520, gy - 16);
  ctx.lineTo(515, gy + 12); ctx.lineTo(497, gy + 12);
  ctx.closePath();
  ctx.fillStyle = '#5d6a72'; ctx.fill();
  ctx.strokeStyle = 'rgba(42,26,18,0.7)'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.arc(506, gy - 16, 14, Math.PI, Math.PI * 2); ctx.stroke();
}

function paintStrata(ctx, scene, rng) {
  const top = CLIFF.y;
  const layerH = (PANEL_H - top) / scene.strata.length;
  scene.strata.forEach((color, i) => {
    const y0 = top + i * layerH;
    layerPath(ctx, y0, PANEL_H, i === 0 ? 3 : 9, i * 1.7 + 0.6);
    // Each stratum lit from its top edge and darkening downward,
    // so the cliff face has depth instead of flat colour bands.
    const grad = ctx.createLinearGradient(0, y0, 0, y0 + layerH);
    grad.addColorStop(0, shade(color, 0.22));
    grad.addColorStop(0.45, color);
    grad.addColorStop(1, shade(color, -0.3));
    ctx.fillStyle = grad; ctx.fill();
    // Wavy boundary line between layers.
    ctx.beginPath();
    for (let x = 0; x <= PANEL_W; x += 31) {
      const y = y0 + Math.sin(i * 1.7 + 0.6 + x / 97) * (i === 0 ? 3 : 9)
        + Math.sin((i * 1.7 + 0.6) * 2 + x / 41) * (i === 0 ? 3 : 9) * 0.4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(58,36,21,0.35)'; ctx.lineWidth = 2.5; ctx.stroke();
    // Shadow the layer above casts onto this one, and a lit lip
    // along the boundary — the cliff reads as stacked rock.
    if (i > 0) {
      ctx.save(); ctx.translate(0, 7);
      ctx.beginPath();
      for (let x = 0; x <= PANEL_W; x += 31) {
        const y = y0 + Math.sin(i * 1.7 + 0.6 + x / 97) * 9
          + Math.sin((i * 1.7 + 0.6) * 2 + x / 41) * 3.6;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(42,22,10,0.28)'; ctx.lineWidth = 9; ctx.stroke();
      ctx.restore();
    }
  });
  // Grass lip along the top of the cliff.
  ctx.fillStyle = '#66713f';
  ctx.beginPath();
  ctx.moveTo(0, top + 12);
  for (let x = 0; x <= PANEL_W; x += 22) {
    ctx.lineTo(x + 8, top - 4 - rng() * 7);
    ctx.lineTo(x + 18, top + 10);
  }
  ctx.lineTo(PANEL_W, top + 14); ctx.lineTo(0, top + 14);
  ctx.closePath(); ctx.fill();
  // Sediment streaks inside every layer: long wavy bands of
  // lighter and darker rock so no stratum reads as a flat fill.
  for (let i = 0; i < 90; i++) {
    const y = top + 24 + rng() * (PANEL_H - top - 40);
    const x = rng() * PANEL_W * 0.7;
    const len = 60 + rng() * 190;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y + (rng() - 0.5) * 14, x + len, y + (rng() - 0.5) * 8);
    ctx.strokeStyle = rng() < 0.5 ? 'rgba(255,240,210,0.16)' : 'rgba(58,36,21,0.16)';
    ctx.lineWidth = 3 + rng() * 6; ctx.lineCap = 'round'; ctx.stroke();
  }
  // Rock texture: pebbles, shell flecks, cracks, roots near the top.
  for (let i = 0; i < 620; i++) {
    const x = rng() * PANEL_W;
    const y = top + 16 + rng() * (PANEL_H - top - 24);
    const r = 1.5 + rng() * 5;
    ctx.beginPath(); ctx.ellipse(x, y, r * 1.5, r, rng() * 3, 0, Math.PI * 2);
    ctx.fillStyle = rng() < 0.5 ? 'rgba(255,240,210,0.26)' : 'rgba(58,36,21,0.26)';
    ctx.fill();
  }
  // Painterly grain: thousands of seeded specks and short dry-
  // brush dabs so the rock face reads hand-painted, not vector-
  // filled. Seeded by the dig only, identical on both cliffs.
  for (let i = 0; i < 900; i++) {
    const x = rng() * PANEL_W;
    const y = top + 14 + rng() * (PANEL_H - top - 20);
    ctx.fillStyle = rng() < 0.5 ? 'rgba(255,244,218,0.20)' : 'rgba(46,26,12,0.20)';
    ctx.fillRect(x, y, 1.6 + rng() * 2.6, 1.4 + rng() * 2);
  }
  ctx.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    const x = rng() * PANEL_W;
    const y = top + 20 + rng() * (PANEL_H - top - 34);
    const len = 9 + rng() * 30;
    const tilt = (rng() - 0.5) * 7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y + tilt, x + len, y + tilt * 0.4);
    ctx.strokeStyle = rng() < 0.45 ? 'rgba(255,240,210,0.13)' : 'rgba(58,36,21,0.14)';
    ctx.lineWidth = 2.4 + rng() * 3.6;
    ctx.stroke();
  }
  // Shell flecks and bone chips scattered through the rock.
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 110; i++) {
    const x = rng() * PANEL_W;
    const y = top + 30 + rng() * (PANEL_H - top - 50);
    const r = 4 + rng() * 7;
    ctx.beginPath();
    ctx.arc(x, y, r, rng() * 3, rng() * 3 + 2.2);
    ctx.strokeStyle = rng() < 0.6 ? 'rgba(255,246,220,0.4)' : 'rgba(58,36,21,0.35)';
    ctx.stroke();
  }
  // Buried boulders at the cliff edges: midground masses the
  // specimens sit between, never over the grid.
  for (const [bx, by, br] of [[26, 250, 46], [PANEL_W - 20, 330, 54], [18, 430, 40], [PANEL_W - 30, 190, 38]]) {
    ctx.beginPath();
    ctx.ellipse(bx, by, br, br * 0.78, 0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(70,44,24,0.35)'; ctx.fill();
    ctx.beginPath();
    ctx.ellipse(bx - br * 0.2, by - br * 0.25, br * 0.62, br * 0.42, 0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,240,210,0.14)'; ctx.fill();
  }
  ctx.strokeStyle = 'rgba(58,36,21,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    let x = rng() * PANEL_W;
    let y = top + 30 + rng() * (PANEL_H - top - 90);
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) { x += (rng() - 0.5) * 34; y += 12 + rng() * 16; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(70,44,24,0.55)'; ctx.lineWidth = 2.5;
  for (let i = 0; i < 22; i++) {
    const x = rng() * PANEL_W;
    ctx.beginPath(); ctx.moveTo(x, top + 10);
    ctx.quadraticCurveTo(x + (rng() - 0.5) * 26, top + 34, x + (rng() - 0.5) * 44, top + 52 + rng() * 26);
    ctx.stroke();
  }
  // Depth ruler down the right edge: evidence the cliff is measured.
  // Dark-outlined labels so they read over pale and dark strata alike.
  ctx.font = '700 15px "Consolas", "Menlo", monospace';
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let d = 1; d <= 5; d++) {
    const y = top + d * ((PANEL_H - top) / 6);
    ctx.strokeStyle = 'rgba(255,246,220,0.75)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(PANEL_W - 32, y); ctx.lineTo(PANEL_W - 14, y); ctx.stroke();
    ctx.strokeStyle = 'rgba(42,26,18,0.85)'; ctx.lineWidth = 3.5;
    ctx.strokeText(`${d}m`, PANEL_W - 38, y);
    ctx.fillStyle = '#fff6dc';
    ctx.fillText(`${d}m`, PANEL_W - 38, y);
  }
}

// --- specimen silhouettes -------------------------------------------
// Each is drawn centred on (0,0) at radius r, solid-filled in its
// preservation colour with a thick dark outline and inner detail,
// readable at thumbnail size.

// Lighten (f>0) or darken (f<0) a #rrggbb colour for modelling.
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(f > 0 ? c + (255 - c) * f : c * (1 + f));
  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `rgb(${r},${g},${b})`;
}

// A modelled specimen part: radial-gradient fill lit from the
// top-left, a soft highlight and a warm shadow clipped inside
// the silhouette, then the dark outline on top. Flat sticker
// fill was the old look; this is the illustration pass.
function shape(ctx, fill, draw) {
  ctx.beginPath(); draw();
  const rgb = typeof fill === 'string' && fill.match(/^rgb\((\d+),(\d+),(\d+)\)$/);
  if (typeof fill === 'string' && (fill.startsWith('#') || rgb)) {
    const hex = rgb
      ? '#' + rgb.slice(1).map((v) => Number(v).toString(16).padStart(2, '0')).join('')
      : fill;
    const grad = ctx.createRadialGradient(-20, -26, 6, 0, 0, 88);
    grad.addColorStop(0, shade(hex, 0.3));
    grad.addColorStop(0.55, hex);
    grad.addColorStop(1, shade(hex, -0.24));
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = fill;
  }
  ctx.fill();
  ctx.save();
  ctx.beginPath(); draw(); ctx.clip();
  ctx.beginPath(); ctx.ellipse(-18, -26, 34, 20, -0.6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,252,240,0.28)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(16, 34, 44, 24, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(74,40,16,0.22)'; ctx.fill();
  // Mineral grain inside the silhouette: short strokes following
  // the light, so specimens look carved from rock, not printed.
  ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const gx = -34 + i * 11;
    ctx.beginPath();
    ctx.moveTo(gx, -30 + (i % 3) * 17);
    ctx.quadraticCurveTo(gx + 7, -6 + (i % 3) * 15, gx + 3, 26 - (i % 2) * 12);
    ctx.strokeStyle = i % 2 ? 'rgba(255,252,240,0.20)' : 'rgba(74,40,16,0.16)';
    ctx.lineWidth = 3.2;
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath(); draw();
  ctx.strokeStyle = 'rgba(58,36,21,0.68)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
  ctx.stroke();
}
// Melt a specimen colour toward its stratum: fossils take the
// tint of the rock that held them, so nothing sits on the cliff
// like a sticker — the eye finds shapes, not colour blocks.
function blend(hexA, hexB, t) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const mix = (shift) => Math.round(
    ((a >> shift) & 255) * (1 - t) + ((b >> shift) & 255) * t);
  return `rgb(${mix(16)},${mix(8)},${mix(0)})`;
}

function detail(ctx, draw, width = 3) {
  ctx.beginPath(); draw();
  ctx.strokeStyle = DETAIL; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.stroke();
}
function dot(ctx, x, y, r, fill = DETAIL) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}

const PAINTERS = {
  ammonite(ctx, r, fill) {
    shape(ctx, fill, () => ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2));
    // Chamber walls curving out from the spiral heart, ribbed rim.
    for (let i = 0; i < 11; i++) {
      const a = i / 11 * Math.PI * 2;
      detail(ctx, () => {
        ctx.moveTo(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2);
        ctx.quadraticCurveTo(Math.cos(a + 0.35) * r * 0.58, Math.sin(a + 0.35) * r * 0.58,
          Math.cos(a + 0.5) * r * 0.9, Math.sin(a + 0.5) * r * 0.9);
      }, 2.6);
    }
    for (const k of [0.68, 0.46, 0.26]) {
      detail(ctx, () => ctx.arc(0, 0, r * k, 0.4, Math.PI * 1.8), 2.6);
    }
    dot(ctx, 0, 0, r * 0.13, 'rgba(58,36,21,0.65)');
    dot(ctx, -r * 0.34, -r * 0.42, r * 0.09, 'rgba(255,252,240,0.8)');
  },
  trilobite(ctx, r, fill) {
    shape(ctx, fill, () => ctx.ellipse(0, 0, r * 0.66, r * 0.98, 0, 0, Math.PI * 2));
    // Raised central axis, head shield, dense segment grooves.
    shape(ctx, fill, () => ctx.ellipse(0, r * 0.08, r * 0.24, r * 0.86, 0, 0, Math.PI * 2));
    detail(ctx, () => {
      ctx.moveTo(-r * 0.58, -r * 0.52);
      ctx.quadraticCurveTo(0, -r * 0.34, r * 0.58, -r * 0.52);
    }, 3.4);
    for (let i = -2; i <= 4; i++) {
      detail(ctx, () => {
        ctx.moveTo(-r * 0.62, i * r * 0.2);
        ctx.quadraticCurveTo(0, i * r * 0.2 + r * 0.13, r * 0.62, i * r * 0.2);
      }, 2.6);
    }
    dot(ctx, -r * 0.3, -r * 0.7, r * 0.1, OUTLINE);
    dot(ctx, r * 0.3, -r * 0.7, r * 0.1, OUTLINE);
    dot(ctx, -r * 0.33, -r * 0.74, r * 0.035, '#fff6dc');
    dot(ctx, r * 0.27, -r * 0.74, r * 0.035, '#fff6dc');
  },
  fish(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 1.05, 0);
      ctx.quadraticCurveTo(-r * 0.2, -r * 0.72, r * 0.62, -r * 0.3);
      ctx.lineTo(r * 1.05, -r * 0.66); ctx.lineTo(r * 0.92, 0);
      ctx.lineTo(r * 1.05, r * 0.66); ctx.lineTo(r * 0.62, r * 0.3);
      ctx.quadraticCurveTo(-r * 0.2, r * 0.72, -r * 1.05, 0);
    });
    dot(ctx, -r * 0.66, -r * 0.12, r * 0.11);
    detail(ctx, () => { ctx.moveTo(-r * 0.38, -r * 0.42); ctx.quadraticCurveTo(-r * 0.2, 0, -r * 0.38, r * 0.42); });
    for (let i = 0; i < 3; i++) {
      detail(ctx, () => {
        ctx.moveTo(-r * 0.05 + i * r * 0.26, -r * 0.34);
        ctx.lineTo(r * 0.08 + i * r * 0.26, r * 0.34);
      });
    }
  },
  fern(ctx, r, fill) {
    detail(ctx, () => { ctx.moveTo(0, r); ctx.quadraticCurveTo(r * 0.14, 0, 0, -r); }, 5);
    for (let i = 0; i < 6; i++) {
      const y = r * 0.78 - i * r * 0.3;
      const len = r * (0.92 - i * 0.11);
      shape(ctx, fill, () => {
        ctx.moveTo(0, y); ctx.quadraticCurveTo(-len * 0.6, y - r * 0.2, -len, y - r * 0.42);
        ctx.quadraticCurveTo(-len * 0.45, y + r * 0.02, 0, y + r * 0.1);
      });
      shape(ctx, fill, () => {
        ctx.moveTo(0, y); ctx.quadraticCurveTo(len * 0.6, y - r * 0.2, len, y - r * 0.42);
        ctx.quadraticCurveTo(len * 0.45, y + r * 0.02, 0, y + r * 0.1);
      });
    }
  },
  egg(ctx, r, fill) {
    shape(ctx, fill, () => ctx.ellipse(0, 0, r * 0.72, r * 0.96, 0, 0, Math.PI * 2));
    // Branching hatch crack and mineral speckling.
    detail(ctx, () => {
      ctx.moveTo(-r * 0.68, -r * 0.18);
      ctx.lineTo(-r * 0.34, -r * 0.02); ctx.lineTo(-r * 0.05, -r * 0.24);
      ctx.lineTo(r * 0.28, -r * 0.04); ctx.lineTo(r * 0.68, -r * 0.2);
      ctx.moveTo(-r * 0.05, -r * 0.24); ctx.lineTo(r * 0.02, -r * 0.52);
      ctx.moveTo(r * 0.28, -r * 0.04); ctx.lineTo(r * 0.4, r * 0.22);
    }, 2.8);
    for (const [x, y, sr] of [[-0.3, 0.42, 0.1], [0.34, 0.58, 0.08], [-0.44, 0.1, 0.07],
      [0.16, 0.3, 0.06], [-0.12, 0.72, 0.07], [0.44, -0.44, 0.06]]) {
      dot(ctx, x * r, y * r, sr * r, 'rgba(120,78,40,0.45)');
    }
  },
  skull(ctx, r, fill) {
    // Cranium and jaw as one organic outline, cheek hollows,
    // a hairline crack, and a full row of teeth.
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.44, r * 0.82);
      ctx.lineTo(-r * 0.46, r * 0.34);
      ctx.quadraticCurveTo(-r * 0.86, r * 0.18, -r * 0.8, -r * 0.3);
      ctx.quadraticCurveTo(-r * 0.72, -r * 0.94, 0, -r * 0.94);
      ctx.quadraticCurveTo(r * 0.72, -r * 0.94, r * 0.8, -r * 0.3);
      ctx.quadraticCurveTo(r * 0.86, r * 0.18, r * 0.46, r * 0.34);
      ctx.lineTo(r * 0.44, r * 0.82);
      ctx.quadraticCurveTo(0, r * 0.94, -r * 0.44, r * 0.82);
      ctx.closePath();
    });
    dot(ctx, -r * 0.34, -r * 0.24, r * 0.21, OUTLINE);
    dot(ctx, r * 0.34, -r * 0.24, r * 0.21, OUTLINE);
    dot(ctx, -r * 0.4, -r * 0.32, r * 0.05, 'rgba(255,246,220,0.75)');
    dot(ctx, r * 0.28, -r * 0.32, r * 0.05, 'rgba(255,246,220,0.75)');
    shape(ctx, OUTLINE, () => {
      ctx.moveTo(0, -r * 0.02); ctx.lineTo(-r * 0.13, r * 0.24); ctx.lineTo(r * 0.13, r * 0.24);
      ctx.closePath();
    });
    detail(ctx, () => {
      ctx.moveTo(-r * 0.62, r * 0.12); ctx.quadraticCurveTo(-r * 0.44, r * 0.3, -r * 0.46, r * 0.46);
      ctx.moveTo(r * 0.62, r * 0.12); ctx.quadraticCurveTo(r * 0.44, r * 0.3, r * 0.46, r * 0.46);
      ctx.moveTo(r * 0.18, -r * 0.88); ctx.lineTo(r * 0.3, -r * 0.62); ctx.lineTo(r * 0.2, -r * 0.48);
    }, 2.6);
    detail(ctx, () => { ctx.moveTo(-r * 0.44, r * 0.42); ctx.lineTo(r * 0.44, r * 0.42); }, 2.6);
    for (let i = -2; i <= 2; i++) {
      detail(ctx, () => { ctx.moveTo(i * r * 0.18, r * 0.42); ctx.lineTo(i * r * 0.18, r * 0.8); }, 2.6);
    }
  },
  rib(ctx, r, fill) {
    for (let i = 0; i < 3; i++) {
      const x = -r * 0.55 + i * r * 0.55;
      shape(ctx, fill, () => {
        ctx.moveTo(x - r * 0.13, -r * 0.85);
        ctx.quadraticCurveTo(x + r * 0.42, 0, x - r * 0.13, r * 0.85);
        ctx.lineTo(x + r * 0.08, r * 0.85);
        ctx.quadraticCurveTo(x + r * 0.6, 0, x + r * 0.08, -r * 0.85);
        ctx.closePath();
      });
    }
  },
  claw(ctx, r, fill) {
    // Knuckle pad behind three curved talons with joint grooves.
    shape(ctx, fill, () => ctx.ellipse(0, -r * 0.72, r * 0.78, r * 0.3, 0, 0, Math.PI * 2));
    for (let i = -1; i <= 1; i++) {
      shape(ctx, fill, () => {
        ctx.moveTo(i * r * 0.52 - r * 0.2, -r * 0.7);
        ctx.quadraticCurveTo(i * r * 0.66, r * 0.2, i * r * 0.3, r * 0.95);
        ctx.quadraticCurveTo(i * r * 0.52 + r * 0.06, r * 0.1, i * r * 0.52 + r * 0.2, -r * 0.7);
        ctx.closePath();
      });
      detail(ctx, () => {
        ctx.moveTo(i * r * 0.52 - r * 0.14, -r * 0.28);
        ctx.quadraticCurveTo(i * r * 0.56, -r * 0.18, i * r * 0.52 + r * 0.16, -r * 0.3);
        ctx.moveTo(i * r * 0.52 - r * 0.06, r * 0.22);
        ctx.quadraticCurveTo(i * r * 0.56, r * 0.3, i * r * 0.52 + r * 0.12, r * 0.2);
      }, 2.6);
    }
  },
  tooth(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.52, -r * 0.85);
      ctx.quadraticCurveTo(r * 0.55, -r * 0.6, r * 0.34, r * 0.1);
      ctx.quadraticCurveTo(r * 0.16, r * 0.62, -r * 0.1, r * 0.98);
      ctx.quadraticCurveTo(-r * 0.3, r * 0.4, -r * 0.46, -r * 0.2);
      ctx.closePath();
    });
    detail(ctx, () => { ctx.moveTo(-r * 0.28, -r * 0.6); ctx.quadraticCurveTo(r * 0.05, 0, -r * 0.08, r * 0.66); });
  },
  shell(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(0, r * 0.88);
      ctx.quadraticCurveTo(-r * 1.05, r * 0.3, -r * 0.82, -r * 0.5);
      ctx.quadraticCurveTo(-r * 0.4, -r * 0.98, 0, -r * 0.98);
      ctx.quadraticCurveTo(r * 0.4, -r * 0.98, r * 0.82, -r * 0.5);
      ctx.quadraticCurveTo(r * 1.05, r * 0.3, 0, r * 0.88);
    });
    for (let i = -2; i <= 2; i++) {
      detail(ctx, () => {
        ctx.moveTo(0, r * 0.8);
        ctx.quadraticCurveTo(i * r * 0.34, 0, i * r * 0.4, -r * 0.78);
      });
    }
  },
  starfish(ctx, r, fill) {
    shape(ctx, fill, () => {
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5;
        const rad = i % 2 === 0 ? r : r * 0.46;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    });
    dot(ctx, 0, 0, r * 0.13);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
      dot(ctx, Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, r * 0.08);
    }
  },
  turtle(ctx, r, fill) {
    shape(ctx, fill, () => ctx.ellipse(-r * 0.12, 0, r * 0.82, r * 0.68, 0, 0, Math.PI * 2));
    shape(ctx, fill, () => ctx.arc(r * 0.88, -r * 0.1, r * 0.3, 0, Math.PI * 2));
    detail(ctx, () => ctx.ellipse(-r * 0.12, 0, r * 0.44, r * 0.36, 0, 0, Math.PI * 2));
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      detail(ctx, () => {
        ctx.moveTo(-r * 0.12 + Math.cos(a) * r * 0.44, Math.sin(a) * r * 0.36);
        ctx.lineTo(-r * 0.12 + Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.66);
      });
    }
    dot(ctx, r * 0.96, -r * 0.18, r * 0.07, OUTLINE);
  },
  tusk(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.95, r * 0.72);
      ctx.quadraticCurveTo(-r * 0.7, -r * 0.72, r * 0.95, -r * 0.82);
      ctx.quadraticCurveTo(-r * 0.28, -r * 0.28, -r * 0.52, r * 0.88);
      ctx.closePath();
    });
    for (let i = 0; i < 4; i++) {
      const t = i / 4;
      detail(ctx, () => {
        ctx.moveTo(-r * 0.8 + t * r * 1.35, r * 0.55 - t * r * 1.05);
        ctx.lineTo(-r * 0.52 + t * r * 1.35, r * 0.72 - t * r * 1.05);
      });
    }
  },
  amber(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.7, -r * 0.55); ctx.lineTo(r * 0.25, -r * 0.92);
      ctx.lineTo(r * 0.88, -r * 0.3); ctx.lineTo(r * 0.62, r * 0.68);
      ctx.lineTo(-r * 0.3, r * 0.92); ctx.lineTo(-r * 0.92, r * 0.25);
      ctx.closePath();
    });
    // The trapped insect: body, wings, legs.
    dot(ctx, 0, 0, r * 0.2, OUTLINE);
    detail(ctx, () => {
      ctx.moveTo(-r * 0.14, -r * 0.1); ctx.quadraticCurveTo(-r * 0.55, -r * 0.5, -r * 0.62, -r * 0.14);
      ctx.moveTo(r * 0.14, -r * 0.1); ctx.quadraticCurveTo(r * 0.55, -r * 0.5, r * 0.62, -r * 0.14);
    });
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        detail(ctx, () => {
          ctx.moveTo(s * r * 0.16, -r * 0.05 + i * r * 0.14);
          ctx.lineTo(s * r * 0.48, r * 0.08 + i * r * 0.16);
        }, 2.5);
      }
    }
  },
  meteor(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.62, -r * 0.78); ctx.lineTo(r * 0.4, -r * 0.95);
      ctx.lineTo(r * 0.95, -r * 0.25); ctx.lineTo(r * 0.7, r * 0.72);
      ctx.lineTo(-r * 0.2, r * 0.95); ctx.lineTo(-r * 0.95, r * 0.4);
      ctx.closePath();
    });
    for (const [x, y, cr] of [[-0.35, -0.3, 0.24], [0.38, 0.05, 0.3], [-0.1, 0.5, 0.18]]) {
      detail(ctx, () => ctx.arc(x * r, y * r, cr * r, 0, Math.PI * 2));
      dot(ctx, x * r, y * r, cr * r * 0.4, 'rgba(58,36,21,0.45)');
    }
  },
  coin(ctx, r, fill) {
    shape(ctx, fill, () => ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2));
    detail(ctx, () => ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2));
    ctx.font = `900 ${Math.round(r * 0.95)}px Georgia, serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = DETAIL;
    ctx.fillText('S', 0, r * 0.04);
  },
  pot(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.42, -r * 0.92); ctx.lineTo(r * 0.42, -r * 0.92);
      ctx.lineTo(r * 0.5, -r * 0.62);
      ctx.quadraticCurveTo(r * 0.95, -r * 0.1, r * 0.78, r * 0.55);
      ctx.quadraticCurveTo(r * 0.55, r * 0.95, 0, r * 0.95);
      ctx.quadraticCurveTo(-r * 0.55, r * 0.95, -r * 0.78, r * 0.55);
      ctx.quadraticCurveTo(-r * 0.95, -r * 0.1, -r * 0.5, -r * 0.62);
      ctx.closePath();
    });
    detail(ctx, () => {
      ctx.moveTo(-r * 0.78, r * 0.05);
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(-r * 0.78 + (i + 0.5) * r * 0.31, -r * 0.18);
        ctx.lineTo(-r * 0.78 + (i + 1) * r * 0.31, r * 0.05);
      }
    });
    detail(ctx, () => { ctx.moveTo(-r * 0.66, r * 0.42); ctx.quadraticCurveTo(0, r * 0.58, r * 0.66, r * 0.42); });
  },
  arrowhead(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(0, -r * 1.02);
      ctx.quadraticCurveTo(r * 0.62, -r * 0.1, r * 0.78, r * 0.72);
      ctx.lineTo(r * 0.3, r * 0.5); ctx.lineTo(r * 0.22, r * 0.98);
      ctx.lineTo(-r * 0.22, r * 0.98); ctx.lineTo(-r * 0.3, r * 0.5);
      ctx.lineTo(-r * 0.78, r * 0.72);
      ctx.quadraticCurveTo(-r * 0.62, -r * 0.1, 0, -r * 1.02);
    });
    detail(ctx, () => { ctx.moveTo(0, -r * 0.8); ctx.lineTo(0, r * 0.7); });
    for (let i = 0; i < 3; i++) {
      detail(ctx, () => {
        ctx.moveTo(0, -r * 0.4 + i * r * 0.36);
        ctx.lineTo(r * 0.36, -r * 0.18 + i * r * 0.36);
        ctx.moveTo(0, -r * 0.4 + i * r * 0.36);
        ctx.lineTo(-r * 0.36, -r * 0.18 + i * r * 0.36);
      });
    }
  },
  flute(ctx, r, fill) {
    ctx.save(); ctx.rotate(-0.5);
    shape(ctx, fill, () => ctx.roundRect(-r * 1.02, -r * 0.24, r * 2.04, r * 0.48, r * 0.24));
    for (let i = 0; i < 5; i++) dot(ctx, -r * 0.55 + i * r * 0.3, 0, r * 0.1, OUTLINE);
    ctx.restore();
  },
};

Object.assign(PAINTERS, {
  spine(ctx, r, fill) {
    for (let i = 0; i < 4; i++) {
      const x = -r * 0.72 + i * r * 0.48;
      shape(ctx, fill, () => ctx.roundRect(x - r * 0.19, -r * 0.42, r * 0.38, r * 0.84, r * 0.14));
      detail(ctx, () => { ctx.moveTo(x, -r * 0.42); ctx.lineTo(x, -r * 0.82); }, 5);
      dot(ctx, x, 0, r * 0.1);
    }
  },
  jaw(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.95, -r * 0.55);
      ctx.quadraticCurveTo(0, r * 0.95, r * 0.95, -r * 0.55);
      ctx.lineTo(r * 0.68, -r * 0.62);
      ctx.quadraticCurveTo(0, r * 0.45, -r * 0.68, -r * 0.62);
      ctx.closePath();
    });
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.18 + i * 0.128);
      const x = Math.cos(a) * -r * 0.8;
      const y = -Math.sin(a) * r * 0.55 + r * 0.62;
      shape(ctx, fill, () => {
        ctx.moveTo(x - r * 0.09, y); ctx.lineTo(x, y - r * 0.34); ctx.lineTo(x + r * 0.09, y);
        ctx.closePath();
      });
    }
  },
  horn(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.42, r * 0.9);
      ctx.quadraticCurveTo(-r * 0.5, -r * 0.3, r * 0.55, -r * 0.98);
      ctx.quadraticCurveTo(r * 0.05, -r * 0.05, r * 0.42, r * 0.9);
      ctx.closePath();
    });
    for (let i = 0; i < 4; i++) {
      const t = i / 4;
      detail(ctx, () => {
        ctx.moveTo(-r * 0.42 + t * r * 0.55, r * 0.55 - t * r * 1.05);
        ctx.quadraticCurveTo(t * r * 0.5, r * 0.42 - t * r * 1.05,
          r * 0.34 - t * r * 0.1, r * 0.55 - t * r * 1.05);
      });
    }
  },
  footprint(ctx, r, fill) {
    shape(ctx, fill, () => ctx.ellipse(0, r * 0.34, r * 0.52, r * 0.62, 0, 0, Math.PI * 2));
    for (const [x, y, tr] of [[-0.58, -0.52, 0.3], [0, -0.72, 0.34], [0.58, -0.52, 0.3]]) {
      shape(ctx, fill, () => ctx.ellipse(x * r, y * r, tr * r * 0.72, tr * r, x * 0.5, 0, Math.PI * 2));
    }
    detail(ctx, () => ctx.ellipse(0, r * 0.34, r * 0.3, r * 0.4, 0, 0, Math.PI * 2));
  },
  leaf(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(0, -r * 1.02);
      ctx.quadraticCurveTo(r * 0.92, -r * 0.3, r * 0.55, r * 0.55);
      ctx.quadraticCurveTo(r * 0.3, r * 0.95, 0, r * 0.98);
      ctx.quadraticCurveTo(-r * 0.3, r * 0.95, -r * 0.55, r * 0.55);
      ctx.quadraticCurveTo(-r * 0.92, -r * 0.3, 0, -r * 1.02);
    });
    detail(ctx, () => { ctx.moveTo(0, -r * 0.9); ctx.lineTo(0, r * 0.9); }, 4);
    for (let i = 0; i < 4; i++) {
      const y = -r * 0.55 + i * r * 0.36;
      detail(ctx, () => {
        ctx.moveTo(0, y); ctx.lineTo(r * 0.42, y - r * 0.2);
        ctx.moveTo(0, y); ctx.lineTo(-r * 0.42, y - r * 0.2);
      });
    }
  },
  crab(ctx, r, fill) {
    shape(ctx, fill, () => ctx.ellipse(0, r * 0.12, r * 0.68, r * 0.5, 0, 0, Math.PI * 2));
    for (const s of [-1, 1]) {
      shape(ctx, fill, () => ctx.arc(s * r * 0.82, -r * 0.52, r * 0.34, 0, Math.PI * 2));
      detail(ctx, () => {
        ctx.moveTo(s * r * 0.82, -r * 0.52);
        ctx.lineTo(s * r * 1.08, -r * 0.82);
      }, 4);
      for (let i = 0; i < 3; i++) {
        detail(ctx, () => {
          ctx.moveTo(s * r * 0.6, r * 0.3 + i * r * 0.18);
          ctx.quadraticCurveTo(s * r * 1.0, r * 0.42 + i * r * 0.2, s * r * 1.05, r * 0.78 + i * r * 0.12);
        }, 5);
      }
    }
    dot(ctx, -r * 0.24, -r * 0.3, r * 0.1, OUTLINE);
    dot(ctx, r * 0.24, -r * 0.3, r * 0.1, OUTLINE);
  },
  coral(ctx, r, fill) {
    const branch = (x, y, len, angle, w) => {
      if (len < r * 0.22 || w < 2) return;
      const x2 = x + Math.cos(angle) * len;
      const y2 = y + Math.sin(angle) * len;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2);
      ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(58,36,21,0.35)'; ctx.lineWidth = Math.max(1.5, w * 0.3); ctx.stroke();
      branch(x2, y2, len * 0.72, angle - 0.55, w * 0.72);
      branch(x2, y2, len * 0.72, angle + 0.5, w * 0.72);
    };
    branch(0, r * 0.95, r * 0.85, -Math.PI / 2, r * 0.3);
    shape(ctx, fill, () => ctx.ellipse(0, r * 0.92, r * 0.55, r * 0.18, 0, 0, Math.PI * 2));
  },
  belemnite(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(0, -r * 1.05);
      ctx.quadraticCurveTo(r * 0.34, -r * 0.2, r * 0.3, r * 0.75);
      ctx.lineTo(-r * 0.3, r * 0.75);
      ctx.quadraticCurveTo(-r * 0.34, -r * 0.2, 0, -r * 1.05);
    });
    for (let i = 0; i < 4; i++) {
      detail(ctx, () => {
        ctx.moveTo(-r * 0.26, -r * 0.35 + i * r * 0.32);
        ctx.quadraticCurveTo(0, -r * 0.22 + i * r * 0.32, r * 0.26, -r * 0.35 + i * r * 0.32);
      });
    }
  },
  dung(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.85, r * 0.8);
      ctx.quadraticCurveTo(-r * 0.9, r * 0.25, -r * 0.45, r * 0.22);
      ctx.quadraticCurveTo(-r * 0.5, -r * 0.3, -r * 0.12, -r * 0.34);
      ctx.quadraticCurveTo(-r * 0.05, -r * 0.85, r * 0.3, -r * 0.8);
      ctx.quadraticCurveTo(r * 0.62, -r * 0.4, r * 0.55, r * 0.05);
      ctx.quadraticCurveTo(r * 0.92, r * 0.3, r * 0.85, r * 0.8);
      ctx.closePath();
    });
    detail(ctx, () => { ctx.moveTo(-r * 0.45, r * 0.24); ctx.quadraticCurveTo(0, r * 0.42, r * 0.55, r * 0.08); });
    dot(ctx, -r * 0.2, r * 0.55, r * 0.09, 'rgba(58,36,21,0.5)');
    dot(ctx, r * 0.34, r * 0.6, r * 0.08, 'rgba(58,36,21,0.5)');
  },
  // --- modern junk, planted overnight ---
  phone(ctx, r, fill) {
    shape(ctx, fill, () => ctx.roundRect(-r * 0.48, -r * 0.92, r * 0.96, r * 1.84, r * 0.18));
    shape(ctx, '#93a8a0', () => ctx.roundRect(-r * 0.36, -r * 0.68, r * 0.72, r * 1.2, r * 0.08));
    dot(ctx, 0, r * 0.72, r * 0.1, OUTLINE);
  },
  can(ctx, r, fill) {
    shape(ctx, fill, () => ctx.roundRect(-r * 0.52, -r * 0.88, r * 1.04, r * 1.76, r * 0.14));
    detail(ctx, () => ctx.ellipse(0, -r * 0.82, r * 0.4, r * 0.13, 0, 0, Math.PI * 2));
    shape(ctx, '#e3d3b4', () => ctx.rect(-r * 0.52, -r * 0.25, r * 1.04, r * 0.62));
    ctx.font = `900 ${Math.round(r * 0.52)}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#9c4a3c';
    ctx.fillText('FIZ', 0, r * 0.07);
  },
  key(ctx, r, fill) {
    shape(ctx, fill, () => ctx.arc(-r * 0.52, -r * 0.42, r * 0.42, 0, Math.PI * 2));
    dot(ctx, -r * 0.52, -r * 0.42, r * 0.18, OUTLINE);
    detail(ctx, () => { ctx.moveTo(-r * 0.24, -r * 0.16); ctx.lineTo(r * 0.82, r * 0.78); }, r * 0.3);
    detail(ctx, () => {
      ctx.moveTo(r * 0.45, r * 0.45); ctx.lineTo(r * 0.78, r * 0.22);
      ctx.moveTo(r * 0.72, r * 0.7); ctx.lineTo(r * 1.0, r * 0.44);
    }, r * 0.24);
  },
  plasticdino(ctx, r, fill) {
    shape(ctx, fill, () => {
      ctx.moveTo(-r * 0.95, r * 0.55);
      ctx.quadraticCurveTo(-r * 0.55, -r * 0.15, -r * 0.1, -r * 0.2);
      ctx.quadraticCurveTo(r * 0.05, -r * 0.85, r * 0.5, -r * 0.88);
      ctx.lineTo(r * 0.92, -r * 0.62); ctx.lineTo(r * 0.55, -r * 0.38);
      ctx.quadraticCurveTo(r * 0.72, r * 0.25, r * 0.5, r * 0.6);
      ctx.lineTo(r * 0.34, r * 0.6); ctx.lineTo(r * 0.3, r * 0.95);
      ctx.lineTo(r * 0.02, r * 0.95); ctx.lineTo(-r * 0.05, r * 0.62);
      ctx.lineTo(-r * 0.42, r * 0.62); ctx.lineTo(-r * 0.48, r * 0.95);
      ctx.lineTo(-r * 0.76, r * 0.95); ctx.lineTo(-r * 0.72, r * 0.5);
      ctx.closePath();
    });
    dot(ctx, r * 0.55, -r * 0.66, r * 0.09, OUTLINE);
    for (let i = 0; i < 3; i++) {
      shape(ctx, '#c2a15c', () => {
        const x = -r * 0.45 + i * r * 0.34;
        ctx.moveTo(x, -r * 0.28 - i * r * 0.1);
        ctx.lineTo(x + r * 0.16, -r * 0.62 - i * r * 0.1);
        ctx.lineTo(x + r * 0.32, -r * 0.3 - i * r * 0.1);
        ctx.closePath();
      });
    }
  },
  bottlecap(ctx, r, fill) {
    shape(ctx, fill, () => {
      for (let i = 0; i < 24; i++) {
        const a = i / 24 * Math.PI * 2;
        const rad = i % 2 === 0 ? r * 0.95 : r * 0.84;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    });
    shape(ctx, '#e3d3b4', () => ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2));
    ctx.font = `900 ${Math.round(r * 0.8)}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#9c4a3c';
    ctx.fillText('!', 0, r * 0.03);
  },
  sunglasses(ctx, r, fill) {
    for (const s of [-1, 1]) {
      shape(ctx, fill, () => ctx.roundRect(s * r * 0.52 - r * 0.46, -r * 0.34, r * 0.92, r * 0.72, r * 0.3));
      detail(ctx, () => {
        ctx.moveTo(s * r * 0.52 - r * 0.3, r * 0.2);
        ctx.lineTo(s * r * 0.52 + r * 0.08, -r * 0.22);
      }, 5);
    }
    detail(ctx, () => { ctx.moveTo(-r * 0.14, -r * 0.22); ctx.quadraticCurveTo(0, -r * 0.42, r * 0.14, -r * 0.22); }, 6);
  },
});

function paintItem(ctx, item, scene) {
  const rock = scene.strata[item.layer ?? 2];
  ctx.save();
  ctx.translate(item.x, item.y);
  if (item.gone) {
    // Dug out in the night: only a shallow imprint remains, a
    // darker hollow with a crumbled rim where the fossil lay.
    ctx.rotate(item.tilt || 0);
    ctx.beginPath();
    ctx.ellipse(0, 0, item.r * 0.92, item.r * 0.78, 0, 0, Math.PI * 2);
    ctx.fillStyle = blend(rock, '#2e1c0e', 0.42);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-item.r * 0.1, -item.r * 0.12, item.r * 0.66, item.r * 0.52, 0, 0, Math.PI * 2);
    ctx.fillStyle = blend(rock, '#241608', 0.5);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, item.r * 0.62, item.r * 0.95, item.r * 0.3, 0, 0, Math.PI);
    ctx.strokeStyle = 'rgba(255,240,210,0.35)';
    ctx.lineWidth = 3; ctx.stroke();
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * item.r * 0.95, Math.sin(a) * item.r * 0.8,
        2 + (i % 3) * 1.6, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? 'rgba(58,36,21,0.5)' : 'rgba(255,240,210,0.35)';
      ctx.fill();
    }
    ctx.restore();
    return;
  }
  // Tilted with its layer's dip, coloured by its rock: the
  // specimen emerges from the stratum instead of sitting on it.
  ctx.rotate(item.tilt || 0);
  if (item.flip) ctx.scale(-1, 1);
  ctx.beginPath();
  ctx.ellipse(3, item.r * 0.84, item.r * 0.88, item.r * 0.24, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(46,26,12,0.34)';
  ctx.fill();
  ctx.shadowColor = 'rgba(40,20,8,0.35)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 3;
  const painter = PAINTERS[item.kind] || PAINTERS.egg;
  const base = MATERIALS[item.material] || MATERIALS.bone;
  painter(ctx, item.r, blend(base, rock, item.tone ?? 0.3));
  ctx.shadowBlur = 0;
  // Half-buried: the layer still covers the specimen's foot, a
  // wavy rock lip with speckles drawn over its lower edge.
  const bury = item.bury ?? 0.2;
  const lipY = item.r * (1 - bury * 1.5);
  ctx.beginPath();
  ctx.moveTo(-item.r * 1.15, item.r * 1.2);
  ctx.lineTo(-item.r * 1.15, lipY + item.r * 0.12);
  for (let x = -1.15; x <= 1.15; x += 0.23) {
    ctx.lineTo(x * item.r, lipY + Math.sin(x * 5.1 + item.x) * item.r * 0.07);
  }
  ctx.lineTo(item.r * 1.15, item.r * 1.2);
  ctx.closePath();
  ctx.fillStyle = blend(rock, '#3a2415', 0.12);
  ctx.globalAlpha = 0.92;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  for (let x = -1.15; x <= 1.15; x += 0.23) {
    const y = lipY + Math.sin(x * 5.1 + item.x) * item.r * 0.07;
    if (x === -1.15) ctx.moveTo(x * item.r, y); else ctx.lineTo(x * item.r, y);
  }
  ctx.strokeStyle = 'rgba(255,240,210,0.4)';
  ctx.lineWidth = 2.4; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const sx = ((i * 37 + item.x) % 100) / 100 * item.r * 2 - item.r;
    const sy = lipY + ((i * 53) % 40) / 100 * item.r;
    ctx.beginPath(); ctx.arc(sx, sy, 1.4 + (i % 3), 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? 'rgba(58,36,21,0.45)' : 'rgba(255,240,210,0.4)';
    ctx.fill();
  }
  // Planted modern junk wears the cliff: a dusting of earth, soil
  // speckles and a half-buried mound at its foot, so it sits in
  // the strata instead of shouting over them.
  if (['phone', 'can', 'key', 'plasticdino', 'bottlecap', 'sunglasses'].includes(item.kind)) {
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.ellipse(0, item.r * 0.66, item.r * 1.05, item.r * 0.44, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(110,70,38,0.72)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-item.r * 0.2, item.r * 0.52, item.r * 0.66, item.r * 0.26, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(146,98,56,0.62)';
    ctx.fill();
    for (let i = 0; i < 40; i++) {
      const a = (i * 137.5) % 360 * Math.PI / 180;
      const d = item.r * (0.25 + ((i * 53) % 70) / 100);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * d, Math.sin(a) * d * 0.9, 1.6 + (i % 4), 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? 'rgba(96,60,32,0.5)' : 'rgba(196,150,96,0.45)';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(0, 0, item.r * 1.02, item.r * 1.02, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(128,86,46,0.3)';
    ctx.fill();
  }
  ctx.restore();
}

// The hero of every cliff: one great beast laid down in the rock,
// spine arcing across the middle strata, rib cage hanging below
// it, skull at one end and the tail tapering to the other. It is
// painted under the specimens at half strength, melted into the
// strata, so it reads as the dig's prize without hiding a single
// clickable fossil. Identical on both cliffs — the beast did not
// move in the night; only seven small things did.
function paintSkeleton(ctx, scene) {
  const dir = sceneSeed(scene) % 2 === 0 ? 1 : -1;
  const cx = PANEL_W / 2;
  const baseY = CLIFF.y + 196;
  const spineY = (t) => baseY - Math.sin(t * Math.PI) * 46 + Math.sin(t * 9) * 4;
  const spineX = (t) => cx + dir * (t - 0.5) * 404;
  ctx.save();
  ctx.globalAlpha = 0.58;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const boneGrad = ctx.createLinearGradient(0, baseY - 90, 0, baseY + 150);
  boneGrad.addColorStop(0, 'rgba(250,238,208,0.95)');
  boneGrad.addColorStop(0.55, 'rgba(238,214,168,0.85)');
  boneGrad.addColorStop(1, 'rgba(196,158,104,0.75)');
  // Rib cage first, behind the spine: curved ribs sweeping down
  // and back, longest over the belly, short at neck and hip.
  for (let i = 0; i < 9; i++) {
    const t = 0.24 + i * 0.062;
    const x = spineX(t);
    const y = spineY(t);
    const len = 74 + Math.sin((i / 8) * Math.PI) * 58;
    for (const splay of [0, 1]) {
      ctx.beginPath();
      ctx.moveTo(x, y + 6);
      ctx.quadraticCurveTo(
        x - dir * (26 + splay * 16), y + len * 0.55,
        x - dir * (8 + splay * 22), y + len);
      ctx.strokeStyle = 'rgba(58,36,21,0.55)';
      ctx.lineWidth = 16 - splay * 3;
      ctx.stroke();
      ctx.strokeStyle = boneGrad;
      ctx.lineWidth = 11 - splay * 3;
      ctx.stroke();
    }
  }
  // Legs: femur, shin and a three-toed foot, front and hind.
  for (const t of [0.3, 0.68]) {
    const x = spineX(t);
    const y = spineY(t) + 66;
    ctx.strokeStyle = 'rgba(58,36,21,0.4)';
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - dir * 16, y + 62);
    ctx.lineTo(x + dir * 8, y + 116);
    ctx.stroke();
    ctx.strokeStyle = boneGrad;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - dir * 16, y + 62);
    ctx.lineTo(x + dir * 8, y + 116);
    ctx.stroke();
    for (const toe of [-1, 0, 1]) {
      ctx.beginPath();
      ctx.moveTo(x + dir * 8, y + 116);
      ctx.lineTo(x + dir * (26 + Math.abs(toe) * 4), y + 128 + toe * 7);
      ctx.lineWidth = 7;
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x - dir * 16, y + 62, 11, 0, Math.PI * 2);
    ctx.fillStyle = boneGrad; ctx.fill();
  }
  // Spine: a chain of vertebrae, fat over the shoulders, tapering
  // through the tail, each with a neural spine spike on top.
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const x = spineX(t);
    const y = spineY(t);
    const r = 7 + Math.sin(Math.min(t * 1.25, 1) * Math.PI * 0.72) * 13
      - Math.max(0, t - 0.72) * 26;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.6);
    ctx.lineTo(x - dir * 5, y - r - 17);
    ctx.strokeStyle = boneGrad;
    ctx.lineWidth = Math.max(3, r * 0.42);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.82, r, dir * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = boneGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(58,36,21,0.45)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x - r * 0.26, y - r * 0.34, r * 0.34, r * 0.22, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,252,240,0.55)';
    ctx.fill();
  }
  // Skull at the head end: long snout, brow ridge, eye socket,
  // a grin of teeth, jaw slung below.
  const hx = spineX(0.02);
  const hy = spineY(0.02) + 12;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(dir * 0.82, 0.82);
  ctx.beginPath();
  ctx.moveTo(38, -34);
  ctx.quadraticCurveTo(-6, -52, -52, -34);
  ctx.quadraticCurveTo(-104, -16, -112, 2);
  ctx.quadraticCurveTo(-104, 16, -64, 18);
  ctx.lineTo(26, 14);
  ctx.quadraticCurveTo(48, -6, 38, -34);
  ctx.closePath();
  ctx.fillStyle = boneGrad; ctx.fill();
  ctx.strokeStyle = 'rgba(58,36,21,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(-16, -20, 13, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(58,36,21,0.85)'; ctx.fill();
  ctx.beginPath(); ctx.arc(-78, -12, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-108, 20);
  ctx.quadraticCurveTo(-40, 44, 30, 26);
  ctx.quadraticCurveTo(38, 40, 18, 46);
  ctx.quadraticCurveTo(-48, 58, -100, 34);
  ctx.closePath();
  ctx.fillStyle = boneGrad; ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(58,36,21,0.65)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const tx = -96 + i * 17;
    ctx.beginPath();
    ctx.moveTo(tx, 17); ctx.lineTo(tx + 4, 31); ctx.lineTo(tx + 9, 17);
    ctx.stroke();
  }
  ctx.restore();
  // Shoulder blade and hip plate where the legs meet the spine.
  for (const t of [0.27, 0.7]) {
    ctx.beginPath();
    ctx.ellipse(spineX(t), spineY(t) + 34, 30, 44, dir * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(238,214,168,0.5)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(58,36,21,0.35)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  ctx.restore();
}

// Foreground silhouettes framing the cliff foot: dark rocks and
// grass tufts in the corners, in front of the rock face but clear
// of every specimen and of the evidence strip.
function paintForeground(ctx, rng) {
  // Kept low and translucent so the corner rocks frame the cliff
  // foot without swallowing the bottom-right specimens.
  ctx.fillStyle = 'rgba(36,20,7,0.76)';
  for (const [x, y, rx, ry] of [
    [PANEL_W - 4, PANEL_H + 14, 74, 34], [PANEL_W - 72, PANEL_H + 18, 46, 24],
    [-14, PANEL_H + 16, 54, 26],
  ]) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, Math.PI, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(29,43,18,0.88)'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const side = i % 2 === 0;
    const x = side ? PANEL_W - rng() * 120 : rng() * 60;
    const h = 22 + rng() * 34;
    ctx.beginPath();
    ctx.moveTo(x, PANEL_H);
    ctx.quadraticCurveTo(x + (rng() - 0.5) * 18, PANEL_H - h * 0.6,
      x + (rng() - 0.5) * 30, PANEL_H - h);
    ctx.stroke();
  }
}

// Paint one cliff: dusk sky, dig camp, strata, then the specimens.
// The dig tag hangs top-right like a site label.
export function paintPicture(ctx, scene, picture) {
  const rng = makeRng(sceneSeed(scene));
  paintSky(ctx, scene, rng);
  paintStrata(ctx, scene, rng);
  paintSkeleton(ctx, scene);
  paintCamp(ctx, scene);
  for (const item of picture.items) paintItem(ctx, item, scene);
  paintForeground(ctx, rng);
  // Vignette: corners fall into dusk, the cliff centre stays lit.
  const vig = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42,
    PANEL_W / 2, PANEL_H / 2, PANEL_W * 0.72);
  vig.addColorStop(0, 'rgba(30,16,8,0)');
  vig.addColorStop(1, 'rgba(30,16,8,0.30)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // Site tag.
  ctx.save();
  ctx.translate(PANEL_W - 118, 34);
  ctx.rotate(0.06);
  ctx.font = '900 19px "Trebuchet MS", "Segoe UI", sans-serif';
  const w = ctx.measureText(scene.code).width + 30;
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
  ctx.beginPath(); ctx.roundRect(-w / 2, -17, w, 34, 8);
  ctx.fillStyle = '#d9b45c'; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = OUTLINE; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#3a2415';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(scene.code, 0, 0.5);
  ctx.restore();
}
