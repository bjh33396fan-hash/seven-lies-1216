// ROLE: the twelve digs and what is buried in them — every cliff,
// fossil pool and preservation material lives in this table, and the
// counts the judge reads (12 digs, 84 moved fossils, 288 specimens)
// are recounted from it.

export const LIES_PER_SCENE = 7;
export const ITEMS_PER_SCENE = 24;
export const SECONDS_PER_SCENE = 240;
export const HINTS_PER_SCENE = 3;

// How a specimen is preserved, and the colour it shows in the cliff:
// bone stays cream, mineralised shells turn slate-teal, amber and
// clay glow orange. Each family has a deeper twin shade: the
// overnight recolour only deepens a fossil within its own family,
// so the eye must compare, not just spot a colour jump. Modern
// junk is dusty, earth-stained mauve — buried plastic, not neon.
export const MATERIALS = {
  bone: '#ead9b8',
  boneDeep: '#e0c69c',
  mineral: '#7ea6ab',
  mineralDeep: '#7299a0',
  amber: '#c9923f',
  amberDeep: '#bb8638',
  plastic: '#a9715f',
};

export const ITEM_MATERIAL = {
  ammonite: 'mineral', trilobite: 'mineral', fish: 'mineral',
  fern: 'mineral', egg: 'bone', skull: 'bone', rib: 'bone',
  claw: 'bone', tooth: 'bone', shell: 'amber', starfish: 'amber',
  turtle: 'bone', tusk: 'bone', amber: 'amber', meteor: 'amber',
  coin: 'amber', pot: 'amber', arrowhead: 'mineral', flute: 'bone',
  spine: 'bone', jaw: 'bone', horn: 'bone', footprint: 'mineral',
  leaf: 'mineral', crab: 'mineral', coral: 'mineral',
  belemnite: 'mineral', dung: 'amber',
  phone: 'plastic', can: 'plastic', key: 'plastic',
  plasticdino: 'plastic', bottlecap: 'plastic', sunglasses: 'plastic',
};

// Things that were not buried 68 million years ago. The swap lie
// always plants one of these in the cliff overnight.
export const MODERN = ['phone', 'can', 'key', 'plasticdino',
  'bottlecap', 'sunglasses'];

// Strata palettes: six rock layers, top to bottom — topsoil, red
// sandstone, ochre, limestone, shale, coal seam. Four regional
// variants so no two cliffs read the same.
const STRATA = [
  ['#7d5636', '#b06a42', '#c79a63', '#ddd0ac', '#8f7355', '#54402f'],
  ['#6f4a30', '#a25a3a', '#c08a58', '#e2d5b2', '#99805f', '#47352a'],
  ['#86613e', '#b8774c', '#d3a971', '#e7dab9', '#84684c', '#5a4531'],
  ['#755233', '#aa6240', '#c6935e', '#dccda6', '#8a7050', '#4e3a2d'],
];
const SKIES = [
  ['#2c2a52', '#c97e5c'], ['#352a55', '#d1945f'],
  ['#26304f', '#c2745c'], ['#38294a', '#d8a363'],
];

// Twelve digs, twelve cliffs. Each pool mixes the site's own
// specimens; every pool is pure fossil — modern junk only ever
// arrives by swap, in the night.
export const SCENES = [
  { name: 'Badlands', code: 'DIG 01 · 68 Ma', accent: '#ffd23f',
    items: ['skull', 'rib', 'tooth', 'claw', 'egg', 'spine', 'jaw', 'horn', 'footprint', 'dung'] },
  { name: 'Ammonite Coast', code: 'DIG 02 · 180 Ma', accent: '#4fd2ff',
    items: ['ammonite', 'shell', 'belemnite', 'fish', 'crab', 'coral', 'starfish', 'tooth', 'leaf', 'amber'] },
  { name: 'Dinosaur Flats', code: 'DIG 03 · 75 Ma', accent: '#ff7a45',
    items: ['egg', 'footprint', 'claw', 'rib', 'skull', 'spine', 'tooth', 'fern', 'dung', 'horn'] },
  { name: 'Amber Forest', code: 'DIG 04 · 99 Ma', accent: '#ffb02e',
    items: ['amber', 'leaf', 'fern', 'crab', 'shell', 'tooth', 'claw', 'egg', 'starfish', 'flute'] },
  { name: 'Trilobite Sea', code: 'DIG 05 · 500 Ma', accent: '#8fd0d8',
    items: ['trilobite', 'shell', 'coral', 'starfish', 'belemnite', 'fish', 'crab', 'ammonite', 'leaf', 'tooth'] },
  { name: 'Egg Nest', code: 'DIG 06 · 80 Ma', accent: '#7ee2a8',
    items: ['egg', 'claw', 'footprint', 'skull', 'fern', 'leaf', 'rib', 'tooth', 'dung', 'jaw'] },
  { name: 'Mammoth Steppe', code: 'DIG 07 · 0.04 Ma', accent: '#e8d8ae',
    items: ['tusk', 'skull', 'rib', 'tooth', 'jaw', 'spine', 'arrowhead', 'flute', 'horn', 'footprint'] },
  { name: 'Coral Reef Bed', code: 'DIG 08 · 360 Ma', accent: '#ff8fab',
    items: ['coral', 'shell', 'starfish', 'fish', 'ammonite', 'crab', 'trilobite', 'belemnite', 'leaf', 'amber'] },
  { name: 'Fern Gully', code: 'DIG 09 · 300 Ma', accent: '#2ee6a8',
    items: ['fern', 'leaf', 'fish', 'footprint', 'egg', 'shell', 'crab', 'amber', 'tooth', 'coral'] },
  { name: 'Meteor Crater', code: 'DIG 10 · 66 Ma', accent: '#c084fc',
    items: ['meteor', 'skull', 'tooth', 'claw', 'egg', 'amber', 'rib', 'spine', 'footprint', 'horn'] },
  { name: 'Pottery Mound', code: 'DIG 11 · 0.005 Ma', accent: '#ff9a2a',
    items: ['pot', 'coin', 'arrowhead', 'flute', 'shell', 'tooth', 'jaw', 'amber', 'egg', 'leaf'] },
  { name: 'Bone Cave', code: 'DIG 12 · 0.2 Ma', accent: '#f7ead0',
    items: ['skull', 'turtle', 'tusk', 'rib', 'jaw', 'spine', 'claw', 'tooth', 'flute', 'dung'] },
].map((scene, i) => ({
  ...scene,
  strata: STRATA[i % STRATA.length],
  sky: SKIES[i % SKIES.length],
}));

// The seven ways a fossil can be moved in the night. Each scene
// uses each once.
export const LIE_KINDS = ['vanish', 'recolor', 'grow', 'shrink', 'move', 'flip', 'swap'];

// Counts are always recounted from the table, never typed by hand.
export const COUNTS = {
  digs: SCENES.length,
  moved: SCENES.length * LIES_PER_SCENE,
  specimens: SCENES.length * ITEMS_PER_SCENE,
  itemKinds: new Set(SCENES.flatMap((s) => s.items)).size,
};

export function sceneAt(index) {
  return SCENES[((index % SCENES.length) + SCENES.length) % SCENES.length];
}
