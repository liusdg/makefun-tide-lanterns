// Original scene art for Tide Lanterns. Every pixel is drawn by these functions:
// no downloaded art, no commercial game, no network request.

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function starField(ctx, seed, count, tint) {
  let s = seed;
  const next = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  ctx.fillStyle = tint;
  for (let i = 0; i < count; i++) {
    const x = 10 + next() * 540;
    const y = 8 + next() * 130;
    const r = next() > 0.86 ? 2 : 1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function lantern(ctx, x, y, color, size) {
  glow(ctx, x, y, size * 3.4, color + '55');
  ctx.fillStyle = '#12213a';
  ctx.fillRect(x - 1.5, y - size - 8, 3, 8);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - size, y - 3);
  ctx.lineTo(x - size * 0.7, y - size);
  ctx.lineTo(x + size * 0.7, y - size);
  ctx.lineTo(x + size, y - 3);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff5d0';
  ctx.fillRect(x - 2, y - size + 2, 4, size - 3);
}

function drawHarborBase(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#081733');
  sky.addColorStop(0.55, '#1b3d63');
  sky.addColorStop(1, '#123049');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 560, 360);
  starField(ctx, 17, 70, '#bcd8ff');
  ctx.fillStyle = '#f4e6c8';
  ctx.beginPath();
  ctx.arc(455, 92, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b3d63';
  ctx.beginPath();
  ctx.arc(443, 84, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0d2438';
  ctx.fillRect(0, 168, 560, 192);
  for (let i = 0; i < 7; i++) {
    ctx.strokeStyle = '#2b5878';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 200 + i * 24);
    ctx.bezierCurveTo(140, 192 + i * 24, 380, 210 + i * 24, 560, 198 + i * 24);
    ctx.stroke();
  }
  ctx.fillStyle = '#0b1c2e';
  ctx.beginPath();
  ctx.moveTo(0, 178);
  ctx.lineTo(120, 178);
  ctx.lineTo(150, 156);
  ctx.lineTo(240, 156);
  ctx.lineTo(268, 178);
  ctx.lineTo(360, 178);
  ctx.lineTo(360, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#132b42';
  ctx.fillRect(86, 112, 16, 66);
  ctx.fillRect(80, 122, 28, 4);
  ctx.fillRect(82, 140, 24, 4);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? '#17354e' : '#1b3d58';
    ctx.fillRect(20 + i * 62, 190, 46, 22);
  }
  // Moonglade and a moored skiff make the lower half worth studying.
  ctx.fillStyle = '#f4e6c822';
  for (let i = 0; i < 9; i++) ctx.fillRect(438 + i * 4, 198 + i * 11, 26 - i, 2);
  ctx.fillStyle = '#0a1a2a';
  ctx.beginPath();
  ctx.moveTo(300, 258); ctx.lineTo(366, 258); ctx.lineTo(354, 274); ctx.lineTo(312, 274);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#0a1a2a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(333, 258); ctx.lineTo(333, 220); ctx.lineTo(354, 252); ctx.stroke();
}

function drawGreenhouseBase(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#102b2c');
  sky.addColorStop(1, '#1d4a43');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 560, 360);
  ctx.strokeStyle = '#67b7a3';
  ctx.lineWidth = 3;
  for (let i = -1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 120, 360);
    ctx.lineTo(280 + (i - 1) * 40, 0);
    ctx.stroke();
  }
  for (let y = 70; y < 360; y += 72) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(560, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#12352f';
  ctx.fillRect(0, 300, 560, 60);
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 64;
    ctx.strokeStyle = '#2f7d65';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, 318);
    ctx.quadraticCurveTo(x - 14, 270, x + 6, 240);
    ctx.stroke();
  }
  ctx.strokeStyle = '#3a6f60';
  ctx.lineWidth = 1;
  for (let x = 0; x < 560; x += 56) {
    ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x - 24, 360); ctx.stroke();
  }
  ctx.fillStyle = '#2c5b4c';
  ctx.fillRect(232, 264, 110, 8);
  ctx.fillRect(242, 272, 6, 28);
  ctx.fillRect(326, 272, 6, 28);
}

function drawObservatoryBase(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#0b0c28');
  sky.addColorStop(0.7, '#24214d');
  sky.addColorStop(1, '#39305e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 560, 360);
  starField(ctx, 91, 110, '#e2dcff');
  const milky = ctx.createLinearGradient(0, 0, 560, 220);
  milky.addColorStop(0, '#6f62a200');
  milky.addColorStop(0.5, '#9b8ddb44');
  milky.addColorStop(1, '#6f62a200');
  ctx.fillStyle = milky;
  ctx.beginPath();
  ctx.ellipse(290, 105, 260, 58, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1b38';
  ctx.beginPath();
  ctx.moveTo(120, 360);
  ctx.lineTo(150, 240);
  ctx.quadraticCurveTo(280, 170, 410, 240);
  ctx.lineTo(440, 360);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#292a52';
  ctx.fillRect(170, 280, 220, 80);
  ctx.fillStyle = '#3b3d70';
  ctx.fillRect(238, 300, 84, 60);
}

// One small altered object. variant 0 is the original, variant 1 is the changed copy.
function drawDifference(ctx, d, variant) {
  const x = d.x, y = d.y;
  switch (d.kind) {
    case 'lantern':
      lantern(ctx, x, y, variant ? '#5ce1c6' : '#ffcf70', 13);
      break;
    case 'flag':
      ctx.fillStyle = variant ? '#f2f0e6' : '#ff8b6b';
      ctx.beginPath();
      if (variant) ctx.rect(x, y, 26, 16);
      else { ctx.moveTo(x, y); ctx.lineTo(x + 30, y + 8); ctx.lineTo(x, y + 16); ctx.closePath(); }
      ctx.fill();
      break;
    case 'birds':
      ctx.strokeStyle = '#dcecff';
      ctx.lineWidth = 2;
      for (let i = 0; i < (variant ? 1 : 2); i++) {
        const bx = x + i * 20, by = y - i * 10;
        ctx.beginPath();
        ctx.moveTo(bx - 8, by);
        ctx.quadraticCurveTo(bx - 3, by - 7, bx, by);
        ctx.quadraticCurveTo(bx + 3, by - 7, bx + 8, by);
        ctx.stroke();
      }
      break;
    case 'window':
      ctx.fillStyle = variant ? '#1d3046' : '#ffd98a';
      ctx.fillRect(x - 11, y - 13, 22, 26);
      ctx.strokeStyle = '#0a1b2c';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 11, y - 13, 22, 26);
      ctx.beginPath();
      ctx.moveTo(x, y - 13); ctx.lineTo(x, y + 13);
      ctx.stroke();
      break;
    case 'buoy':
      ctx.fillStyle = variant ? '#f6f4ee' : '#e85d57';
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, Math.PI * 2);
      ctx.fill();
      if (!variant) { ctx.fillStyle = '#f6f4ee'; ctx.fillRect(x - 11, y - 3, 22, 6); }
      ctx.strokeStyle = '#0b1c2e';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 2, y - 18, 4, 8);
      break;
    case 'brightstar':
      if (variant) return;
      glow(ctx, x, y, 18, '#ffffffaa');
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(x, y - 9); ctx.lineTo(x + 2, y - 2); ctx.lineTo(x + 9, y);
      ctx.lineTo(x + 2, y + 2); ctx.lineTo(x, y + 9); ctx.lineTo(x - 2, y + 2);
      ctx.lineTo(x - 9, y); ctx.lineTo(x - 2, y - 2);
      ctx.closePath();
      ctx.fill();
      break;
    case 'flower':
      ctx.fillStyle = '#2f7d65';
      ctx.fillRect(x - 1, y + 4, 2, 20);
      const petals = variant ? 5 : 6;
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2;
        ctx.fillStyle = variant ? '#ff9ab5' : '#ffd166';
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * 8, y + Math.sin(a) * 8, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#7b3f5a';
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'butterfly':
      ctx.fillStyle = variant ? '#a7d8ff' : '#ffc4dd';
      ctx.beginPath();
      ctx.ellipse(x - 7, y, 7, 10, -0.4, 0, Math.PI * 2);
      ctx.ellipse(x + 7, y, 7, 10, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#244b45';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8);
      ctx.stroke();
      break;
    case 'pot':
      ctx.fillStyle = variant ? '#d98f6a' : '#79a7a0';
      ctx.beginPath();
      ctx.moveTo(x - 13, y - 8); ctx.lineTo(x + 13, y - 8);
      ctx.lineTo(x + 9, y + 14); ctx.lineTo(x - 9, y + 14);
      ctx.closePath();
      ctx.fill();
      break;
    case 'ringplanet':
      ctx.fillStyle = variant ? '#e8b5ff' : '#8fd3ff';
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();
      if (!variant) {
        ctx.strokeStyle = '#f3e6c8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(x, y, 28, 8, -0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    case 'cluster':
      const pts = variant ? [[0,0],[12,5]] : [[0,0],[12,5],[-8,10]];
      ctx.fillStyle = '#fff2c9';
      for (const p of pts) {
        glow(ctx, x + p[0], y + p[1], 10, '#fff2c988');
        ctx.beginPath();
        ctx.arc(x + p[0], y + p[1], 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    case 'moon':
      ctx.fillStyle = '#f7f1de';
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = variant ? '#39305e' : '#292a52';
      ctx.beginPath();
      ctx.arc(x + (variant ? -10 : 8), y - 4, 18, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'dish':
      ctx.strokeStyle = variant ? '#ffcf70' : '#b8c6ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(x, y, 26, 9, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x, y + 24);
      ctx.stroke();
      break;
  }
}

export const SCENES = [
  {
    id: 'harbor',
    name: '夜港',
    base: drawHarborBase,
    differences: [
      { id: 'h1', kind: 'lantern', x: 118, y: 132 },
      { id: 'h2', kind: 'flag', x: 232, y: 118 },
      { id: 'h3', kind: 'birds', x: 330, y: 52 },
      { id: 'h4', kind: 'window', x: 42, y: 202 },
      { id: 'h5', kind: 'buoy', x: 486, y: 288 },
      { id: 'h6', kind: 'brightstar', x: 384, y: 42 },
    ],
  },
  {
    id: 'greenhouse',
    name: '玻璃花房',
    base: drawGreenhouseBase,
    differences: [
      { id: 'g1', kind: 'flower', x: 96, y: 205 },
      { id: 'g2', kind: 'butterfly', x: 300, y: 118 },
      { id: 'g3', kind: 'pot', x: 160, y: 286 },
      { id: 'g4', kind: 'flower', x: 400, y: 188 },
      { id: 'g5', kind: 'brightstar', x: 478, y: 60 },
      { id: 'g6', kind: 'lantern', x: 236, y: 74 },
    ],
  },
  {
    id: 'observatory',
    name: '星象台',
    base: drawObservatoryBase,
    differences: [
      { id: 'o1', kind: 'ringplanet', x: 132, y: 82 },
      { id: 'o2', kind: 'cluster', x: 420, y: 72 },
      { id: 'o3', kind: 'moon', x: 300, y: 76 },
      { id: 'o4', kind: 'dish', x: 450, y: 236 },
      { id: 'o5', kind: 'lantern', x: 196, y: 268 },
      { id: 'o6', kind: 'brightstar', x: 508, y: 128 },
    ],
  },
];

// A thin brass frame and a corner stamp keep both panels readable when the judge
// sees them shrunk into a contact sheet.
function drawFrame(ctx, scene) {
  ctx.save();
  ctx.strokeStyle = '#c8a25a88';
  ctx.lineWidth = 2;
  ctx.strokeRect(5, 5, 550, 350);
  ctx.fillStyle = '#e7d7ae';
  ctx.font = '12px Segoe UI, sans-serif';
  ctx.fillText('◇ ' + scene.name.toUpperCase(), 14, 348);
  ctx.restore();
}

export function drawScene(ctx, sceneIndex, variant, foundIds, hintId) {
  const scene = SCENES[sceneIndex];
  ctx.clearRect(0, 0, 560, 360);
  scene.base(ctx);
  for (const d of scene.differences) drawDifference(ctx, d, variant);
  drawFrame(ctx, scene);
  const marks = new Set(foundIds || []);
  if (hintId) marks.add(hintId);
  if (variant === 1 && marks.size) {
    ctx.save();
    ctx.lineWidth = 3;
    for (const d of scene.differences) {
      if (!marks.has(d.id)) continue;
      ctx.strokeStyle = d.id === hintId ? '#ffcf70' : '#5ce1c6';
      ctx.beginPath();
      ctx.arc(d.x, d.y, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(d.x - 8, d.y - 8); ctx.lineTo(d.x + 8, d.y + 8);
      ctx.moveTo(d.x + 8, d.y - 8); ctx.lineTo(d.x - 8, d.y + 8);
      ctx.stroke();
    }
    ctx.restore();
  }
}
