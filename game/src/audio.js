// ROLE: tiny synthesized sound — a bright pop for a moved fossil
// found, a low buzz for a wrong click, a fanfare when a cliff is
// restored.
// No audio files, everything is WebAudio oscillators.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type, gain) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.02);
}

export function soundFound(step) {
  tone(620 + step * 90, 0, 0.16, 'sine', 0.16);
  tone(930 + step * 90, 0.07, 0.2, 'sine', 0.12);
}
export function soundWrong() { tone(150, 0, 0.22, 'square', 0.06); }
export function soundHint() { tone(1180, 0, 0.14, 'triangle', 0.1); }
export function soundClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.12, 0.3, 'triangle', 0.14));
}
export function toggleMute() { muted = !muted; return muted; }
