// ROLE: level building — buries twenty-four specimens in one cliff
// face, then moves exactly seven of them in the night (each move
// kind once) so this morning's cliff differs from yesterday's in
// seven findable places and nowhere else.

import {
  ITEMS_PER_SCENE, ITEM_MATERIAL, LIES_PER_SCENE, LIE_KINDS, MODERN,
  sceneAt,
} from './data.js';

export const PANEL_W = 620;
export const PANEL_H = 532;

// The cliff face inside each panel, below the dusk sky and the
// grass lip. Specimens are not dealt onto a grid: each is buried
// in one of the six strata bands at a scattered depth, sized by
// how the rock kept it — a few great bones, many small shells,
// some half-swallowed by the layer — so the face reads as a
// fossil outcrop, and seven quiet moves hide in it.
export const CLIFF = { x: 24, y: 104, w: 572, h: 404 };
export const LAYER_COUNT = 6;

// Layer band centres, matching the strata paint (six layers from
// CLIFF.y to the panel foot).
function layerCentre(layer) {
  const layerH = (PANEL_H - CLIFF.y) / LAYER_COUNT;
  return CLIFF.y + layerH * (layer + 0.5);
}

export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state ^= state << 13; state >>>= 0;
    state ^= state >> 17;
    state ^= state << 5; state >>>= 0;
    return state / 4294967296;
  };
}

function shuffled(rng, list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Build one scene: yesterday's cliff, this morning's cliff, and the
// seven overnight moves that separate them, each with a click target.
export function buildLevel(sceneIndex, seed) {
  const scene = sceneAt(sceneIndex);
  const rng = makeRng(seed * 7919 + sceneIndex * 104729 + 13);

  const kinds = [];
  while (kinds.length < ITEMS_PER_SCENE) kinds.push(...shuffled(rng, scene.items));
  // Poisson-style scatter along the layer bands: candidates are
  // rejected when they crowd a neighbour, so specimens cluster
  // and gap like a real bone bed yet every click centre stays
  // its own target. Sizes vary widely — the rock kept a few
  // great pieces and many small ones — and each specimen takes
  // the tilt and burial depth of its layer.
  const items = [];
  for (const kind of kinds.slice(0, ITEMS_PER_SCENE)) {
    let placed = null;
    for (let attempt = 0; attempt < 220 && !placed; attempt++) {
      const layer = Math.min(LAYER_COUNT - 1,
        Math.floor(Math.pow(rng(), 0.92) * LAYER_COUNT));
      const big = rng();
      const r = big < 0.16 ? 40 + rng() * 7
        : big < 0.62 ? 29 + rng() * 9 : 21 + rng() * 8;
      const x = CLIFF.x + 46 + rng() * (CLIFF.w - 92);
      const y = layerCentre(layer) + (rng() - 0.5) * 44;
      const clear = items.every((p) => Math.hypot(p.x - x, p.y - y)
        > (p.r + r) * 0.92 + 14);
      if (clear && y > CLIFF.y + 40 && y < PANEL_H - 46) {
        placed = { x, y, r, layer };
      }
    }
    if (!placed) { // crowded seed: take the last candidate anyway
      const layer = items.length % LAYER_COUNT;
      placed = {
        x: CLIFF.x + 60 + rng() * (CLIFF.w - 120),
        y: layerCentre(layer), r: 27, layer,
      };
    }
    items.push({
      kind,
      x: Math.round(placed.x),
      y: Math.round(placed.y),
      r: Math.round(placed.r),
      layer: placed.layer,
      // Tilt follows the layer's dip; burial is how much of the
      // specimen the rock still covers; tone is how far its
      // colour has melted toward the surrounding stratum.
      tilt: Math.round(((rng() - 0.5) * 0.62
        + (placed.layer % 2 ? 0.07 : -0.07)) * 100) / 100,
      bury: Math.round((0.08 + rng() * 0.34) * 100) / 100,
      tone: Math.round((0.22 + rng() * 0.3) * 100) / 100,
      flip: rng() < 0.5,
      material: ITEM_MATERIAL[kind],
      gone: false,
    });
  }

  const before = { items };
  const after = { items: items.map((p) => ({ ...p })) };
  const lies = [];

  const targets = shuffled(rng, items.map((_, i) => i)).slice(0, LIES_PER_SCENE);
  const kindsDealt = shuffled(rng, LIE_KINDS);
  targets.forEach((itemIndex, i) => {
    const kind = kindsDealt[i];
    const item = after.items[itemIndex];
    tellLie(item, kind, rng);
    lies.push({
      id: lies.length, kind, itemIndex,
      x: item.x, y: item.y, r: Math.max(38, Math.min(52, item.r + 16)),
      label: lieLabel(before.items[itemIndex].kind, item.kind, kind),
    });
  });

  return { scene, sceneIndex, before, after, lies };
}

// Recolour deepens within the same preservation family; grow,
// shrink and move are nudges, not leaps. The seven moves should
// reward a careful second look, not announce themselves.
const DEEPER = { bone: 'boneDeep', mineral: 'mineralDeep', amber: 'amberDeep' };

function tellLie(item, kind, rng) {
  if (kind === 'vanish') item.gone = true;
  else if (kind === 'recolor') {
    item.material = DEEPER[item.material] || item.material;
  } else if (kind === 'grow') item.r = Math.round(item.r * 1.12);
  else if (kind === 'shrink') item.r = Math.round(item.r * 0.88);
  else if (kind === 'move') item.x += item.x < PANEL_W / 2 ? 20 : -20;
  else if (kind === 'flip') item.flip = !item.flip;
  else if (kind === 'swap') {
    const others = MODERN.filter((k) => k !== item.kind);
    item.kind = others[Math.floor(rng() * others.length)];
    item.material = ITEM_MATERIAL[item.kind];
  }
}

function lieLabel(beforeKind, afterKind, lieKind) {
  const name = (k) => k.replace(/^plastic/, 'plastic ').toLowerCase();
  if (lieKind === 'swap') return `A ${name(afterKind)} was planted overnight`;
  const verbs = {
    vanish: 'was dug out', recolor: 'changed preservation',
    grow: 'grew', shrink: 'shrank', move: 'moved', flip: 'turned around',
  };
  return `The ${name(beforeKind)} ${verbs[lieKind]}`;
}

// Which overnight move (if any) a panel-local click lands on.
// Nearest wins.
export function lieAt(lies, found, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const lie of lies) {
    if (found.has(lie.id)) continue;
    const dist = Math.hypot(x - lie.x, y - lie.y);
    if (dist <= lie.r && dist < bestDist) { best = lie; bestDist = dist; }
  }
  return best;
}
