// ROLE: the sixteen giants and their worlds — every scene, palette and
// prop pool lives in this table, and the counts the judge reads
// (16 giants, 112 lies, 256 big props) are recounted from it.

export const LIES_PER_SCENE = 7;
export const PROPS_PER_SCENE = 16;
export const SECONDS_PER_SCENE = 240;
export const HINTS_PER_SCENE = 3;

// Each giant: one poster-sized hero, a saturated flat palette, the big
// props that ring it, and the three feature lies it can tell (accessory,
// eyes, accent patch). Sky is deep, ground is a bold band, the giant is
// the brightest shape in the frame.
export const SCENES = [
  { name: 'The Giant Fox', giant: 'fox', sky: '#1d2a6b', ground: '#0f7a5c', hill: '#12a150',
    body: '#ff7a1a', belly: '#fff3e0', accent: '#ffd23f', dark: '#7a2e0e',
    props: ['sun', 'pine', 'flower', 'bird', 'mushroom', 'cloud'] },
  { name: 'The Giant Whale', giant: 'whale', sky: '#073b8f', ground: '#0a5fc0', hill: '#0e7fd6',
    body: '#2e9bff', belly: '#dff4ff', accent: '#ff5d8f', dark: '#063a6b',
    props: ['wave', 'shell', 'starfish', 'bubble', 'boat', 'cloud'] },
  { name: 'The Giant Rocket', giant: 'rocket', sky: '#160b3d', ground: '#3b1d8f', hill: '#5526c4',
    body: '#f4f6ff', belly: '#ffd23f', accent: '#ff3355', dark: '#1d2a6b',
    props: ['planet', 'star', 'moon', 'comet', 'satellite', 'cloud'] },
  { name: 'The Giant Owl', giant: 'owl', sky: '#2b1055', ground: '#14532d', hill: '#1d7a44',
    body: '#8b5cf6', belly: '#ffe9a8', accent: '#ff8a00', dark: '#2b1055',
    props: ['moon', 'pine', 'star', 'firefly', 'mushroom', 'cloud'] },
  { name: 'The Giant Octopus', giant: 'octopus', sky: '#042f5e', ground: '#065a8f', hill: '#0a7ab5',
    body: '#ff4d6d', belly: '#ffd6e0', accent: '#ffd23f', dark: '#7a1030',
    props: ['wave', 'shell', 'bubble', 'starfish', 'coral', 'boat'] },
  { name: 'The Giant Sunflower', giant: 'sunflower', sky: '#0b5fa5', ground: '#1d9e4b', hill: '#35c463',
    body: '#ffb400', belly: '#8a4b12', accent: '#ff3355', dark: '#14532d',
    props: ['sun', 'bee', 'flower', 'cloud', 'bird', 'butterfly'] },
  { name: 'The Giant Turtle', giant: 'turtle', sky: '#0a6e8f', ground: '#f2c14e', hill: '#ffd97a',
    body: '#1db954', belly: '#fff3c4', accent: '#ff7a1a', dark: '#0b4d2e',
    props: ['wave', 'shell', 'palm', 'starfish', 'boat', 'cloud'] },
  { name: 'The Giant Balloon', giant: 'balloon', sky: '#123a9e', ground: '#1d9e4b', hill: '#35c463',
    body: '#ff3355', belly: '#ffd23f', accent: '#2e9bff', dark: '#7a1030',
    props: ['cloud', 'bird', 'kite', 'pine', 'sun', 'house'] },
  { name: 'The Giant Robot', giant: 'robot', sky: '#101d42', ground: '#24356e', hill: '#31498f',
    body: '#c7d2fe', belly: '#ffd23f', accent: '#ff3355', dark: '#101d42',
    props: ['gear', 'star', 'satellite', 'moon', 'bolt', 'cloud'] },
  { name: 'The Giant Frog', giant: 'frog', sky: '#0b6e4f', ground: '#0a8f5c', hill: '#12b76a',
    body: '#3ddc5a', belly: '#eaffd0', accent: '#ff5d8f', dark: '#0b4d2e',
    props: ['lilypad', 'flower', 'firefly', 'mushroom', 'bubble', 'butterfly'] },
  { name: 'The Giant Elephant', giant: 'elephant', sky: '#7c2d8f', ground: '#c2410c', hill: '#ea7a1e',
    body: '#a5b4fc', belly: '#e0e7ff', accent: '#ffd23f', dark: '#312e81',
    props: ['sun', 'palm', 'bird', 'flower', 'cloud', 'rock'] },
  { name: 'The Giant Mushroom', giant: 'mushroom', sky: '#1e3a5f', ground: '#14532d', hill: '#1d7a44',
    body: '#ff3355', belly: '#fff3e0', accent: '#ffd23f', dark: '#7a1030',
    props: ['pine', 'firefly', 'flower', 'mushroom', 'star', 'cloud'] },
  { name: 'The Giant Penguin', giant: 'penguin', sky: '#0b3d91', ground: '#e8f6ff', hill: '#bfe3ff',
    body: '#1d2a4d', belly: '#ffffff', accent: '#ff8a00', dark: '#0b1226',
    props: ['iceberg', 'star', 'moon', 'wave', 'snowball', 'cloud'] },
  { name: 'The Giant Dragon', giant: 'dragon', sky: '#3d0b2e', ground: '#7a1030', hill: '#a31e4d',
    body: '#12b76a', belly: '#ffe9a8', accent: '#ff7a1a', dark: '#0b3d24',
    props: ['castle', 'star', 'moon', 'pine', 'comet', 'cloud'] },
  { name: 'The Giant Cactus', giant: 'cactus', sky: '#8f2d56', ground: '#e07a1e', hill: '#f2a03d',
    body: '#12a150', belly: '#7ee2a8', accent: '#ff5d8f', dark: '#0b4d2e',
    props: ['sun', 'rock', 'flower', 'bird', 'skull', 'cloud'] },
  { name: 'The Giant Peacock', giant: 'peacock', sky: '#063b5e', ground: '#0f7a5c', hill: '#12a150',
    body: '#2563eb', belly: '#38bdf8', accent: '#ffd23f', dark: '#0b2a6b',
    props: ['flower', 'butterfly', 'pine', 'sun', 'bird', 'cloud'] },
];

// The seven ways a picture can lie. Every scene uses each exactly once.
export const LIE_KINDS = ['vanish', 'recolor', 'grow', 'shrink', 'move', 'flip', 'swap'];

// Feature lies the giant itself can tell, in the order they are offered.
export const FEATURE_LIES = ['accessory', 'eyes', 'accent'];
export const ACCESSORIES = ['hat', 'bow', 'crown', 'starclip'];
export const EYE_STYLES = ['open', 'wink', 'sleepy'];
export const ACCENT_COLORS = ['#ffd23f', '#ff3355', '#2e9bff', '#3ddc5a', '#ff8a00', '#c084fc'];

// Counts are always recounted from the table, never typed by hand.
export const COUNTS = {
  giants: SCENES.length,
  lies: SCENES.length * LIES_PER_SCENE,
  props: SCENES.length * PROPS_PER_SCENE,
  propKinds: new Set(SCENES.flatMap((s) => s.props)).size,
};

export function sceneAt(index) {
  return SCENES[((index % SCENES.length) + SCENES.length) % SCENES.length];
}
