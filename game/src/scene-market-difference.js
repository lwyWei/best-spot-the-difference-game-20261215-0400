// Scene 3 — Night Market: 8 differences between the twin pictures.
import { circle, rect, roundRect, tri, line, star, text } from './draw-helpers.js';

function lantern(ctx, x, y, color) {
  line(ctx, x, y - 26, x, y - 12, '#ffd166', 2);
  ctx.beginPath(); ctx.ellipse(x, y, 15, 19, 0, 0, Math.PI * 2);
  ctx.fillStyle = color; ctx.fill();
  rect(ctx, x - 8, y - 22, 16, 6, '#7a4a21');
  line(ctx, x, y + 19, x, y + 32, '#ffd166', 3);
}
function stall(ctx, x, awning, sign) {
  rect(ctx, x, 238, 150, 116, '#5a3d2b');
  rect(ctx, x + 10, 268, 130, 62, '#3d2b1f');
  for (let i = 0; i < 5; i++) {
    tri(ctx, x - 8 + i * 34, 238, x + 9 + i * 34, 206, x + 26 + i * 34, 238,
      i % 2 ? '#ffffff' : awning);
  }
  roundRect(ctx, x + 28, 246, 94, 20, 8, '#ffd166');
  text(ctx, sign, x + 75, 261, 14, '#5a3d2b');
}

export const marketScene = {
  name: 'Night Market',
  icon: '🏮',
  differences: [
    { x: 486, y: 64, r: 34, label: 'the moon turned full' },
    { x: 120, y: 92, r: 28, label: 'a lantern changed colour' },
    { x: 280, y: 150, r: 30, label: 'a star vanished' },
    { x: 96, y: 300, r: 32, label: 'the noodle bowl lost its egg' },
    { x: 452, y: 306, r: 32, label: 'a balloon changed colour' },
    { x: 280, y: 330, r: 32, label: 'the cat changed colour' },
    { x: 452, y: 254, r: 28, label: 'the toy sign changed' },
    { x: 196, y: 386, r: 26, label: 'a paper boat appeared' },
  ],
  drawPicture(ctx, changed) {
    const sky = ctx.createLinearGradient(0, 0, 0, 420);
    sky.addColorStop(0, '#141b3d'); sky.addColorStop(0.65, '#3b2d63'); sky.addColorStop(1, '#6d3b5e');
    rect(ctx, 0, 0, 560, 420, sky);
    for (const [sx, sy] of [[40, 40], [170, 30], [330, 52], [410, 34], [80, 150], [520, 150], [230, 110]]) {
      star(ctx, sx, sy, 6, '#fff3b0');
    }
    if (!changed) star(ctx, 280, 150, 13, '#ffd93d'); // difference 3
    // moon (difference 1)
    circle(ctx, 486, 64, 30, '#f7ead7');
    if (!changed) circle(ctx, 502, 54, 26, '#1d2450');
    else { circle(ctx, 476, 56, 6, '#e3d3b8'); circle(ctx, 496, 78, 5, '#e3d3b8'); }
    // string lights
    ctx.beginPath(); ctx.moveTo(0, 66); ctx.quadraticCurveTo(280, 140, 560, 60);
    ctx.strokeStyle = 'rgba(255,209,102,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    const bulbColors = ['#ff70a6', '#ffd93d', '#70d6ff', '#95e06c', '#ff9770'];
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const bx = t * 560, by = 66 + Math.sin(t * Math.PI) * 38 - t * 6;
      circle(ctx, bx, by + 8, 6, bulbColors[i % 5]);
    }
    lantern(ctx, 120, 92, changed ? '#70d6ff' : '#e63946'); // difference 2
    lantern(ctx, 210, 118, '#ff9770');
    lantern(ctx, 360, 112, '#ffd93d');
    // stalls
    stall(ctx, 28, '#e63946', 'NOODLES');
    stall(ctx, 382, '#4361ee', changed ? 'GAMES' : 'TOYS'); // difference 7
    // noodle bowl (difference 4)
    ctx.beginPath(); ctx.arc(96, 306, 34, 0, Math.PI);
    ctx.fillStyle = '#f1faee'; ctx.fill();
    rect(ctx, 62, 300, 68, 8, '#e63946');
    circle(ctx, 84, 296, 12, '#ffe5b4'); circle(ctx, 108, 294, 12, '#ffe5b4');
    if (!changed) { circle(ctx, 96, 292, 10, '#ffffff'); circle(ctx, 96, 292, 5, '#ffb703'); }
    line(ctx, 116, 292, 140, 262, '#7a4a21', 4); line(ctx, 126, 296, 148, 268, '#7a4a21', 4);
    // jars on noodle stall
    roundRect(ctx, 136, 292, 22, 34, 5, '#95e06c');
    roundRect(ctx, 42, 292, 22, 34, 5, '#ffafcc');
    // balloons at toy stall (difference 5)
    line(ctx, 452, 352, 436, 318, '#ffffff', 2);
    line(ctx, 452, 352, 452, 322, '#ffffff', 2);
    line(ctx, 452, 352, 470, 318, '#ffffff', 2);
    circle(ctx, 436, 300, 19, '#ff70a6');
    circle(ctx, 470, 300, 19, '#70d6ff');
    circle(ctx, 452, 306, 20, changed ? '#95e06c' : '#ffd93d');
    // toy boxes
    rect(ctx, 398, 316, 34, 30, '#ff9770'); rect(ctx, 492, 316, 34, 30, '#b388ff');
    star(ctx, 415, 331, 10, '#ffffff'); star(ctx, 509, 331, 10, '#ffffff');
    // ground + cat (difference 6)
    rect(ctx, 0, 354, 560, 66, '#2c2140');
    for (let i = 0; i < 8; i++) rect(ctx, 20 + i * 70, 392, 40, 6, 'rgba(255,255,255,0.14)');
    const catColor = changed ? '#f4a259' : '#9d9db5';
    circle(ctx, 280, 330, 27, catColor);
    tri(ctx, 260, 312, 254, 290, 276, 304, catColor);
    tri(ctx, 300, 312, 306, 290, 284, 304, catColor);
    circle(ctx, 270, 328, 4, '#141b3d'); circle(ctx, 290, 328, 4, '#141b3d');
    tri(ctx, 276, 338, 284, 338, 280, 343, '#e63946');
    ctx.beginPath(); ctx.arc(314, 350, 22, -0.4, 1.8);
    ctx.strokeStyle = catColor; ctx.lineWidth = 9; ctx.stroke();
    // paper boat (difference 8)
    if (changed) {
      tri(ctx, 196, 362, 196, 392, 222, 392, '#ffffff');
      tri(ctx, 196, 362, 196, 392, 172, 392, '#ffe5ec');
      tri(ctx, 168, 392, 226, 392, 212, 404, 182, 404, '#ffd166');
    } else {
      circle(ctx, 196, 390, 10, 'rgba(255,255,255,0.18)');
    }
    roundRect(ctx, 14, 386, 158, 24, 12, 'rgba(20,27,61,0.8)');
    text(ctx, '🏮 Night Market', 93, 403, 14, '#ffffff');
  },
};
