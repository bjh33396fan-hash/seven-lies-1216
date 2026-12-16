// ROLE: level building — packs eighteen X-ray items into one suitcase,
// then tampers with exactly seven of them (each tamper kind once) so
// the flagged bag differs from the cleared bag in seven findable
// places and nowhere else.

import {
  CONTRABAND, ITEMS_PER_SCENE, ITEM_MATERIAL, LIES_PER_SCENE, LIE_KINDS,
  sceneAt,
} from './data.js';

export const PANEL_W = 596;
export const PANEL_H = 500;

// The suitcase body inside each panel; items live on a 6 x 3 grid
// inside it, big enough to read at thumbnail size.
export const CASE = { x: 66, y: 84, w: 464, h: 330 };
const COLS = 6;
const ROWS = 3;

function slotAt(i) {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  return {
    x: CASE.x + 52 + col * ((CASE.w - 104) / (COLS - 1)),
    y: CASE.y + 62 + row * ((CASE.h - 124) / (ROWS - 1)),
  };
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

// Build one scene: the cleared bag, the flagged bag, and the seven
// tampers that separate them, each with a click target.
export function buildLevel(sceneIndex, seed) {
  const scene = sceneAt(sceneIndex);
  const rng = makeRng(seed * 7919 + sceneIndex * 104729 + 13);

  const kinds = [];
  while (kinds.length < ITEMS_PER_SCENE) kinds.push(...shuffled(rng, scene.items));
  const items = kinds.slice(0, ITEMS_PER_SCENE).map((kind, i) => {
    const slot = slotAt(i);
    return {
      kind,
      x: Math.round(slot.x + (rng() - 0.5) * 16),
      y: Math.round(slot.y + (rng() - 0.5) * 18),
      r: 33 + Math.round(rng() * 6),
      flip: rng() < 0.5,
      material: ITEM_MATERIAL[kind],
      gone: false,
    };
  });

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
      x: item.x, y: item.y, r: 48,
      label: lieLabel(before.items[itemIndex].kind, item.kind, kind),
    });
  });

  return { scene, sceneIndex, before, after, lies };
}

const MATERIAL_CYCLE = ['organic', 'metal', 'dense'];

function tellLie(item, kind, rng) {
  if (kind === 'vanish') item.gone = true;
  else if (kind === 'recolor') {
    const i = MATERIAL_CYCLE.indexOf(item.material);
    item.material = MATERIAL_CYCLE[(i + 1 + Math.floor(rng() * 2)) % 3];
  } else if (kind === 'grow') item.r = Math.round(item.r * 1.45);
  else if (kind === 'shrink') item.r = Math.round(item.r * 0.52);
  else if (kind === 'move') item.x += item.x < PANEL_W / 2 ? 54 : -54;
  else if (kind === 'flip') item.flip = !item.flip;
  else if (kind === 'swap') {
    const others = CONTRABAND.filter((k) => k !== item.kind);
    item.kind = others[Math.floor(rng() * others.length)];
    item.material = ITEM_MATERIAL[item.kind];
  }
}

function lieLabel(beforeKind, afterKind, lieKind) {
  const name = (k) => k.replace(/^\w/, (c) => c.toUpperCase());
  if (lieKind === 'swap') return `A ${name(afterKind).toLowerCase()} was smuggled in`;
  const verbs = {
    vanish: 'vanished', recolor: 'changed material on the scanner',
    grow: 'grew', shrink: 'shrank', move: 'moved', flip: 'turned around',
  };
  return `The ${name(beforeKind).toLowerCase()} ${verbs[lieKind]}`;
}

// Which tamper (if any) a panel-local click lands on. Nearest wins.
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
