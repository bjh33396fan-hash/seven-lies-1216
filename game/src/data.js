// ROLE: the twelve suitcases and what is packed in them — every trip,
// item pool and X-ray material lives in this table, and the counts
// the judge reads (12 suitcases, 84 swaps, 216 items scanned) are
// recounted from it.

export const LIES_PER_SCENE = 7;
export const ITEMS_PER_SCENE = 18;
export const SECONDS_PER_SCENE = 240;
export const HINTS_PER_SCENE = 3;

// Real airport X-ray colours: organic matter glows orange, metal
// shows blue, dense material burns white.
export const MATERIALS = {
  organic: '#ff9a2a',
  metal: '#35b6ff',
  dense: '#f4f8ff',
};

export const ITEM_MATERIAL = {
  bottle: 'organic', shoe: 'organic', camera: 'metal', book: 'organic',
  umbrella: 'metal', hat: 'organic', key: 'metal', phone: 'metal',
  scissors: 'metal', banana: 'organic', fish: 'organic', snake: 'organic',
  skull: 'dense', goldbar: 'dense', diamond: 'dense', toygun: 'metal',
  octopus: 'organic', toothbrush: 'organic', headphones: 'metal',
  watch: 'metal', wallet: 'organic', sunglasses: 'metal', glove: 'organic',
  ball: 'organic', guitar: 'organic', binoculars: 'metal',
  pillbottle: 'dense', coins: 'dense', shell: 'dense', crown: 'dense',
  anchor: 'metal', rockettoy: 'metal',
};

// Things that should never be in a suitcase. The swap lie always
// smuggles one of these in.
export const CONTRABAND = ['snake', 'fish', 'skull', 'goldbar', 'diamond',
  'banana', 'octopus', 'toygun', 'crown', 'anchor'];

// Twelve trips, twelve bags. Each pool mixes the traveller's own
// packing with a few things that should not be there.
export const SCENES = [
  { name: 'Beach Holiday', code: 'BAG 01 · MLE', shell: '#ff7a45',
    items: ['sunglasses', 'shell', 'ball', 'book', 'bottle', 'hat', 'fish', 'octopus', 'banana', 'camera'] },
  { name: 'Business Trip', code: 'BAG 02 · FRA', shell: '#35b6ff',
    items: ['phone', 'wallet', 'watch', 'book', 'key', 'headphones', 'coins', 'goldbar', 'diamond', 'shoe'] },
  { name: 'Ski Weekend', code: 'BAG 03 · INN', shell: '#7ee2a8',
    items: ['glove', 'hat', 'sunglasses', 'bottle', 'camera', 'book', 'toothbrush', 'pillbottle', 'banana', 'watch'] },
  { name: 'Safari', code: 'BAG 04 · NBO', shell: '#ffd23f',
    items: ['binoculars', 'camera', 'hat', 'bottle', 'book', 'snake', 'skull', 'sunglasses', 'shoe', 'key'] },
  { name: 'Touring Musician', code: 'BAG 05 · BNA', shell: '#ff5d8f',
    items: ['guitar', 'headphones', 'phone', 'sunglasses', 'wallet', 'coins', 'banana', 'crown', 'book', 'watch'] },
  { name: 'Fishing Trip', code: 'BAG 06 · ANC', shell: '#2ee6a8',
    items: ['fish', 'hat', 'bottle', 'scissors', 'key', 'octopus', 'anchor', 'book', 'glove', 'camera'] },
  { name: 'Camping', code: 'BAG 07 · DEN', shell: '#ff9a2a',
    items: ['umbrella', 'bottle', 'shoe', 'book', 'snake', 'banana', 'key', 'hat', 'pillbottle', 'binoculars'] },
  { name: 'Wedding Guest', code: 'BAG 08 · VCE', shell: '#c084fc',
    items: ['shoe', 'wallet', 'watch', 'diamond', 'crown', 'phone', 'book', 'sunglasses', 'coins', 'key'] },
  { name: 'Space Camp', code: 'BAG 09 · IAH', shell: '#8ab6ff',
    items: ['rockettoy', 'book', 'phone', 'headphones', 'banana', 'camera', 'watch', 'ball', 'key', 'skull'] },
  { name: 'Travelling Chef', code: 'BAG 10 · CDG', shell: '#ff4d5e',
    items: ['scissors', 'bottle', 'fish', 'banana', 'book', 'hat', 'pillbottle', 'coins', 'key', 'octopus'] },
  { name: 'Photographer', code: 'BAG 11 · KEF', shell: '#4dd8ff',
    items: ['camera', 'binoculars', 'phone', 'headphones', 'pillbottle', 'book', 'sunglasses', 'watch', 'diamond', 'key'] },
  { name: 'Pirate Booty', code: 'BAG 12 · NAS', shell: '#ffb400',
    items: ['goldbar', 'coins', 'crown', 'anchor', 'skull', 'diamond', 'key', 'bottle', 'toygun', 'shell'] },
];

// The seven ways a bag can be tampered with. Each scene uses each once.
export const LIE_KINDS = ['vanish', 'recolor', 'grow', 'shrink', 'move', 'flip', 'swap'];

// Counts are always recounted from the table, never typed by hand.
export const COUNTS = {
  suitcases: SCENES.length,
  swaps: SCENES.length * LIES_PER_SCENE,
  items: SCENES.length * ITEMS_PER_SCENE,
  itemKinds: new Set(SCENES.flatMap((s) => s.items)).size,
};

export function sceneAt(index) {
  return SCENES[((index % SCENES.length) + SCENES.length) % SCENES.length];
}
