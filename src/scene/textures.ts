import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  {
    srgb = true,
    anisotropy = 8,
    repeatX = 1,
    repeatY = 1,
    wrap = THREE.ClampToEdgeWrapping as THREE.Wrapping,
  } = {}
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  tex.wrapS = wrap;
  tex.wrapT = wrap;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

// Seeded PRNG for deterministic realistic terrazzo chips & wood grain
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Light cream speckled terrazzo floor with sweeping diagonal pastel wave ribbons
 * matching 3D_Model.jpeg (teal, soft yellow, coral, sky blue curving from SW/W to NE).
 */
export function createTerrazzoFloorTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const W = 2048;
  const H = 1638; // 25:20 aspect ratio
  const [canvas, ctx] = makeCanvas(W, H);
  const rand = mulberry32(4219);

  // Warm light cream base
  ctx.fillStyle = '#F2EDE2';
  ctx.fillRect(0, 0, W, H);

  // Helper to paint smooth sweeping wave ribbon from normalized (0..1) control points
  const drawWaveBand = (
    color: string,
    yStart: number,
    yC1: number,
    yC2: number,
    yEnd: number,
    widthPx: number
  ) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = widthPx;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-120, yStart * H);
    ctx.bezierCurveTo(W * 0.30, yC1 * H, W * 0.68, yC2 * H, W + 120, yEnd * H);
    ctx.stroke();
    ctx.restore();
  };

  // Upper wave sweeping from North-West through central area to East/North-East
  drawWaveBand('#9DD0D2', -0.05, 0.36, 0.08, 0.56, 155);
  drawWaveBand('#F2DCA0', -0.10, 0.25, -0.01, 0.43, 120);
  drawWaveBand('#F3B4A1', 0.06, 0.46, 0.19, 0.66, 108);

  // Lower main sweeping ribbons curving from West/POS across the entrance toward East
  drawWaveBand('#85C4C8', 0.56, 0.34, 1.08, 0.30, 170);
  drawWaveBand('#F1D899', 0.46, 0.23, 0.96, 0.20, 125);
  drawWaveBand('#F0AD99', 0.68, 0.47, 1.18, 0.43, 130);
  drawWaveBand('#A9D8DC', 0.80, 0.62, 1.24, 0.58, 120);

  // Subtle top-right and bottom-left pastel hints matching the reference
  drawWaveBand('#F4C3B0', 0.92, 0.78, 1.15, 0.78, 90);
  drawWaveBand('#92C8CB', -0.12, 0.12, 0.52, -0.05, 110);

  // Now scatter realistic fine terrazzo aggregate chips over the entire floor
  const chipColors = [
    'rgba(182, 168, 148, 0.65)',
    'rgba(128, 118, 106, 0.45)',
    'rgba(220, 142, 118, 0.55)',
    'rgba(86, 166, 170, 0.50)',
    'rgba(244, 236, 220, 0.72)',
    'rgba(224, 198, 132, 0.48)',
    'rgba(148, 152, 156, 0.42)',
    'rgba(255, 255, 255, 0.65)',
  ];

  for (let i = 0; i < 19000; i++) {
    const cx = rand() * W;
    const cy = rand() * H;
    const r = 1.4 + rand() * 4.2;
    const sides = 3 + Math.floor(rand() * 3);
    const angle = rand() * Math.PI * 2;
    ctx.fillStyle = chipColors[Math.floor(rand() * chipColors.length)];
    ctx.beginPath();
    for (let s = 0; s < sides; s++) {
      const a = angle + (s / sides) * Math.PI * 2 + (rand() - 0.5) * 0.6;
      const rad = r * (0.6 + rand() * 0.65);
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Subtle tile seam lines (large format 5'x5' honed terrazzo slabs)
  ctx.strokeStyle = 'rgba(130, 120, 108, 0.08)';
  ctx.lineWidth = 2;
  for (let gx = 1; gx < 5; gx++) {
    ctx.beginPath();
    ctx.moveTo((gx / 5) * W, 0);
    ctx.lineTo((gx / 5) * W, H);
    ctx.stroke();
  }
  for (let gy = 1; gy < 4; gy++) {
    ctx.beginPath();
    ctx.moveTo(0, (gy / 4) * H);
    ctx.lineTo(W, (gy / 4) * H);
    ctx.stroke();
  }

  // Roughness map (lower roughness = glossier polished stone, chips slightly varied)
  const [rc, rctx] = makeCanvas(512, 410);
  rctx.fillStyle = '#4f4f4f'; // ~0.31 glossy honed terrazzo
  rctx.fillRect(0, 0, 512, 410);
  for (let i = 0; i < 4500; i++) {
    const v = 55 + Math.floor(rand() * 55);
    rctx.fillStyle = `rgb(${v},${v},${v})`;
    rctx.fillRect(rand() * 512, rand() * 410, 2 + rand() * 3, 2 + rand() * 3);
  }

  return {
    map: finalizeTexture(canvas, { srgb: true }),
    roughnessMap: finalizeTexture(rc, { srgb: false }),
  };
}

/**
 * Pastel coastal wave mural for the Casual & Activewear back wall (North Center)
 */
export function createBackWallMuralTexture(): THREE.CanvasTexture {
  const W = 1536;
  const H = 1024;
  const [canvas, ctx] = makeCanvas(W, H);

  // Upper sky-teal base
  ctx.fillStyle = '#53AEB8';
  ctx.fillRect(0, 0, W, H);

  // Warm cream/white wide diagonal sweeping wave
  ctx.fillStyle = '#F6F3EC';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.42);
  ctx.bezierCurveTo(W * 0.25, H * 0.14, W * 0.56, H * 0.72, W, H * 0.20);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // Coral sweeping band
  ctx.fillStyle = '#EF8E72';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.25);
  ctx.bezierCurveTo(W * 0.28, H * 0.08, W * 0.55, H * 0.60, W * 0.85, H * 0.08);
  ctx.lineTo(W, 0);
  ctx.lineTo(W, H * 0.28);
  ctx.bezierCurveTo(W * 0.62, H * 0.78, W * 0.30, H * 0.28, 0, H * 0.50);
  ctx.closePath();
  ctx.fill();

  // Soft sunny yellow wave crest on the right
  ctx.fillStyle = '#F2C95D';
  ctx.beginPath();
  ctx.moveTo(W * 0.62, H);
  ctx.bezierCurveTo(W * 0.72, H * 0.42, W * 0.86, H * 0.10, W, H * 0.04);
  ctx.lineTo(W, H * 0.46);
  ctx.bezierCurveTo(W * 0.88, H * 0.56, W * 0.78, H * 0.78, W * 0.72, H);
  ctx.closePath();
  ctx.fill();

  // Deep coastal teal lower wave
  ctx.fillStyle = '#3693A1';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.54);
  ctx.bezierCurveTo(W * 0.26, H * 0.40, W * 0.52, H * 0.84, W, H * 0.48);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // Bright turquoise secondary ribbon sweeping bottom-right
  ctx.fillStyle = '#6DC0C6';
  ctx.beginPath();
  ctx.moveTo(W * 0.18, H);
  ctx.bezierCurveTo(W * 0.42, H * 0.62, W * 0.72, H * 0.78, W, H * 0.36);
  ctx.lineTo(W, H * 0.62);
  ctx.bezierCurveTo(W * 0.72, H * 0.92, W * 0.48, H * 0.88, W * 0.34, H);
  ctx.closePath();
  ctx.fill();

  // Soft sky-blue ribbon overlapping left-center
  ctx.fillStyle = '#A8D7DC';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.44);
  ctx.bezierCurveTo(W * 0.22, H * 0.34, W * 0.42, H * 0.68, W * 0.74, H * 0.60);
  ctx.lineTo(W * 0.74, H * 0.66);
  ctx.bezierCurveTo(W * 0.40, H * 0.76, W * 0.20, H * 0.45, 0, H * 0.54);
  ctx.closePath();
  ctx.fill();

  // Crisp subtle matte paint grain
  const rand = mulberry32(911);
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < 4000; i++) {
    ctx.fillRect(rand() * W, rand() * H, 2, 2);
  }

  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Striped entrance awning texture (teal, white, yellow, coral)
 */
export function createAwningTexture(): THREE.CanvasTexture {
  const W = 1024;
  const H = 512;
  const [canvas, ctx] = makeCanvas(W, H);

  const stripes = ['#3AA3AE', '#FBF8F1', '#F0C764', '#FBF8F1', '#EE8B6D', '#FBF8F1'];
  const stripeW = W / 12;
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = stripes[i % stripes.length];
    ctx.fillRect(i * stripeW, 0, stripeW + 1, H);
  }

  // Subtle woven canvas texture
  ctx.fillStyle = 'rgba(0,0,0,0.03)';
  for (let y = 0; y < H; y += 6) {
    ctx.fillRect(0, y, W, 2);
  }
  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Light coastal oak wood grain texture for ceiling slats, mirror frame, hangers & stool
 */
export function createWoodTexture(base = '#C8A57B', grain = '#A88258'): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(77);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 180; i++) {
    ctx.strokeStyle = grain;
    ctx.globalAlpha = 0.08 + rand() * 0.14;
    ctx.lineWidth = 1 + rand() * 3;
    ctx.beginPath();
    const y = rand() * 512;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (rand() - 0.5) * 14, 340, y + (rand() - 0.5) * 14, 512, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(canvas, { srgb: true, wrap: THREE.RepeatWrapping });
}

/**
 * Brown cardboard box texture with packing tape seam and shipping label
 */
export function createCardboardTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(303);
  ctx.fillStyle = '#B89265';
  ctx.fillRect(0, 0, 512, 512);

  // Kraft paper fiber speckles
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(90,65,40,0.08)' : 'rgba(220,190,150,0.08)';
    ctx.fillRect(rand() * 512, rand() * 512, 3, 2);
  }

  // Center packing tape strip
  ctx.fillStyle = 'rgba(206, 178, 132, 0.72)';
  ctx.fillRect(0, 232, 512, 48);
  ctx.fillStyle = 'rgba(92, 66, 36, 0.25)';
  ctx.fillRect(0, 255, 512, 3);

  // Small white shipping label
  ctx.fillStyle = '#F6F4EE';
  ctx.fillRect(34, 42, 120, 82);
  ctx.fillStyle = '#333333';
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(46 + i * 5.8, 92, 2 + (i % 3), 22);
  }
  ctx.fillStyle = '#777777';
  ctx.fillRect(46, 54, 72, 6);
  ctx.fillRect(46, 68, 56, 5);
  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Graphic coastal T-shirt texture
 */
export function createGraphicTeeTexture(
  bg: string,
  accent1: string,
  accent2: string,
  label: string
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle fabric weave
  ctx.fillStyle = 'rgba(0,0,0,0.025)';
  for (let y = 0; y < 512; y += 8) ctx.fillRect(0, y, 512, 1);

  // Sun / wave emblem on chest
  ctx.save();
  ctx.translate(256, 215);

  ctx.fillStyle = '#F2C95D';
  ctx.beginPath();
  ctx.arc(0, -18, 66, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = accent1;
  ctx.beginPath();
  ctx.roundRect(-84, -14, 168, 30, 15);
  ctx.fill();

  ctx.fillStyle = accent2;
  ctx.beginPath();
  ctx.roundRect(-64, 24, 128, 22, 11);
  ctx.fill();

  ctx.fillStyle = '#1E3C46';
  ctx.font = '700 32px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 0, 88);
  ctx.restore();

  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Pastel swirled inflatable ring texture
 */
export function createSwimRingSwirlTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  const colors = ['#F483A2', '#64C7CE', '#F8D468', '#F28B6B', '#72BCE4'];
  const stripeW = 512 / colors.length;
  for (let i = 0; i < colors.length; i++) {
    ctx.fillStyle = colors[i];
    ctx.fillRect(i * stripeW, 0, stripeW + 2, 256);
  }
  return finalizeTexture(canvas, { srgb: true, wrap: THREE.RepeatWrapping });
}

/**
 * Slatwall texture with clean horizontal groove lines
 */
export function createSlatwallTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#F4F1EB';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 24; y < 512; y += 36) {
    ctx.fillStyle = '#D5D0C6';
    ctx.fillRect(0, y, 512, 5);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, y + 5, 512, 2);
  }
  return finalizeTexture(canvas, { srgb: true, wrap: THREE.RepeatWrapping });
}

/**
 * POS touchscreen monitor interface texture
 */
export function createPOSScreenTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 320);
  ctx.fillStyle = '#132A34';
  ctx.fillRect(0, 0, 512, 320);

  // Top header
  ctx.fillStyle = '#1F8D9B';
  ctx.fillRect(0, 0, 512, 46);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px Outfit, sans-serif';
  ctx.fillText('SPLASH POS  •  REGISTER 01', 18, 30);

  // Product tile grid
  const tiles = ['#65BFC5', '#F09275', '#F2CE6E', '#7DB9D4', '#86C9A5', '#E99EB2'];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = tiles[r * 3 + c];
      ctx.beginPath();
      ctx.roundRect(18 + c * 102, 64 + r * 110, 92, 96, 12);
      ctx.fill();
    }
  }

  // Right receipt sidebar
  ctx.fillStyle = '#F5F7F8';
  ctx.beginPath();
  ctx.roundRect(334, 64, 160, 236, 10);
  ctx.fill();
  ctx.fillStyle = '#2296A4';
  ctx.beginPath();
  ctx.roundRect(346, 248, 136, 40, 8);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 18px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CHECKOUT', 414, 274);

  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Crisp transparent-background puffy coastal signage texture (with thick white outline & drop shadow)
 * Rendered on a layered 3D plaque for crisp 3D depth without external font JSON downloads.
 */
export function createSignageTexture(
  lines: { text: string; colors: string[]; size: number; y: number }[],
  W = 1024,
  H = 384
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(W, H);
  ctx.clearRect(0, 0, W, H);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const line of lines) {
    ctx.font = `700 ${line.size}px "Fredoka", "Outfit", "Arial Rounded MT Bold", sans-serif`;
    const chars = line.text.split('');
    const widths = chars.map((ch) => ctx.measureText(ch).width + 4);
    const totalW = widths.reduce((a, b) => a + b, 0);
    let cursorX = W / 2 - totalW / 2;

    // Pass 1: Soft backing shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 8;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(18, line.size * 0.22);
    for (let i = 0; i < chars.length; i++) {
      const cx = cursorX + widths[i] / 2;
      ctx.strokeText(chars[i], cx, line.y);
      cursorX += widths[i];
    }
    ctx.restore();

    // Pass 2: White thick clean outline
    cursorX = W / 2 - totalW / 2;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(16, line.size * 0.20);
    for (let i = 0; i < chars.length; i++) {
      const cx = cursorX + widths[i] / 2;
      ctx.strokeText(chars[i], cx, line.y);
      cursorX += widths[i];
    }

    // Pass 3: Colorful letter fills
    cursorX = W / 2 - totalW / 2;
    for (let i = 0; i < chars.length; i++) {
      const cx = cursorX + widths[i] / 2;
      ctx.fillStyle = line.colors[i % line.colors.length];
      ctx.fillText(chars[i], cx, line.y);
      cursorX += widths[i];
    }
  }

  return finalizeTexture(canvas, { srgb: true });
}
