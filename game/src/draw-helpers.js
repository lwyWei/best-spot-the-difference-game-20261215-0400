// Small canvas painting helpers shared by every scene picture.
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
export function ring(ctx, x, y, r, stroke, width = 4) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke();
}
export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}
export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill; ctx.fill();
}
export function tri(ctx, ...args) {
  const fill = args[args.length - 1];
  const pts = args.slice(0, -1);
  ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
export function text(ctx, str, x, y, size, fill, align = 'center') {
  ctx.font = `bold ${size}px Verdana, sans-serif`;
  ctx.textAlign = align; ctx.fillStyle = fill; ctx.fillText(str, x, y);
}
export function cloud(ctx, x, y, s, fill = '#ffffff') {
  circle(ctx, x, y, 22 * s, fill);
  circle(ctx, x + 26 * s, y + 4 * s, 17 * s, fill);
  circle(ctx, x - 26 * s, y + 5 * s, 16 * s, fill);
  rect(ctx, x - 34 * s, y, 70 * s, 16 * s, fill);
}
export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function tree(ctx, x, y, s, leaf = '#2e8b57', trunk = '#7a4a21') {
  rect(ctx, x - 5 * s, y - 34 * s, 10 * s, 36 * s, trunk);
  circle(ctx, x, y - 58 * s, 30 * s, leaf);
  circle(ctx, x - 24 * s, y - 40 * s, 20 * s, leaf);
  circle(ctx, x + 24 * s, y - 40 * s, 20 * s, leaf);
}
export function flower(ctx, x, y, petal) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, petal);
  }
  circle(ctx, x, y, 5, '#ffd93d');
}
export function bird(ctx, x, y, s, stroke = '#33415c') {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.5 * s; ctx.stroke();
}
