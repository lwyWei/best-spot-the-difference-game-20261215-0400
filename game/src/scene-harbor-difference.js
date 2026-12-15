// Scene 1 — Harbor Dawn: two near-identical harbor pictures, 7 differences.
import { circle, cloud, rect, roundRect, tri, line, bird, text } from './draw-helpers.js';

export const harborScene = {
  name: 'Harbor Dawn',
  icon: '⚓',
  differences: [
    { x: 478, y: 58, r: 34, label: 'the sun changed colour' },
    { x: 128, y: 62, r: 36, label: 'a cloud vanished' },
    { x: 96, y: 196, r: 30, label: 'the lighthouse stripe changed' },
    { x: 322, y: 268, r: 38, label: 'the big sail changed colour' },
    { x: 452, y: 352, r: 28, label: 'the red buoy vanished' },
    { x: 196, y: 286, r: 28, label: 'a cottage window lit up' },
    { x: 96, y: 108, r: 26, label: 'the lighthouse flag changed' },
  ],
  drawPicture(ctx, changed) {
    const sky = ctx.createLinearGradient(0, 0, 0, 300);
    sky.addColorStop(0, '#7ec8e3'); sky.addColorStop(1, '#fdeec9');
    rect(ctx, 0, 0, 560, 420, sky);
    // sun (difference 1)
    circle(ctx, 478, 58, 30, changed ? '#ff8c42' : '#ffd93d');
    circle(ctx, 478, 58, 38, 'rgba(255,217,61,0.25)');
    if (!changed) cloud(ctx, 128, 62, 1); // difference 2
    cloud(ctx, 300, 48, 0.8);
    cloud(ctx, 420, 110, 0.65);
    bird(ctx, 220, 96, 1); bird(ctx, 262, 78, 0.8); bird(ctx, 368, 140, 0.9);
    // distant hills
    tri(ctx, 0, 300, 150, 210, 300, 300, '#8fb996');
    tri(ctx, 240, 300, 420, 225, 560, 300, '#7aa982');
    // sea
    rect(ctx, 0, 300, 560, 120, '#2a7fbf');
    for (let i = 0; i < 14; i++) {
      const wx = 18 + (i * 41) % 530, wy = 318 + ((i * 29) % 84);
      line(ctx, wx, wy, wx + 24, wy, 'rgba(255,255,255,0.55)', 3);
    }
    // lighthouse on rocks
    tri(ctx, 30, 320, 96, 268, 162, 320, '#6b705c');
    rect(ctx, 76, 150, 40, 128, '#ffffff');
    rect(ctx, 76, 176, 40, 22, changed ? '#2a9d8f' : '#e63946'); // difference 3
    rect(ctx, 76, 222, 40, 22, '#e63946');
    rect(ctx, 70, 132, 52, 20, '#33415c');
    circle(ctx, 96, 142, 8, '#ffe66d');
    tri(ctx, 66, 132, 96, 104, 126, 132, '#e63946');
    line(ctx, 96, 104, 96, 84, '#33415c', 3);
    tri(ctx, 96, 84, 96, 100, 122, 92, changed ? '#4361ee' : '#ffd93d'); // difference 7
    rect(ctx, 88, 246, 16, 32, '#5a3d2b');
    // cottages
    for (const [hx, wall, roof] of [[168, '#fff3d6', '#c75146'], [232, '#d8f3dc', '#4361ee']]) {
      rect(ctx, hx, 262, 54, 42, wall);
      tri(ctx, hx - 5, 264, hx + 27, 232, hx + 59, 264, roof);
      rect(ctx, hx + 20, 282, 14, 22, '#5a3d2b');
    }
    rect(ctx, 178, 272, 13, 13, changed ? '#ffe66d' : '#9db8c8'); // difference 6
    rect(ctx, 242, 272, 13, 13, '#9db8c8');
    // sailboat
    tri(ctx, 322, 196, 322, 300, 378, 300, changed ? '#ff70a6' : '#ffffff'); // difference 4
    tri(ctx, 314, 216, 314, 300, 272, 300, '#ffe5ec');
    line(ctx, 318, 190, 318, 308, '#5a3d2b', 5);
    tri(ctx, 318, 190, 318, 206, 344, 198, '#e63946');
    ctx.beginPath();
    ctx.moveTo(262, 306); ctx.lineTo(388, 306); ctx.lineTo(362, 336); ctx.lineTo(286, 336);
    ctx.closePath(); ctx.fillStyle = '#9c6644'; ctx.fill();
    text(ctx, 'SS TWIN', 325, 326, 13, '#ffffff');
    // small boat + buoy (difference 5)
    tri(ctx, 430, 330, 500, 330, 482, 350, 446, 350, '#4361ee');
    if (!changed) {
      circle(ctx, 452, 352, 13, '#e63946');
      rect(ctx, 440, 348, 24, 7, '#ffffff');
      circle(ctx, 452, 336, 5, '#ffd93d');
    }
    circle(ctx, 120, 372, 7, '#ffd93d'); circle(ctx, 210, 388, 6, '#ff70a6');
    roundRect(ctx, 14, 386, 150, 24, 12, 'rgba(27,42,74,0.75)');
    text(ctx, '⚓ Harbor Dawn', 89, 403, 14, '#ffffff');
  },
};
