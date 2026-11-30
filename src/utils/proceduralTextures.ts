import * as THREE from 'three';

/**
 * Generates a high-detail procedural Iris Stroma texture (collarette, radial fibers, limbal ring).
 */
export function createIrisTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2;

  // Base radial gradient (amber-hazel inner collarette -> deep teal-blue stroma -> dark limbus)
  const bg = ctx.createRadialGradient(cx, cy, maxR * 0.22, cx, cy, maxR);
  bg.addColorStop(0.0, '#6b4c2a');
  bg.addColorStop(0.28, '#3b7a8c');
  bg.addColorStop(0.68, '#1e4d6b');
  bg.addColorStop(0.9, '#0f273a');
  bg.addColorStop(1.0, '#091521');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Radial iris stroma fibers & crypts
  for (let i = 0; i < 420; i++) {
    const angle = (i / 420) * Math.PI * 2 + (Math.random() - 0.5) * 0.02;
    const rStart = maxR * (0.24 + Math.random() * 0.06);
    const rEnd = maxR * (0.85 + Math.random() * 0.1);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rStart, cy + Math.sin(angle) * rStart);
    const midAngle = angle + (Math.random() - 0.5) * 0.06;
    const rMid = (rStart + rEnd) * 0.5;
    ctx.quadraticCurveTo(
      cx + Math.cos(midAngle) * rMid,
      cy + Math.sin(midAngle) * rMid,
      cx + Math.cos(angle) * rEnd,
      cy + Math.sin(angle) * rEnd
    );
    ctx.strokeStyle =
      i % 3 === 0
        ? 'rgba(147, 210, 230, 0.22)'
        : i % 5 === 0
          ? 'rgba(217, 160, 91, 0.18)'
          : 'rgba(15, 35, 55, 0.32)';
    ctx.lineWidth = 0.8 + Math.random() * 1.4;
    ctx.stroke();
  }

  // Collarette ring
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.42, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(235, 190, 120, 0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an ivory-white Sclera texture with subtle episcleral vessels.
 */
export function createScleraTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#edf1f5';
  ctx.fillRect(0, 0, w, h);

  // Subtle collagen mottling
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(210, 220, 232, ${0.05 + Math.random() * 0.06})`;
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 10 + Math.random() * 25, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine episcleral blood vessels
  for (let v = 0; v < 26; v++) {
    let x = Math.random() * w;
    let y = 30 + Math.random() * (h - 60);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (Math.random() - 0.5) * 40;
      y += (Math.random() - 0.5) * 28;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(205, 70, 85, 0.22)';
    ctx.lineWidth = 0.7 + Math.random() * 0.8;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a realistic Retinal Fundus texture with Optic Disc, Macula/Fovea,
 * vascular arcades, and optional pathology overlays (Diabetic Retinopathy / AMD).
 */
export function createRetinaTexture(mode: 'normal' | 'diabetic' | 'amd' = 'normal'): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm fundus orange-red gradient
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.55);
  grad.addColorStop(0, '#c84b28');
  grad.addColorStop(0.55, '#a8361c');
  grad.addColorStop(1, '#731e10');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Macula & Fovea (posterior pole area)
  const macX = w * 0.52;
  const macY = h * 0.5;
  const macGrad = ctx.createRadialGradient(macX, macY, 4, macX, macY, 48);
  macGrad.addColorStop(0, 'rgba(95, 22, 12, 0.85)');
  macGrad.addColorStop(0.45, 'rgba(165, 65, 25, 0.45)');
  macGrad.addColorStop(1, 'rgba(165, 65, 25, 0)');
  ctx.fillStyle = macGrad;
  ctx.beginPath();
  ctx.arc(macX, macY, 48, 0, Math.PI * 2);
  ctx.fill();

  // Optic Disc (slightly nasal to macula)
  const discX = w * 0.43;
  const discY = h * 0.5;
  const discGrad = ctx.createRadialGradient(discX, discY, 4, discX, discY, 26);
  discGrad.addColorStop(0, '#fff4cc');
  discGrad.addColorStop(0.5, '#f6c978');
  discGrad.addColorStop(1, 'rgba(235, 130, 70, 0)');
  ctx.fillStyle = discGrad;
  ctx.beginPath();
  ctx.arc(discX, discY, 26, 0, Math.PI * 2);
  ctx.fill();

  // Retinal vascular arcades radiating from Optic Disc
  const drawVessel = (
    startX: number,
    startY: number,
    angle: number,
    length: number,
    width: number,
    isVein: boolean,
    depth = 0
  ) => {
    if (depth > 3 || width < 0.6) return;
    const steps = 6;
    const segLen = length / steps;
    let cx = startX;
    let cy = startY;
    let curAngle = angle;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let i = 0; i < steps; i++) {
      curAngle += (Math.random() - 0.5) * 0.35;
      cx += Math.cos(curAngle) * segLen;
      cy += Math.sin(curAngle) * segLen;
      ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = isVein ? 'rgba(105, 14, 18, 0.85)' : 'rgba(195, 28, 28, 0.8)';
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Branching
    if (depth < 3) {
      drawVessel(cx, cy, curAngle + 0.42, length * 0.68, width * 0.62, isVein, depth + 1);
      drawVessel(cx, cy, curAngle - 0.42, length * 0.65, width * 0.6, isVein, depth + 1);
    }
  };

  // Superior & Inferior Temporal / Nasal Arcades
  const arcadeAngles = [-0.95, -0.45, 0.45, 0.95, -2.35, -2.8, 2.35, 2.8];
  arcadeAngles.forEach((a, idx) => {
    drawVessel(discX, discY, a, 125, 3.2, idx % 2 === 0, 0);
  });

  if (mode === 'diabetic') {
    // Dot-blot hemorrhages & microaneurysms
    for (let i = 0; i < 65; i++) {
      const rx = w * (0.28 + Math.random() * 0.44);
      const ry = h * (0.22 + Math.random() * 0.56);
      ctx.fillStyle = 'rgba(110, 5, 10, 0.88)';
      ctx.beginPath();
      ctx.arc(rx, ry, 1.8 + Math.random() * 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Hard exudates & cotton-wool spots
    for (let i = 0; i < 28; i++) {
      const rx = w * (0.35 + Math.random() * 0.32);
      const ry = h * (0.3 + Math.random() * 0.4);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 250, 220, 0.72)' : 'rgba(250, 215, 70, 0.85)';
      ctx.beginPath();
      ctx.arc(rx, ry, 2 + Math.random() * 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (mode === 'amd') {
    // Macular Drusen deposits & subretinal hemorrhage
    for (let i = 0; i < 42; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 38;
      ctx.fillStyle = 'rgba(253, 224, 71, 0.9)';
      ctx.beginPath();
      ctx.arc(macX + Math.cos(angle) * dist, macY + Math.sin(angle) * dist, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
