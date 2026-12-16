// ROLE: level building — lays out sixteen big props around one giant,
// then tells exactly seven lies (two on the giant itself, five on the
// props) so the two pictures differ in seven findable places and
// nowhere else.

import {
  ACCESSORIES, ACCENT_COLORS, EYE_STYLES, FEATURE_LIES, LIES_PER_SCENE,
  LIE_KINDS, PROPS_PER_SCENE, sceneAt,
} from './data.js';

export const PANEL_W = 596;
export const PANEL_H = 500;
export const GIANT_X = 298;
export const GIANT_Y = 268;

// Where each feature lie sits on every giant, so markers and clicks
// always land on the accessory, the eyes or the belly medallion.
export const FEATURE_SPOTS = {
  accessory: { x: GIANT_X, y: 100, r: 46 },
  eyes: { x: GIANT_X, y: 206, r: 52 },
  accent: { x: GIANT_X, y: 348, r: 50 },
};

// Sixteen big-prop slots ringing the giant: top row, both flanks and
// the ground line. Nothing sits behind the giant's body.
const SLOTS = [
  [72, 72], [164, 58], [298, 52], [432, 58], [524, 72],
  [62, 156], [534, 156],
  [58, 256], [538, 256],
  [62, 354], [534, 354],
  [80, 446], [182, 460], [298, 466], [414, 460], [516, 446],
];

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

function clonePicture(picture) {
  return {
    features: { ...picture.features },
    props: picture.props.map((p) => ({ ...p })),
  };
}

// Build one scene: the honest picture, the lying picture, and the
// seven lies that separate them, each with a click target.
export function buildLevel(sceneIndex, seed) {
  const scene = sceneAt(sceneIndex);
  const rng = makeRng(seed * 7919 + sceneIndex * 104729 + 13);

  const kinds = [];
  while (kinds.length < PROPS_PER_SCENE) kinds.push(...shuffled(rng, scene.props));
  const props = SLOTS.map(([x, y], i) => ({
    kind: kinds[i],
    x: x + Math.round((rng() - 0.5) * 18),
    y: y + Math.round((rng() - 0.5) * 14),
    r: 30 + Math.round(rng() * 9),
    flip: rng() < 0.5,
    tint: Math.floor(rng() * ACCENT_COLORS.length),
    gone: false,
  }));

  const features = {
    accessory: ACCESSORIES[Math.floor(rng() * ACCESSORIES.length)],
    eyes: 'open',
    accent: ACCENT_COLORS.indexOf(scene.accent) >= 0
      ? ACCENT_COLORS.indexOf(scene.accent)
      : Math.floor(rng() * ACCENT_COLORS.length),
  };

  const before = { features, props };
  const after = clonePicture(before);
  const lies = [];

  // Two lies live on the giant; five live on the props. The seven lie
  // kinds are dealt out so each kind is used exactly once.
  const featureTargets = shuffled(rng, FEATURE_LIES).slice(0, 2);
  const propTargets = shuffled(rng, props.map((_, i) => i)).slice(0, LIES_PER_SCENE - 2);
  const featureKinds = shuffled(rng, ['vanish', 'recolor', 'swap']);
  const usedKinds = featureKinds.slice(0, 2);
  const propKinds = shuffled(rng, LIE_KINDS.filter((k) => !usedKinds.includes(k)));

  featureTargets.forEach((feature, i) => {
    const kind = featureKinds[i];
    tellFeatureLie(after.features, feature, kind, rng);
    const spot = FEATURE_SPOTS[feature];
    lies.push({
      id: lies.length, kind, feature, propIndex: -1,
      x: spot.x, y: spot.y, r: spot.r,
      label: featureLabel(feature, kind),
    });
  });

  propTargets.forEach((propIndex, i) => {
    const kind = propKinds[i];
    const prop = after.props[propIndex];
    tellPropLie(prop, kind, scene, rng);
    lies.push({
      id: lies.length, kind, feature: null, propIndex,
      x: prop.x, y: prop.y, r: Math.max(44, prop.r + 16),
      label: propLabel(prop.kind, kind),
    });
  });

  return { scene, sceneIndex, before, after, lies };
}

function tellFeatureLie(features, feature, kind, rng) {
  if (feature === 'accessory') {
    if (kind === 'vanish') features.accessory = 'none';
    else if (kind === 'swap') {
      const others = ACCESSORIES.filter((a) => a !== features.accessory);
      features.accessory = others[Math.floor(rng() * others.length)];
    } else features.accessory = 'none';
  } else if (feature === 'eyes') {
    const others = EYE_STYLES.filter((e) => e !== features.eyes);
    features.eyes = others[Math.floor(rng() * others.length)];
  } else if (feature === 'accent') {
    features.accent = (features.accent + 1 + Math.floor(rng() * 3)) % ACCENT_COLORS.length;
  }
}

function tellPropLie(prop, kind, scene, rng) {
  if (kind === 'vanish') prop.gone = true;
  else if (kind === 'recolor') prop.tint = (prop.tint + 2) % ACCENT_COLORS.length;
  else if (kind === 'grow') prop.r = Math.round(prop.r * 1.5);
  else if (kind === 'shrink') prop.r = Math.round(prop.r * 0.52);
  else if (kind === 'move') prop.x += prop.x < GIANT_X ? 62 : -62;
  else if (kind === 'flip') prop.flip = !prop.flip;
  else if (kind === 'swap') {
    const others = scene.props.filter((k) => k !== prop.kind);
    prop.kind = others[Math.floor(rng() * others.length)];
  }
}

function featureLabel(feature, kind) {
  if (feature === 'accessory') return kind === 'vanish' ? 'The accessory is gone' : 'A different accessory';
  if (feature === 'eyes') return 'The eyes changed';
  return 'The medallion changed colour';
}

function propLabel(kind, lieKind) {
  const name = kind.replace(/^\w/, (c) => c.toUpperCase());
  const verbs = {
    vanish: 'vanished', recolor: 'changed colour', grow: 'grew',
    shrink: 'shrank', move: 'moved', flip: 'turned around', swap: 'became something else',
  };
  return `The ${name.toLowerCase()} ${verbs[lieKind]}`;
}

// Which lie (if any) a panel-local click lands on. Nearest wins, so
// overlapping rings never steal each other's clicks.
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
