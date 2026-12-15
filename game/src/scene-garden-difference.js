// Scene 2 — Garden Tea Party: 8 differences between the twin pictures.
import { circle, cloud, rect, roundRect, tri, line, tree, flower, text } from './draw-helpers.js';

export const gardenScene = {
  name: 'Garden Tea Party',
  icon: '🫖',
  differences: [
    { x: 84, y: 66, r: 34, label: 'the sun grew sunglasses' },
    { x: 452, y: 118, r: 34, label: 'an apple turned gold' },
    { x: 278, y: 252, r: 32, label: 'the teapot changed colour' },
    { x: 150, y: 332, r: 32, label: 'the cat lost its bow' },
    { x: 392, y: 214, r: 28, label: 'a butterfly appeared' },
    { x: 210, y: 150, r: 28, label: 'a birdhouse door changed' },
    { x: 498, y: 348, r: 30, label: 'a sunflower vanished' },
    { x: 338, y: 300, r: 26, label: 'a cupcake cherry vanished' },
  ],
  drawPicture(ctx, changed) {
    const sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#aee7ff'); sky.addColorStop(1, '#fff6d8');
    rect(ctx, 0, 0, 560, 420, sky);
    circle(ctx, 84, 66, 34, '#ffd93d'); // difference 1: sunglasses
    if (changed) {
      roundRect(ctx, 52, 54, 28, 16, 7, '#26324a');
      roundRect(ctx, 88, 54, 28, 16, 7, '#26324a');
      line(ctx, 80, 60, 88, 60, '#26324a', 4);
    } else {
      circle(ctx, 72, 60, 4, '#26324a'); circle(ctx, 96, 60, 4, '#26324a');
      ctx.beginPath(); ctx.arc(84, 72, 12, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.strokeStyle = '#26324a'; ctx.lineWidth = 3; ctx.stroke();
    }
    cloud(ctx, 250, 58, 0.9); cloud(ctx, 470, 52, 0.7);
    rect(ctx, 0, 252, 560, 168, '#7bc96f');
    rect(ctx, 0, 252, 560, 16, '#5da653');
    // fence
    for (let x = 8; x < 560; x += 42) {
      rect(ctx, x, 196, 16, 66, '#f4e3c1');
      tri(ctx, x, 198, x + 8, 182, x + 16, 198, '#f4e3c1');
    }
    rect(ctx, 0, 214, 560, 9, '#e5cf9f'); rect(ctx, 0, 240, 560, 9, '#e5cf9f');
    // apple tree (difference 2)
    tree(ctx, 462, 262, 1.7, '#3a9d4e');
    for (const [ax, ay] of [[420, 150], [486, 138], [452, 196], [500, 186], [428, 206]]) {
      circle(ctx, ax, ay, 10, '#e63946');
    }
    circle(ctx, 452, 118, 11, changed ? '#ffb703' : '#e63946');
    // birdhouse (difference 6)
    line(ctx, 210, 262, 210, 176, '#7a4a21', 7);
    rect(ctx, 186, 122, 48, 54, '#ffafcc');
    tri(ctx, 180, 124, 210, 96, 240, 124, '#c75146');
    circle(ctx, 210, 150, 11, changed ? '#4361ee' : '#5a3d2b');
    circle(ctx, 210, 132, 6, '#5a3d2b');
    // tea table
    rect(ctx, 196, 282, 190, 14, '#ffffff');
    rect(ctx, 216, 296, 12, 58, '#8a8d93'); rect(ctx, 354, 296, 12, 58, '#8a8d93');
    tri(ctx, 196, 296, 386, 296, 372, 330, 210, 330, '#ffd6e0');
    // teapot (difference 3)
    circle(ctx, 278, 252, 27, changed ? '#4361ee' : '#ff70a6');
    tri(ctx, 252, 246, 228, 232, 254, 262, changed ? '#4361ee' : '#ff70a6');
    ctx.beginPath(); ctx.arc(306, 250, 15, -1.1, 1.1);
    ctx.strokeStyle = changed ? '#4361ee' : '#ff70a6'; ctx.lineWidth = 7; ctx.stroke();
    circle(ctx, 278, 224, 7, '#ffd93d');
    circle(ctx, 268, 246, 5, '#ffffff'); circle(ctx, 290, 258, 5, '#ffffff');
    // cups + cupcake (difference 8)
    roundRect(ctx, 214, 262, 30, 20, 5, '#aee7ff');
    roundRect(ctx, 322, 262, 30, 20, 5, '#c8f7c5');
    tri(ctx, 330, 282, 352, 282, 347, 300, 335, 300, '#e0a458');
    circle(ctx, 341, 274, 13, '#fff0f6');
    if (!changed) circle(ctx, 341, 260, 7, '#e63946');
    // cat with bow (difference 4)
    circle(ctx, 150, 332, 30, '#f4a259');
    tri(ctx, 128, 312, 122, 288, 146, 304, '#f4a259');
    tri(ctx, 172, 312, 178, 288, 154, 304, '#f4a259');
    circle(ctx, 139, 330, 4, '#26324a'); circle(ctx, 161, 330, 4, '#26324a');
    tri(ctx, 146, 340, 154, 340, 150, 346, '#e63946');
    line(ctx, 112, 340, 132, 342, '#26324a', 2); line(ctx, 188, 340, 168, 342, '#26324a', 2);
    if (!changed) {
      tri(ctx, 150, 300, 132, 290, 132, 310, '#4361ee');
      tri(ctx, 150, 300, 168, 290, 168, 310, '#4361ee');
      circle(ctx, 150, 300, 6, '#ffd93d');
    }
    ctx.beginPath(); ctx.arc(186, 352, 24, -0.4, 1.8);
    ctx.strokeStyle = '#f4a259'; ctx.lineWidth = 10; ctx.stroke();
    // butterfly (difference 5)
    if (changed) {
      circle(ctx, 380, 206, 13, '#b388ff'); circle(ctx, 404, 206, 13, '#b388ff');
      circle(ctx, 384, 224, 10, '#ffafcc'); circle(ctx, 400, 224, 10, '#ffafcc');
      rect(ctx, 389, 198, 6, 34, '#26324a');
    } else {
      flower(ctx, 392, 228, '#ff70a6');
      line(ctx, 392, 234, 392, 258, '#2e8b57', 4);
    }
    // flowers + sunflower (difference 7)
    flower(ctx, 52, 368, '#ff70a6'); flower(ctx, 96, 392, '#b388ff');
    flower(ctx, 430, 386, '#ff9770'); flower(ctx, 262, 392, '#70d6ff');
    if (!changed) {
      line(ctx, 498, 392, 498, 348, '#2e8b57', 6);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        circle(ctx, 498 + Math.cos(a) * 17, 336 + Math.sin(a) * 17, 9, '#ffd93d');
      }
      circle(ctx, 498, 336, 13, '#7a4a21');
    } else {
      flower(ctx, 498, 386, '#ff70a6');
    }
    roundRect(ctx, 14, 386, 178, 24, 12, 'rgba(38,50,74,0.75)');
    text(ctx, '🫖 Garden Tea Party', 103, 403, 14, '#ffffff');
  },
};
