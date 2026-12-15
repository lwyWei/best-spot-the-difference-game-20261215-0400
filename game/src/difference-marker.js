// Ring markers drawn on BOTH pictures for every difference found.
export function drawFoundMarker(ctx, difference, pulse = 0) {
  const r = difference.r + Math.sin(pulse) * 2;
  ctx.beginPath(); ctx.arc(difference.x, difference.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; ctx.stroke();
  ctx.beginPath(); ctx.arc(difference.x, difference.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#e63946'; ctx.lineWidth = 4.5; ctx.stroke();
  // check badge at the top of the ring
  ctx.beginPath(); ctx.arc(difference.x, difference.y - r, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#1e7d46'; ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.font = 'bold 13px Verdana, sans-serif';
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff';
  ctx.fillText('✓', difference.x, difference.y - r + 5);
}

export function drawHintMarker(ctx, difference, pulse = 0) {
  const r = difference.r + 14 + Math.sin(pulse * 2) * 5;
  ctx.beginPath(); ctx.arc(difference.x, difference.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 5;
  ctx.setLineDash([10, 7]); ctx.stroke(); ctx.setLineDash([]);
  ctx.font = 'bold 26px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('💡', difference.x, difference.y - r - 6);
}

export function drawMistakeMarker(ctx, x, y, rawAge) {
  const age = Math.min(1, Math.max(0, rawAge));
  const s = 16 + age * 10;
  ctx.strokeStyle = `rgba(230,57,70,${Math.max(0, 1 - age)})`;
  ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
}

export function drawMagnifier(ctx, x, y) {
  ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 18, y + 18); ctx.lineTo(x + 34, y + 34);
  ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#e63946'; ctx.fill();
}
