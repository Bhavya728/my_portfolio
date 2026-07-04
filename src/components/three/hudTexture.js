import * as THREE from 'three';

/**
 * Procedurally draws a holographic HUD panel frame onto a 2D canvas and returns
 * a THREE.CanvasTexture. Sharing one texture across every card keeps the scene
 * cheap. Transparent interior + glowing edges = perfect bloom fodder.
 */
export function makeHudFrameTexture(color = '#3be0ff') {
  const size = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const m = 26; // margin
  const cut = 46; // clipped-corner size
  const w = size;
  const h = size;

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;

  // Octagonal (clipped-corner) outer frame.
  ctx.beginPath();
  ctx.moveTo(m + cut, m);
  ctx.lineTo(w - m - cut, m);
  ctx.lineTo(w - m, m + cut);
  ctx.lineTo(w - m, h - m - cut);
  ctx.lineTo(w - m - cut, h - m);
  ctx.lineTo(m + cut, h - m);
  ctx.lineTo(m, h - m - cut);
  ctx.lineTo(m, m + cut);
  ctx.closePath();
  ctx.stroke();

  // Header divider bar.
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(m + 8, m + 66);
  ctx.lineTo(w - m - 8, m + 66);
  ctx.stroke();

  // Header "solid" block on the left.
  ctx.globalAlpha = 0.9;
  ctx.fillRect(m + 10, m + 18, 120, 30);
  ctx.globalAlpha = 1;

  // Corner L-brackets (accent).
  ctx.lineWidth = 5;
  const bracket = 40;
  const drawBracket = (x, y, dx, dy) => {
    ctx.beginPath();
    ctx.moveTo(x + dx * bracket, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * bracket);
    ctx.stroke();
  };
  drawBracket(m + 6, m + 6, 1, 1);
  drawBracket(w - m - 6, m + 6, -1, 1);
  drawBracket(m + 6, h - m - 6, 1, -1);
  drawBracket(w - m - 6, h - m - 6, -1, -1);

  // Tick marks down the right edge (data read-out feel).
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const y = m + 90 + i * ((h - m * 2 - 110) / 13);
    const len = i % 3 === 0 ? 22 : 11;
    ctx.globalAlpha = i % 3 === 0 ? 0.9 : 0.4;
    ctx.beginPath();
    ctx.moveTo(w - m - 6, y);
    ctx.lineTo(w - m - 6 - len, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Bottom-left status dashes.
  for (let i = 0; i < 8; i++) {
    ctx.globalAlpha = i < 5 ? 0.9 : 0.25;
    ctx.fillRect(m + 12 + i * 16, h - m - 26, 10, 8);
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial sprite for glowing particles. */
export function makeGlowSprite(color = '#3be0ff') {
  const size = 64;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, color);
  g.addColorStop(0.25, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(cv);
  tex.needsUpdate = true;
  return tex;
}
