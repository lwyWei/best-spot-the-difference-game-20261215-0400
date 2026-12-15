// Scene 4 — Snowy Cabin: 8 differences between the twin pictures.
import { circle, rect, roundRect, tri, line, star, text } from './draw-helpers.js';

function pine(ctx, x, y, s) {
  rect(ctx, x - 5 * s, y - 22 * s, 10 * s, 24 * s, '#5a3d2b');
  tri(ctx, x - 34 * s, y - 18 * s, x, y - 78 * s, x + 34 * s, y - 18 * s, '#1e6b52');
  tri(ctx, x - 26 * s, y - 52 * s, x, y - 104 * s, x + 26 * s, y - 52 * s, '#27805f');
  tri(ctx, x - 13 * s, y - 86 * s, x, y - 104 * s, x + 13 * s, y - 86 * s, '#ffffff');
}

export const cabinScene = {
  name: 'Snowy Cabin',
  icon: '❄️',
  differences: [
    { x: 88, y: 62, r: 32, label: 'the moon changed shape' },
    { x: 330, y: 108, r: 32, label: 'the chimney smoke vanished' },
    { x: 252, y: 262, r: 28, label: 'a cabin window went dark' },
    { x: 452, y: 318, r: 34, label: 'the snowman scarf changed' },
    { x: 128, y: 348, r: 30, label: 'the sled changed colour' },
    { x: 486, y: 190, r: 30, label: 'a star appeared on the pine' },
    { x: 356, y: 300, r: 26, label: 'the wreath bow vanished' },
    { x: 196, y: 128, r: 26, label: 'an owl appeared' },
  ],
  drawPicture(ctx, changed) {
    const sky = ctx.createLinearGradient(0, 0, 0, 300);
    sky.addColorStop(0, '#27407c'); sky.addColorStop(1, '#9fc7e8');
    rect(ctx, 0, 0, 560, 420, sky);
    for (const [sx, sy] of [[160, 36], [260, 58], [420, 34], [520, 90], [40, 150], [380, 120]]) {
      star(ctx, sx, sy, 6, '#ffffff');
    }
    // moon (difference 1)
    circle(ctx, 88, 62, 29, '#f7ead7');
    if (!changed) circle(ctx, 104, 52, 25, '#2c4884');
    else { circle(ctx, 78, 54, 6, '#e3d3b8'); circle(ctx, 98, 76, 5, '#e3d3b8'); }
    // mountains + snow ground
    tri(ctx, -20, 300, 130, 170, 280, 300, '#dbeafe');
    tri(ctx, 300, 300, 460, 185, 580, 300, '#c9def5');
    rect(ctx, 0, 296, 560, 124, '#f4f9ff');
    ctx.beginPath(); ctx.ellipse(120, 330, 170, 34, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e6f1fd'; ctx.fill();
    pine(ctx, 52, 316, 1); pine(ctx, 486, 300, 1.25); pine(ctx, 532, 322, 0.9);
    if (changed) star(ctx, 486, 172, 15, '#ffd93d'); // difference 6
    // owl on a branch (difference 8)
    line(ctx, 150, 148, 240, 136, '#5a3d2b', 7);
    if (changed) {
      circle(ctx, 196, 122, 19, '#8a5a33');
      circle(ctx, 188, 118, 7, '#ffffff'); circle(ctx, 204, 118, 7, '#ffffff');
      circle(ctx, 188, 118, 3, '#26324a'); circle(ctx, 204, 118, 3, '#26324a');
      tri(ctx, 192, 126, 200, 126, 196, 132, '#ffb703');
    } else {
      circle(ctx, 196, 128, 8, '#ffffff');
    }
    // cabin
    rect(ctx, 196, 232, 190, 112, '#8a5a33');
    for (let y = 248; y < 344; y += 18) line(ctx, 196, y, 386, y, '#6f4525', 3);
    tri(ctx, 178, 238, 291, 158, 404, 238, '#5a3d2b');
    tri(ctx, 178, 238, 291, 158, 404, 238, 'rgba(255,255,255,0.0)');
    line(ctx, 190, 230, 291, 162, '#ffffff', 12);
    line(ctx, 392, 230, 291, 162, '#ffffff', 12);
    // chimney + smoke (difference 2)
    rect(ctx, 330, 150, 30, 52, '#9d6b4f');
    rect(ctx, 324, 142, 42, 12, '#ffffff');
    if (!changed) {
      circle(ctx, 345, 124, 13, 'rgba(255,255,255,0.9)');
      circle(ctx, 360, 102, 17, 'rgba(255,255,255,0.75)');
      circle(ctx, 380, 78, 21, 'rgba(255,255,255,0.55)');
    }
    // door, wreath (difference 7), windows (difference 3)
    rect(ctx, 332, 272, 44, 72, '#4361ee');
    circle(ctx, 366, 310, 4, '#ffd93d');
    ctx.beginPath(); ctx.arc(354, 292, 14, 0, Math.PI * 2);
    ctx.strokeStyle = '#1e7d46'; ctx.lineWidth = 8; ctx.stroke();
    if (!changed) {
      tri(ctx, 354, 306, 340, 296, 340, 316, '#e63946');
      tri(ctx, 354, 306, 368, 296, 368, 316, '#e63946');
    }
    rect(ctx, 220, 252, 42, 42, changed ? '#33415c' : '#ffe66d');
    rect(ctx, 220, 252, 42, 42, 'rgba(0,0,0,0)');
    line(ctx, 241, 252, 241, 294, '#5a3d2b', 4); line(ctx, 220, 273, 262, 273, '#5a3d2b', 4);
    rect(ctx, 220, 248, 42, 8, '#ffffff');
    // snowman (difference 4)
    circle(ctx, 452, 356, 34, '#ffffff');
    circle(ctx, 452, 306, 25, '#ffffff');
    circle(ctx, 452, 268, 18, '#ffffff');
    circle(ctx, 445, 264, 3, '#26324a'); circle(ctx, 459, 264, 3, '#26324a');
    tri(ctx, 452, 268, 452, 274, 476, 271, '#ff8c42');
    rect(ctx, 432, 244, 40, 8, '#26324a'); rect(ctx, 440, 218, 24, 28, '#26324a');
    rect(ctx, 430, 282, 44, 13, changed ? '#4361ee' : '#e63946');
    rect(ctx, 462, 292, 12, 34, changed ? '#4361ee' : '#e63946');
    circle(ctx, 452, 312, 4, '#26324a'); circle(ctx, 452, 330, 4, '#26324a');
    line(ctx, 430, 306, 396, 284, '#5a3d2b', 5);
    line(ctx, 474, 306, 506, 288, '#5a3d2b', 5);
    // sled (difference 5)
    const sled = changed ? '#4361ee' : '#e63946';
    roundRect(ctx, 84, 336, 92, 14, 7, sled);
    line(ctx, 92, 364, 184, 364, '#8a8d93', 5);
    line(ctx, 100, 350, 100, 364, '#8a8d93', 4);
    line(ctx, 164, 350, 164, 364, '#8a8d93', 4);
    ctx.beginPath(); ctx.arc(190, 356, 10, -1.4, 1.2);
    ctx.strokeStyle = '#8a8d93'; ctx.lineWidth = 5; ctx.stroke();
    roundRect(ctx, 108, 316, 44, 22, 6, '#ffd166');
    line(ctx, 130, 316, 130, 338, '#e63946', 5);
    // falling snow
    for (let i = 0; i < 26; i++) {
      circle(ctx, (i * 67) % 560, (i * 43) % 300, 3, 'rgba(255,255,255,0.85)');
    }
    roundRect(ctx, 14, 386, 158, 24, 12, 'rgba(39,64,124,0.8)');
    text(ctx, '❄️ Snowy Cabin', 93, 403, 14, '#ffffff');
  },
};
