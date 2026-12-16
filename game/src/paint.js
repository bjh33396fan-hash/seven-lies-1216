// ROLE: painting — sixteen poster-sized giants and twenty-four big
// props, all flat saturated shapes drawn with canvas paths, each
// giant standing in a dense layered world (distant hills or waves
// or starfield, a midground village or reef or crater field, ground
// texture and a gold inner frame) so no picture is an empty gradient.
// Every giant shares the same face zone (accessory on top, eyes,
// belly medallion) so its two feature lies read at thumbnail size.

import { ACCENT_COLORS } from './data.js';
import { GIANT_X } from './engine.js';

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill; ctx.fill();
}
function star(ctx, x, y, r, fill, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function arc(ctx, x, y, r, a0, a1, stroke, width) {
  ctx.beginPath(); ctx.arc(x, y, r, a0, a1);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

// ---- the sixteen giants -------------------------------------------------
// Each painter draws one hero about 360px wide in a 596x500 panel,
// face centred near (298, 206), feet near the ground line y=470.

const GIANTS = {
  fox(ctx, s) {
    ellipse(ctx, 452, 392, 74, 118, s.body, -0.5);           // tail
    ellipse(ctx, 486, 312, 40, 62, s.belly, -0.5);
    tri(ctx, 176, 210, 196, 66, 268, 150, s.body);            // ears
    tri(ctx, 420, 210, 400, 66, 328, 150, s.body);
    tri(ctx, 198, 178, 208, 104, 250, 150, s.dark);
    tri(ctx, 398, 178, 388, 104, 346, 150, s.dark);
    ellipse(ctx, GIANT_X, 238, 142, 128, s.body);             // head
    ellipse(ctx, GIANT_X, 306, 92, 66, s.belly);              // muzzle
    ellipse(ctx, GIANT_X, 424, 118, 62, s.body);              // body
    ellipse(ctx, GIANT_X, 282, 17, 12, s.dark);               // nose
  },
  whale(ctx, s) {
    tri(ctx, 120, 300, 44, 216, 66, 330, s.body);             // tail fluke
    tri(ctx, 120, 300, 52, 384, 150, 372, s.body);
    ellipse(ctx, 316, 300, 196, 118, s.body);                 // body
    ellipse(ctx, 330, 352, 168, 72, s.belly);                 // belly
    ellipse(ctx, 300, 408, 62, 30, s.dark, 0.5);              // fin
    arc(ctx, 452, 318, 42, 0.3, 2.2, s.dark, 9);              // smile
    for (let i = 0; i < 5; i++) circle(ctx, 268 + i * 26, 128 - i * 16, 9 + i * 3, '#dff4ff');
  },
  rocket(ctx, s) {
    tri(ctx, 196, 470, 232, 330, 282, 470, s.accent);         // fins
    tri(ctx, 400, 470, 364, 330, 314, 470, s.accent);
    tri(ctx, 258, 470, 298, 396, 338, 470, '#ff8a00');        // flame
    tri(ctx, 276, 470, 298, 424, 320, 470, '#ffd23f');
    rrect(ctx, 212, 150, 172, 292, 80, s.body);               // hull
    tri(ctx, 212, 196, 298, 58, 384, 196, s.accent);          // nose cone
    circle(ctx, GIANT_X, 206, 62, '#7dd3fc');                 // window
    circle(ctx, GIANT_X, 206, 62, 'rgba(0,0,0,0)');
    arc(ctx, GIANT_X, 206, 62, 0, Math.PI * 2, s.dark, 10);
    rrect(ctx, 212, 384, 172, 26, 12, s.accent);
  },
  owl(ctx, s) {
    tri(ctx, 182, 170, 196, 74, 262, 132, s.body);            // ear tufts
    tri(ctx, 414, 170, 400, 74, 334, 132, s.body);
    ellipse(ctx, GIANT_X, 292, 152, 178, s.body);             // body
    ellipse(ctx, 158, 320, 44, 104, s.dark, 0.35);            // wings
    ellipse(ctx, 438, 320, 44, 104, s.dark, -0.35);
    ellipse(ctx, GIANT_X, 356, 96, 104, s.belly);             // belly
    tri(ctx, 278, 246, 318, 246, 298, 278, s.accent);         // beak
    ellipse(ctx, 252, 474, 34, 12, s.accent);
    ellipse(ctx, 344, 474, 34, 12, s.accent);
  },
  octopus(ctx, s) {
    for (let i = 0; i < 6; i++) {                             // tentacles
      const x = 172 + i * 50;
      ellipse(ctx, x, 432, 27, 44, s.body, (i - 2.5) * 0.16);
      circle(ctx, x, 458, 11, s.belly);
      circle(ctx, x, 430, 8, s.belly);
    }
    ellipse(ctx, GIANT_X, 252, 158, 152, s.body);             // dome
    ellipse(ctx, GIANT_X, 330, 108, 66, s.belly);
    circle(ctx, 218, 168, 20, s.belly);
    circle(ctx, 372, 146, 15, s.belly);
    circle(ctx, 330, 118, 11, s.belly);
    arc(ctx, GIANT_X, 262, 30, 0.25, Math.PI - 0.25, s.dark, 9);
  },
  sunflower(ctx, s) {
    rrect(ctx, 284, 330, 28, 140, 14, s.dark);                // stem
    ellipse(ctx, 216, 420, 66, 28, '#1d9e4b', -0.55);         // leaves
    ellipse(ctx, 384, 442, 66, 28, '#1d9e4b', 0.55);
    for (let i = 0; i < 14; i++) {                            // petals
      const a = (i / 14) * Math.PI * 2;
      ellipse(ctx, GIANT_X + Math.cos(a) * 138, 222 + Math.sin(a) * 138, 56, 30, s.body, a);
    }
    circle(ctx, GIANT_X, 222, 118, s.belly);                  // seed face
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4;
      circle(ctx, GIANT_X + Math.cos(a) * 78, 222 + Math.sin(a) * 78, 7, s.dark);
    }
    arc(ctx, GIANT_X, 244, 34, 0.25, Math.PI - 0.25, s.dark, 9);
  },
  turtle(ctx, s) {
    ellipse(ctx, 168, 420, 58, 30, s.body, 0.5);              // flippers
    ellipse(ctx, 428, 420, 58, 30, s.body, -0.5);
    ellipse(ctx, GIANT_X, 330, 190, 128, s.dark);             // shell rim
    ellipse(ctx, GIANT_X, 318, 172, 116, s.body);             // shell
    circle(ctx, 238, 290, 44, s.accent);
    circle(ctx, 356, 290, 44, s.accent);
    circle(ctx, GIANT_X, 356, 48, s.accent);
    circle(ctx, GIANT_X, 196, 66, s.body);                    // head
    arc(ctx, GIANT_X, 220, 26, 0.25, Math.PI - 0.25, s.dark, 8);
  },
  balloon(ctx, s) {
    for (let i = -2; i <= 2; i++) {                           // ropes
      ctx.beginPath(); ctx.moveTo(GIANT_X + i * 52, 330);
      ctx.lineTo(GIANT_X + i * 20, 420);
      ctx.strokeStyle = s.dark; ctx.lineWidth = 5; ctx.stroke();
    }
    circle(ctx, GIANT_X, 208, 152, s.body);                   // envelope
    ellipse(ctx, GIANT_X, 208, 76, 152, s.belly);
    ellipse(ctx, GIANT_X, 208, 34, 152, s.accent);
    rrect(ctx, 244, 416, 108, 58, 10, '#8a4b12');             // basket
    rrect(ctx, 244, 416, 108, 16, 8, '#6b3608');
  },
  robot(ctx, s) {
    rrect(ctx, 128, 300, 44, 128, 22, s.dark);                // arms
    rrect(ctx, 424, 300, 44, 128, 22, s.dark);
    circle(ctx, 150, 444, 30, s.accent);
    circle(ctx, 446, 444, 30, s.accent);
    rrect(ctx, 196, 292, 204, 156, 26, s.body);               // torso
    rrect(ctx, 238, 330, 120, 76, 14, s.dark);
    rrect(ctx, 178, 116, 240, 182, 36, s.body);               // head
    rrect(ctx, 204, 152, 188, 104, 26, s.dark);               // face screen
    rrect(ctx, 288, 66, 20, 52, 10, s.dark);                  // antenna
    circle(ctx, GIANT_X, 58, 20, s.accent);
    rrect(ctx, 222, 448, 52, 26, 10, s.dark);
    rrect(ctx, 322, 448, 52, 26, 10, s.dark);
  },
  frog(ctx, s) {
    ellipse(ctx, 168, 440, 74, 34, s.body, 0.3);              // feet
    ellipse(ctx, 428, 440, 74, 34, s.body, -0.3);
    ellipse(ctx, GIANT_X, 316, 168, 140, s.body);             // body
    ellipse(ctx, GIANT_X, 366, 106, 88, s.belly);
    circle(ctx, 240, 190, 48, s.body);                        // eye bumps
    circle(ctx, 356, 190, 48, s.body);
    arc(ctx, GIANT_X, 252, 74, 0.35, Math.PI - 0.35, s.dark, 10);
    circle(ctx, 196, 286, 24, s.accent);
    circle(ctx, 400, 286, 24, s.accent);
  },
  elephant(ctx, s) {
    ellipse(ctx, 168, 262, 78, 118, s.body, 0.25);            // ears
    ellipse(ctx, 428, 262, 78, 118, s.body, -0.25);
    ellipse(ctx, 182, 262, 48, 84, s.belly, 0.25);
    ellipse(ctx, 414, 262, 48, 84, s.belly, -0.25);
    circle(ctx, GIANT_X, 252, 138, s.body);                   // head
    rrect(ctx, 268, 268, 60, 168, 30, s.body);                // trunk
    arc(ctx, GIANT_X, 436, 30, 0, Math.PI, s.body, 34);
    tri(ctx, 222, 330, 244, 330, 228, 392, '#ffffff');        // tusks
    tri(ctx, 352, 330, 374, 330, 368, 392, '#ffffff');
    ellipse(ctx, GIANT_X, 452, 132, 34, s.body);
  },
  mushroom(ctx, s) {
    rrect(ctx, 226, 300, 144, 168, 44, s.belly);              // stem
    ellipse(ctx, GIANT_X, 212, 196, 128, s.body);             // cap
    rrect(ctx, 102, 206, 392, 34, 17, s.body);
    circle(ctx, 206, 158, 34, '#ffffff');
    circle(ctx, 356, 128, 26, '#ffffff');
    circle(ctx, 428, 196, 20, '#ffffff');
    circle(ctx, 282, 104, 18, '#ffffff');
    arc(ctx, GIANT_X, 330, 30, 0.25, Math.PI - 0.25, s.dark, 9);
    ellipse(ctx, 206, 420, 40, 22, s.belly, 0.5);
    ellipse(ctx, 390, 420, 40, 22, s.belly, -0.5);
  },
  penguin(ctx, s) {
    ellipse(ctx, 146, 330, 40, 108, s.body, 0.4);             // flippers
    ellipse(ctx, 450, 330, 40, 108, s.body, -0.4);
    ellipse(ctx, GIANT_X, 300, 150, 178, s.body);             // body
    ellipse(ctx, GIANT_X, 336, 102, 132, s.belly);            // belly
    tri(ctx, 272, 240, 324, 240, 298, 276, s.accent);         // beak
    circle(ctx, 208, 262, 22, '#ffb3c7');
    circle(ctx, 388, 262, 22, '#ffb3c7');
    ellipse(ctx, 244, 476, 42, 14, s.accent);
    ellipse(ctx, 352, 476, 42, 14, s.accent);
  },
  dragon(ctx, s) {
    ellipse(ctx, 140, 250, 86, 128, s.accent, 0.6);           // wings
    ellipse(ctx, 456, 250, 86, 128, s.accent, -0.6);
    tri(ctx, 206, 150, 226, 58, 272, 132, s.belly);           // horns
    tri(ctx, 390, 150, 370, 58, 324, 132, s.belly);
    ellipse(ctx, GIANT_X, 330, 140, 142, s.body);             // body
    ellipse(ctx, GIANT_X, 372, 88, 96, s.belly);
    circle(ctx, GIANT_X, 208, 104, s.body);                   // head
    ellipse(ctx, GIANT_X, 258, 62, 40, s.belly);              // snout
    circle(ctx, 276, 248, 8, s.dark);
    circle(ctx, 320, 248, 8, s.dark);
    tri(ctx, 262, 286, 282, 286, 272, 314, '#ffffff');        // fang
    tri(ctx, 314, 286, 334, 286, 324, 314, '#ffffff');
  },
  cactus(ctx, s) {
    rrect(ctx, 118, 252, 52, 128, 26, s.body);                // arms
    rrect(ctx, 118, 252, 96, 48, 24, s.body);
    rrect(ctx, 426, 216, 52, 128, 26, s.body);
    rrect(ctx, 382, 296, 96, 48, 24, s.body);
    rrect(ctx, 216, 96, 164, 376, 82, s.body);                // column
    rrect(ctx, 252, 120, 20, 330, 10, s.belly);
    rrect(ctx, 324, 120, 20, 330, 10, s.belly);
    arc(ctx, GIANT_X, 268, 34, 0.25, Math.PI - 0.25, s.dark, 9);
    circle(ctx, 238, 262, 20, s.accent);
    circle(ctx, 358, 262, 20, s.accent);
  },
  peacock(ctx, s) {
    for (let i = 0; i < 9; i++) {                             // tail fan
      const a = Math.PI * (0.08 + i * 0.105);
      const x = GIANT_X + Math.cos(a) * -210;
      const y = 430 - Math.sin(a) * 300;
      ellipse(ctx, x, y, 52, 88, '#0e7a6e', a - Math.PI / 2);
      circle(ctx, x, y - 34, 24, s.accent);
      circle(ctx, x, y - 34, 13, s.body);
    }
    ellipse(ctx, GIANT_X, 356, 92, 112, s.body);              // body
    ellipse(ctx, GIANT_X, 386, 58, 76, s.belly);
    circle(ctx, GIANT_X, 222, 62, s.body);                    // head
    tri(ctx, 278, 252, 318, 252, 298, 284, s.accent);         // beak
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(GIANT_X, 168);
      ctx.lineTo(GIANT_X + i * 34, 112);
      ctx.strokeStyle = s.body; ctx.lineWidth = 7; ctx.stroke();
      circle(ctx, GIANT_X + i * 34, 106, 13, s.accent);
    }
  },
};

// The shared face: eyes, accessory and belly medallion, drawn last so
// feature lies always sit on top of the giant's own art.
function paintFace(ctx, scene, features) {
  const eyeY = 206;
  for (const side of [-1, 1]) {
    const x = GIANT_X + side * 40;
    if (features.eyes === 'wink' && side === 1) {
      arc(ctx, x, eyeY, 20, Math.PI * 1.1, Math.PI * 1.9, scene.dark, 9);
    } else if (features.eyes === 'sleepy') {
      arc(ctx, x, eyeY - 6, 20, Math.PI * 0.15, Math.PI * 0.85, scene.dark, 9);
    } else {
      circle(ctx, x, eyeY, 25, '#ffffff');
      circle(ctx, x, eyeY + 2, 12, scene.dark);
      circle(ctx, x + 5, eyeY - 4, 4.5, '#ffffff');
    }
  }
  // Belly medallion: the accent-colour lie.
  circle(ctx, GIANT_X, 348, 32, ACCENT_COLORS[features.accent]);
  arc(ctx, GIANT_X, 348, 32, 0, Math.PI * 2, 'rgba(0,0,0,0.25)', 5);
  star(ctx, GIANT_X, 348, 17, '#ffffff');
  paintAccessory(ctx, scene, features.accessory);
}

function paintAccessory(ctx, scene, accessory) {
  const x = GIANT_X;
  if (accessory === 'hat') {
    rrect(ctx, x - 62, 96, 124, 18, 9, scene.dark);
    rrect(ctx, x - 42, 34, 84, 66, 12, scene.dark);
    rrect(ctx, x - 42, 78, 84, 16, 6, scene.accent);
  } else if (accessory === 'bow') {
    tri(ctx, x, 92, x - 64, 56, x - 64, 128, '#ff3355');
    tri(ctx, x, 92, x + 64, 56, x + 64, 128, '#ff3355');
    circle(ctx, x, 92, 17, '#ffd23f');
  } else if (accessory === 'crown') {
    tri(ctx, x - 58, 108, x - 58, 48, x - 28, 84, '#ffd23f');
    tri(ctx, x - 30, 108, x, 38, x + 30, 108, '#ffd23f');
    tri(ctx, x + 58, 108, x + 58, 48, x + 28, 84, '#ffd23f');
    rrect(ctx, x - 58, 96, 116, 20, 8, '#ffb400');
    circle(ctx, x, 88, 10, '#ff3355');
  } else if (accessory === 'starclip') {
    star(ctx, x + 52, 84, 36, '#ffd23f');
    star(ctx, x + 52, 84, 19, '#ff8a00');
  }
}

// ---- twenty-four big props ----------------------------------------------
// Each prop is one bold silhouette, 60-78px across, tinted from the
// accent wheel so a recolour lie is unmissable.

const PROPS = {
  sun(ctx, r, tint) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      tri(ctx, Math.cos(a - 0.16) * r * 0.72, Math.sin(a - 0.16) * r * 0.72,
        Math.cos(a) * r * 1.18, Math.sin(a) * r * 1.18,
        Math.cos(a + 0.16) * r * 0.72, Math.sin(a + 0.16) * r * 0.72, tint);
    }
    circle(ctx, 0, 0, r * 0.72, tint);
    circle(ctx, 0, 0, r * 0.5, '#fff3c4');
  },
  moon(ctx, r, tint) {
    // A crescent drawn as one path, so it never erases the sky.
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, Math.PI * 0.32, Math.PI * 1.68);
    ctx.arc(r * 0.48, -r * 0.1, r * 0.78, Math.PI * 1.55, Math.PI * 0.45, true);
    ctx.closePath();
    ctx.fillStyle = tint; ctx.fill();
    star(ctx, r * 0.72, -r * 0.62, r * 0.3, '#ffffff');
  },
  cloud(ctx, r) {
    ellipse(ctx, -r * 0.45, r * 0.18, r * 0.55, r * 0.38, '#ffffff');
    ellipse(ctx, r * 0.4, r * 0.2, r * 0.6, r * 0.4, '#ffffff');
    ellipse(ctx, 0, -r * 0.18, r * 0.62, r * 0.5, '#ffffff');
  },
  star(ctx, r, tint) { star(ctx, 0, 0, r, tint); star(ctx, 0, 0, r * 0.45, '#ffffff'); },
  pine(ctx, r, tint) {
    rrect(ctx, -r * 0.12, r * 0.4, r * 0.24, r * 0.55, 4, '#8a4b12');
    tri(ctx, -r * 0.8, r * 0.5, r * 0.8, r * 0.5, 0, -r * 0.35, tint);
    tri(ctx, -r * 0.62, r * 0.05, r * 0.62, r * 0.05, 0, -r * 0.95, tint);
  },
  flower(ctx, r, tint) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      circle(ctx, Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.42, tint);
    }
    circle(ctx, 0, 0, r * 0.4, '#ffd23f');
  },
  bird(ctx, r, tint) {
    ellipse(ctx, 0, 0, r * 0.85, r * 0.58, tint, -0.2);
    circle(ctx, r * 0.62, -r * 0.42, r * 0.42, tint);
    tri(ctx, r * 0.95, -r * 0.5, r * 1.35, -r * 0.32, r * 0.95, -r * 0.18, '#ff8a00');
    ellipse(ctx, -r * 0.1, -r * 0.05, r * 0.5, r * 0.3, 'rgba(255,255,255,0.55)', -0.4);
    circle(ctx, r * 0.72, -r * 0.5, r * 0.1, '#101d42');
  },
  mushroom(ctx, r, tint) {
    rrect(ctx, -r * 0.34, 0, r * 0.68, r * 0.8, r * 0.2, '#fff3e0');
    ellipse(ctx, 0, -r * 0.12, r * 0.95, r * 0.62, tint);
    circle(ctx, -r * 0.4, -r * 0.3, r * 0.18, '#ffffff');
    circle(ctx, r * 0.34, -r * 0.44, r * 0.14, '#ffffff');
  },
  wave(ctx, r, tint) {
    arc(ctx, 0, r * 0.5, r * 0.95, Math.PI, Math.PI * 2, tint, r * 0.42);
    arc(ctx, 0, r * 0.5, r * 0.55, Math.PI, Math.PI * 2, '#ffffff', r * 0.2);
  },
  shell(ctx, r, tint) {
    ellipse(ctx, 0, 0, r * 0.85, r * 0.7, tint);
    for (let i = -2; i <= 2; i++) arc(ctx, i * r * 0.3, r * 0.55, r * 0.62, Math.PI * 1.15, Math.PI * 1.85, 'rgba(255,255,255,0.7)', 5);
  },
  starfish(ctx, r, tint) { star(ctx, 0, 0, r, tint); circle(ctx, 0, 0, r * 0.22, '#ffffff'); },
  bubble(ctx, r, tint) {
    arc(ctx, 0, 0, r * 0.85, 0, Math.PI * 2, tint, 7);
    circle(ctx, -r * 0.32, -r * 0.36, r * 0.2, 'rgba(255,255,255,0.85)');
  },
  boat(ctx, r, tint) {
    tri(ctx, -r, r * 0.25, r, r * 0.25, r * 0.62, r * 0.85, '#8a4b12');
    tri(ctx, -r, r * 0.25, -r * 0.62, r * 0.85, r * 0.62, r * 0.85, '#8a4b12');
    rrect(ctx, -4, -r * 0.95, 8, r * 1.2, 4, '#6b3608');
    tri(ctx, 6, -r * 0.95, 6, r * 0.15, r * 0.85, r * 0.15, tint);
    tri(ctx, -6, -r * 0.8, -6, r * 0.15, -r * 0.72, r * 0.15, '#ffffff');
  },
  planet(ctx, r, tint) {
    circle(ctx, 0, 0, r * 0.66, tint);
    ellipse(ctx, 0, r * 0.12, r * 1.15, r * 0.3, 'rgba(255,210,63,0.9)', -0.22);
    circle(ctx, -r * 0.24, -r * 0.2, r * 0.16, 'rgba(255,255,255,0.6)');
  },
  comet(ctx, r, tint) {
    tri(ctx, -r * 1.2, -r * 0.9, r * 0.3, -r * 0.15, -r * 0.5, r * 0.75, tint);
    circle(ctx, r * 0.42, r * 0.1, r * 0.52, '#ffffff');
    circle(ctx, r * 0.42, r * 0.1, r * 0.34, tint);
  },
  satellite(ctx, r, tint) {
    rrect(ctx, -r * 0.34, -r * 0.34, r * 0.68, r * 0.68, 8, tint);
    rrect(ctx, -r * 1.25, -r * 0.3, r * 0.78, r * 0.6, 6, '#2e9bff');
    rrect(ctx, r * 0.47, -r * 0.3, r * 0.78, r * 0.6, 6, '#2e9bff');
    circle(ctx, 0, 0, r * 0.16, '#ffffff');
  },
  firefly(ctx, r, tint) {
    circle(ctx, 0, 0, r * 0.85, 'rgba(255,233,168,0.35)');
    ellipse(ctx, 0, r * 0.15, r * 0.42, r * 0.55, tint);
    ellipse(ctx, -r * 0.45, -r * 0.3, r * 0.45, r * 0.22, 'rgba(255,255,255,0.8)', -0.6);
    ellipse(ctx, r * 0.45, -r * 0.3, r * 0.45, r * 0.22, 'rgba(255,255,255,0.8)', 0.6);
  },
  bee(ctx, r, tint) {
    ellipse(ctx, 0, r * 0.1, r * 0.8, r * 0.6, '#ffd23f');
    rrect(ctx, -r * 0.42, -r * 0.42, r * 0.3, r * 1.0, 8, '#101d42');
    rrect(ctx, r * 0.18, -r * 0.48, r * 0.3, r * 1.12, 8, '#101d42');
    ellipse(ctx, -r * 0.2, -r * 0.62, r * 0.5, r * 0.26, 'rgba(255,255,255,0.85)', -0.4);
    circle(ctx, r * 0.55, -r * 0.05, r * 0.1, '#101d42');
    void tint;
  },
  butterfly(ctx, r, tint) {
    ellipse(ctx, -r * 0.55, -r * 0.35, r * 0.55, r * 0.42, tint, -0.6);
    ellipse(ctx, r * 0.55, -r * 0.35, r * 0.55, r * 0.42, tint, 0.6);
    ellipse(ctx, -r * 0.5, r * 0.42, r * 0.45, r * 0.34, tint, 0.6);
    ellipse(ctx, r * 0.5, r * 0.42, r * 0.45, r * 0.34, tint, -0.6);
    rrect(ctx, -r * 0.11, -r * 0.7, r * 0.22, r * 1.4, r * 0.11, '#101d42');
  },
  palm(ctx, r, tint) {
    arc(ctx, -r * 0.3, r * 0.9, r * 1.15, Math.PI * 1.25, Math.PI * 1.62, '#8a4b12', r * 0.24);
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * (0.95 + i * 0.28);
      ellipse(ctx, Math.cos(a) * r * 0.72, -r * 0.55 + Math.sin(a) * r * 0.4, r * 0.62, r * 0.2, tint, a + 0.5);
    }
    circle(ctx, -r * 0.12, -r * 0.42, r * 0.17, '#8a4b12');
    circle(ctx, r * 0.16, -r * 0.36, r * 0.17, '#8a4b12');
  },
  kite(ctx, r, tint) {
    tri(ctx, 0, -r, r * 0.72, 0, 0, r * 0.3, tint);
    tri(ctx, 0, -r, -r * 0.72, 0, 0, r * 0.3, '#ffd23f');
    tri(ctx, 0, r * 0.3, r * 0.72, 0, 0, r * 1.05, tint);
    tri(ctx, 0, r * 0.3, -r * 0.72, 0, 0, r * 1.05, '#2e9bff');
  },
  house(ctx, r, tint) {
    rrect(ctx, -r * 0.68, -r * 0.05, r * 1.36, r * 0.95, 6, '#fff3e0');
    tri(ctx, -r * 0.88, -r * 0.02, r * 0.88, -r * 0.02, 0, -r * 0.95, tint);
    rrect(ctx, -r * 0.2, r * 0.28, r * 0.4, r * 0.62, 5, '#8a4b12');
    rrect(ctx, r * 0.3, r * 0.18, r * 0.32, r * 0.32, 4, '#ffd23f');
  },
  gear(ctx, r, tint) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      rrect(ctx, Math.cos(a) * r * 0.78 - r * 0.17, Math.sin(a) * r * 0.78 - r * 0.17, r * 0.34, r * 0.34, 5, tint);
    }
    circle(ctx, 0, 0, r * 0.72, tint);
    circle(ctx, 0, 0, r * 0.34, '#101d42');
  },
  bolt(ctx, r, tint) {
    ctx.beginPath();
    ctx.moveTo(r * 0.28, -r); ctx.lineTo(-r * 0.52, r * 0.18); ctx.lineTo(-r * 0.02, r * 0.18);
    ctx.lineTo(-r * 0.28, r); ctx.lineTo(r * 0.52, -r * 0.18); ctx.lineTo(r * 0.02, -r * 0.18);
    ctx.closePath(); ctx.fillStyle = tint; ctx.fill();
  },
  lilypad(ctx, r, tint) {
    ellipse(ctx, 0, 0, r, r * 0.55, tint);
    tri(ctx, 0, 0, r * 0.95, -r * 0.42, r * 0.95, r * 0.3, 'rgba(0,0,0,0)');
    circle(ctx, -r * 0.34, -r * 0.14, r * 0.24, '#ff5d8f');
    circle(ctx, -r * 0.34, -r * 0.14, r * 0.11, '#ffd23f');
  },
  rock(ctx, r, tint) {
    ctx.beginPath();
    ctx.moveTo(-r, r * 0.62); ctx.lineTo(-r * 0.55, -r * 0.42); ctx.lineTo(r * 0.1, -r * 0.78);
    ctx.lineTo(r * 0.82, -r * 0.2); ctx.lineTo(r, r * 0.62); ctx.closePath();
    ctx.fillStyle = tint; ctx.fill();
    tri(ctx, -r * 0.55, -r * 0.42, r * 0.1, -r * 0.78, r * 0.05, r * 0.62, 'rgba(255,255,255,0.35)');
  },
  coral(ctx, r, tint) {
    arc(ctx, 0, r * 0.85, r * 0.95, Math.PI * 1.15, Math.PI * 1.85, tint, r * 0.3);
    arc(ctx, -r * 0.55, r * 0.6, r * 0.55, Math.PI * 1.1, Math.PI * 1.9, tint, r * 0.24);
    arc(ctx, r * 0.55, r * 0.6, r * 0.55, Math.PI * 1.1, Math.PI * 1.9, tint, r * 0.24);
    circle(ctx, 0, -r * 0.55, r * 0.17, '#ffffff');
  },
  iceberg(ctx, r, tint) {
    tri(ctx, -r, r * 0.55, -r * 0.3, -r * 0.85, r * 0.28, r * 0.55, tint);
    tri(ctx, -r * 0.1, r * 0.55, r * 0.45, -r * 0.45, r, r * 0.55, '#bfe3ff');
    rrect(ctx, -r, r * 0.5, r * 2, r * 0.22, 8, '#ffffff');
  },
  snowball(ctx, r) {
    circle(ctx, 0, r * 0.28, r * 0.72, '#ffffff');
    circle(ctx, 0, -r * 0.52, r * 0.48, '#ffffff');
    circle(ctx, -r * 0.16, -r * 0.6, r * 0.08, '#101d42');
    circle(ctx, r * 0.16, -r * 0.6, r * 0.08, '#101d42');
    tri(ctx, 0, -r * 0.46, r * 0.5, -r * 0.38, 0, -r * 0.3, '#ff8a00');
  },
  castle(ctx, r, tint) {
    rrect(ctx, -r * 0.8, -r * 0.25, r * 1.6, r * 1.1, 6, tint);
    rrect(ctx, -r * 0.95, -r * 0.75, r * 0.5, r * 1.6, 6, tint);
    rrect(ctx, r * 0.45, -r * 0.75, r * 0.5, r * 1.6, 6, tint);
    tri(ctx, -r * 1.02, -r * 0.72, -r * 0.38, -r * 0.72, -r * 0.7, -r * 1.25, '#ff3355');
    tri(ctx, r * 0.38, -r * 0.72, r * 1.02, -r * 0.72, r * 0.7, -r * 1.25, '#ff3355');
    rrect(ctx, -r * 0.2, r * 0.3, r * 0.4, r * 0.55, r * 0.18, '#101d42');
  },
  skull(ctx, r) {
    ellipse(ctx, 0, -r * 0.12, r * 0.78, r * 0.7, '#fff8e7');
    rrect(ctx, -r * 0.42, r * 0.34, r * 0.84, r * 0.44, 8, '#fff8e7');
    circle(ctx, -r * 0.32, -r * 0.16, r * 0.22, '#101d42');
    circle(ctx, r * 0.32, -r * 0.16, r * 0.22, '#101d42');
    tri(ctx, 0, r * 0.02, -r * 0.13, r * 0.3, r * 0.13, r * 0.3, '#101d42');
  },
};

export const PROP_KINDS = Object.keys(PROPS);

// ---- the dense world behind every giant ---------------------------------
// One layered backdrop per world kind, seeded only by the giant's name
// so the true picture and the lying picture share it pixel for pixel:
// the backdrop can never become an eighth difference. Everything is
// muted (alpha over the scene palette) so the giant and the sixteen
// big props stay the brightest shapes in the frame.

const WORLD = {
  whale: 'sea', octopus: 'sea', turtle: 'sea', penguin: 'sea',
  rocket: 'space', robot: 'space',
};

function seeded(name) {
  let h = 2166136261;
  for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h ^= h >>> 13;
    return ((h >>> 0) % 10000) / 10000;
  };
}

function alpha(ctx, value, draw) {
  ctx.save();
  ctx.globalAlpha = value;
  draw();
  ctx.restore();
}

function paintLand(ctx, scene, rnd) {
  // Low sun glow and rays behind the giant's head.
  alpha(ctx, 0.16, () => circle(ctx, 298, 210, 238, scene.accent));
  alpha(ctx, 0.07, () => {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      tri(ctx, 298, 210, 298 + Math.cos(a) * 430, 210 + Math.sin(a) * 430,
        298 + Math.cos(a + 0.13) * 430, 210 + Math.sin(a + 0.13) * 430, '#ffffff');
    }
  });
  // Distant mountain range with pale caps.
  alpha(ctx, 0.5, () => {
    ctx.beginPath(); ctx.moveTo(0, 428);
    const peaks = [[0, 428], [70, 318], [138, 392], [212, 300], [292, 398],
      [368, 312], [448, 396], [520, 322], [596, 402], [596, 428]];
    for (const [x, y] of peaks) ctx.lineTo(x, y);
    ctx.closePath(); ctx.fillStyle = scene.dark; ctx.fill();
  });
  alpha(ctx, 0.75, () => {
    for (const [x, y] of [[70, 318], [212, 300], [368, 312], [520, 322]]) {
      tri(ctx, x - 20, y + 30, x + 20, y + 30, x, y, '#ffffff');
    }
  });
  // A village row of lit windows along the horizon.
  for (let x = -8; x < 596; x += 52 + rnd() * 26) {
    const w = 40 + rnd() * 22;
    const h = 42 + rnd() * 38;
    alpha(ctx, 0.55, () => rrect(ctx, x, 466 - h, w, h, 3, scene.dark));
    alpha(ctx, 0.8, () => tri(ctx, x - 5, 466 - h, x + w + 5, 466 - h, x + w / 2, 466 - h - 24, scene.dark));
    for (let wy = 466 - h + 12; wy < 452; wy += 17) {
      for (let wx = x + 8; wx < x + w - 8; wx += 15) {
        if (rnd() < 0.45) continue;
        alpha(ctx, 0.9, () => rrect(ctx, wx, wy, 7, 9, 2, '#ffd98a'));
      }
    }
  }
  // Pine rows and a fence in front of the village.
  for (let x = 6; x < 596; x += 34 + rnd() * 20) {
    const h = 44 + rnd() * 34;
    alpha(ctx, 0.65, () => {
      tri(ctx, x - 15, 472, x + 15, 472, x, 472 - h, scene.dark);
      tri(ctx, x - 11, 472 - h * 0.42, x + 11, 472 - h * 0.42, x, 472 - h * 1.18, scene.dark);
    });
  }
  alpha(ctx, 0.55, () => {
    rrect(ctx, 0, 456, 596, 5, 2, '#5b3a1a');
    rrect(ctx, 0, 468, 596, 5, 2, '#5b3a1a');
    for (let x = 10; x < 596; x += 42) rrect(ctx, x, 448, 7, 30, 3, '#6b4423');
  });
  // Birds, grass tufts, stones and flower dots on the ground.
  alpha(ctx, 0.7, () => {
    for (let i = 0; i < 9; i++) {
      const x = 30 + rnd() * 536; const y = 36 + rnd() * 130; const r = 7 + rnd() * 6;
      arc(ctx, x - r, y, r, Math.PI * 1.15, Math.PI * 1.85, scene.dark, 3);
      arc(ctx, x + r, y, r, Math.PI * 1.15, Math.PI * 1.85, scene.dark, 3);
    }
  });
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 596; const y = 468 + rnd() * 30;
    if (rnd() < 0.5) alpha(ctx, 0.8, () => circle(ctx, x, y, 2.6, '#ffffff'));
    else alpha(ctx, 0.65, () => arc(ctx, x, y + 4, 6, Math.PI * 1.1, Math.PI * 1.9, scene.dark, 2.5));
  }
}

function paintSea(ctx, scene, rnd) {
  // Light shafts falling through the water.
  alpha(ctx, 0.1, () => {
    for (let i = 0; i < 6; i++) {
      const x = i * 112 - 40;
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + 52, 0); ctx.lineTo(x + 150, 500); ctx.lineTo(x + 60, 500);
      ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
    }
  });
  // Distant reef silhouettes and kelp forests at both edges.
  alpha(ctx, 0.45, () => {
    ellipse(ctx, 70, 486, 190, 120, scene.dark);
    ellipse(ctx, 540, 492, 210, 132, scene.dark);
    ellipse(ctx, 300, 530, 260, 90, scene.dark);
  });
  for (const side of [0, 1]) {
    for (let i = 0; i < 7; i++) {
      const x = side ? 596 - 18 - i * 17 - rnd() * 8 : 18 + i * 17 + rnd() * 8;
      const h = 150 + rnd() * 190;
      alpha(ctx, 0.55, () => arc(ctx, x, 500 - h / 2, h / 2, Math.PI * 0.62, Math.PI * 1.38, scene.dark, 9));
      alpha(ctx, 0.8, () => circle(ctx, x + (side ? -14 : 14), 500 - h, 7, scene.accent));
    }
  }
  // Small fish shoals and rising bubble columns.
  alpha(ctx, 0.5, () => {
    for (let i = 0; i < 26; i++) {
      const x = 24 + rnd() * 548; const y = 40 + rnd() * 300; const r = 6 + rnd() * 7;
      ellipse(ctx, x, y, r, r * 0.45, '#ffffff');
      tri(ctx, x - r, y, x - r * 1.7, y - r * 0.5, x - r * 1.7, y + r * 0.5, '#ffffff');
    }
  });
  for (let i = 0; i < 46; i++) {
    alpha(ctx, 0.55, () => arc(ctx, rnd() * 596, rnd() * 470, 2.5 + rnd() * 5, 0, Math.PI * 2, '#ffffff', 2));
  }
  // Layered wave lines and a speckled seabed.
  for (let row = 0; row < 4; row++) {
    alpha(ctx, 0.28, () => {
      for (let x = -20; x < 616; x += 64) {
        arc(ctx, x + (row % 2) * 32, 392 + row * 30, 34, Math.PI * 1.08, Math.PI * 1.92, '#ffffff', 5);
      }
    });
  }
  for (let i = 0; i < 80; i++) {
    alpha(ctx, 0.7, () => circle(ctx, rnd() * 596, 470 + rnd() * 28, 2.4, rnd() < 0.4 ? scene.accent : '#ffffff'));
  }
}

function paintSpace(ctx, scene, rnd) {
  // Nebula washes, a dense starfield and dotted orbits.
  alpha(ctx, 0.14, () => {
    ellipse(ctx, 110, 110, 190, 92, scene.accent, -0.4);
    ellipse(ctx, 500, 180, 170, 110, '#7dd3fc', 0.5);
    ellipse(ctx, 320, 420, 240, 90, scene.accent, 0.2);
  });
  for (let i = 0; i < 170; i++) {
    const r = rnd() < 0.12 ? 3 : 1.6;
    alpha(ctx, 0.45 + rnd() * 0.55, () => circle(ctx, rnd() * 596, rnd() * 452, r, '#ffffff'));
  }
  alpha(ctx, 0.5, () => {
    arc(ctx, 298, 250, 252, Math.PI * 0.95, Math.PI * 1.75, '#ffffff', 2.5);
    arc(ctx, 298, 250, 252, Math.PI * -0.05, Math.PI * 0.55, '#ffffff', 2.5);
  });
  // Distant ringed planet and moons in the corners.
  alpha(ctx, 0.85, () => {
    circle(ctx, 84, 84, 34, scene.accent);
    ellipse(ctx, 84, 92, 62, 15, 'rgba(255,210,63,0.85)', -0.22);
    circle(ctx, 516, 66, 20, '#e8f6ff');
    circle(ctx, 508, 60, 5, '#b9c8e8');
    circle(ctx, 540, 150, 11, '#ffe9a8');
  });
  // Cratered ground, antenna and telescope silhouettes.
  alpha(ctx, 0.5, () => {
    ellipse(ctx, 90, 484, 64, 14, scene.dark);
    ellipse(ctx, 300, 492, 92, 16, scene.dark);
    ellipse(ctx, 512, 482, 70, 13, scene.dark);
  });
  alpha(ctx, 0.75, () => {
    rrect(ctx, 44, 356, 7, 112, 3, scene.dark);
    arc(ctx, 48, 348, 30, Math.PI * 0.7, Math.PI * 1.7, '#ffffff', 6);
    tri(ctx, 492, 468, 516, 398, 540, 468, scene.dark);
    rrect(ctx, 498, 372, 58, 17, 8, '#ffffff');
  });
  for (let i = 0; i < 60; i++) {
    alpha(ctx, 0.65, () => circle(ctx, rnd() * 596, 468 + rnd() * 30, 2.2, '#ffffff'));
  }
}

function paintBackdrop(ctx, scene) {
  const rnd = seeded(scene.giant);
  const kind = WORLD[scene.giant] ?? 'land';
  if (kind === 'sea') paintSea(ctx, scene, rnd);
  else if (kind === 'space') paintSpace(ctx, scene, rnd);
  else paintLand(ctx, scene, rnd);
  // Foreground corner foliage or rock, framing the picture.
  for (const side of [0, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = side ? 596 - rnd() * 74 : rnd() * 74;
      const y = 500 - rnd() * 58;
      alpha(ctx, 0.5, () => circle(ctx, x, y, 15 + rnd() * 20, scene.dark));
    }
  }
  // Vignette so the edges fall back and the centre glows.
  const vig = ctx.createRadialGradient(298, 240, 210, 298, 250, 470);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 596, 500);
}

// Paint one whole picture (sky, dense world, ground, props, giant,
// face, gold frame) into a panel whose top-left corner is already
// translated to (0, 0).
export function paintPicture(ctx, scene, picture) {
  const grad = ctx.createLinearGradient(0, 0, 0, 500);
  grad.addColorStop(0, scene.sky);
  grad.addColorStop(1, scene.hill);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 596, 500);
  ellipse(ctx, 110, 512, 320, 92, scene.hill);
  ellipse(ctx, 500, 520, 330, 104, scene.ground);
  ctx.fillStyle = scene.ground;
  ctx.fillRect(0, 466, 596, 34);
  paintBackdrop(ctx, scene);

  for (const prop of picture.props) {
    if (prop.gone) continue;
    ctx.save();
    ctx.translate(prop.x, prop.y);
    if (prop.flip) ctx.scale(-1, 1);
    PROPS[prop.kind](ctx, prop.r, ACCENT_COLORS[prop.tint]);
    ctx.restore();
  }

  GIANTS[scene.giant](ctx, scene);
  paintFace(ctx, scene, picture.features);

  // Gold inner frame with corner studs, like a hung painting.
  ctx.beginPath(); ctx.roundRect(11, 11, 574, 478, 16);
  ctx.strokeStyle = 'rgba(255,210,63,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  for (const [x, y] of [[11, 11], [585, 11], [11, 489], [585, 489]]) {
    circle(ctx, x, y, 6, '#ffd23f');
  }
}
