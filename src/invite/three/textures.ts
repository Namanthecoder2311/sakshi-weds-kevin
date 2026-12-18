// Procedural canvas textures for the 3D palace doors, seal, marble and jali.
import * as THREE from 'three';
import { SEAL_R, SK_COLORS, SK_LEAVES, SK_MONO, SK_WREATH } from '../skLogo';

const canvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
};

const tex = (c: HTMLCanvasElement, srgb = true) => {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

function noise(ctx: CanvasRenderingContext2D, w: number, h: number, amount: number) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

function petals(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, n: number, len: number, wid: number, rot = 0) {
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.rotate(a + Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, -len / 2);
    ctx.quadraticCurveTo(wid, 0, 0, len / 2);
    ctx.quadraticCurveTo(-wid, 0, 0, -len / 2);
    ctx.stroke();
    ctx.restore();
  }
}

function medallion(ctx: CanvasRenderingContext2D, cx: number, cy: number, R: number) {
  ctx.lineWidth = 3;
  [1, 0.78, 0.42, 0.16].forEach((k) => {
    ctx.beginPath();
    ctx.arc(cx, cy, R * k, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.lineWidth = 2.5;
  petals(ctx, cx, cy, R * 0.6, 16, R * 0.34, R * 0.09);
  petals(ctx, cx, cy, R * 0.29, 10, R * 0.2, R * 0.07, 0.3);
  ctx.lineWidth = 2;
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * R * 0.89, cy + Math.sin(a) * R * 0.89, R * 0.035, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.07, 0, Math.PI * 2);
  ctx.fill();
}

/** White-on-transparent mask of all raised gold work on one (left) door. Inner edge is x = W. */
function goldMask(W: number, H: number) {
  const [c, ctx] = canvas(W, H);
  ctx.strokeStyle = '#fff';
  ctx.fillStyle = '#fff';
  ctx.lineJoin = 'round';
  // frames
  ctx.lineWidth = 9;
  ctx.strokeRect(22, 22, W - 44, H - 44);
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  // upper arched panel
  const ax0 = 78,
    ax1 = W - 78,
    ay0 = 120,
    ay1 = 600;
  const ar = (ax1 - ax0) / 2;
  const arch = (inset: number) => {
    ctx.beginPath();
    ctx.moveTo(ax0 + inset, ay1 - inset);
    ctx.lineTo(ax0 + inset, ay0 + ar);
    ctx.arc((ax0 + ax1) / 2, ay0 + ar, ar - inset, Math.PI, 0);
    ctx.lineTo(ax1 - inset, ay1 - inset);
    ctx.closePath();
    ctx.stroke();
  };
  ctx.lineWidth = 6;
  arch(0);
  ctx.lineWidth = 2;
  arch(16);
  medallion(ctx, W / 2, ay0 + ar + 70, ar * 0.62);
  // lower panel
  const ly0 = 680,
    ly1 = H - 110;
  ctx.lineWidth = 6;
  ctx.strokeRect(ax0, ly0, ax1 - ax0, ly1 - ly0);
  ctx.lineWidth = 2;
  ctx.strokeRect(ax0 + 16, ly0 + 16, ax1 - ax0 - 32, ly1 - ly0 - 32);
  medallion(ctx, W / 2, (ly0 + ly1) / 2 + 40, (ax1 - ax0) * 0.4);
  // corner rosettes of the lower panel
  ctx.lineWidth = 2;
  [
    [ax0 + 40, ly0 + 40],
    [ax1 - 40, ly0 + 40],
    [ax0 + 40, ly1 - 40],
    [ax1 - 40, ly1 - 40],
  ].forEach(([x, y]) => petals(ctx, x, y, 10, 8, 16, 5));
  // studs along the rail between panels
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(ax0 + 20 + i * ((ax1 - ax0 - 40) / 5), (ay1 + ly0) / 2, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // zari strip on the meeting edge
  ctx.fillRect(W - 16, 0, 16, H);
  return c;
}

export function doorTextures() {
  const W = 512,
    H = 1741;
  const mask = goldMask(W, H);

  // colour: maroon velvet + gold
  const [col, cx] = canvas(W, H);
  const g = cx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, '#2e0510');
  g.addColorStop(0.5, '#5c0c1e');
  g.addColorStop(1, '#7a1529');
  cx.fillStyle = g;
  cx.fillRect(0, 0, W, H);
  // damask
  cx.fillStyle = 'rgba(0,0,0,0.22)';
  for (let y = 0; y < H; y += 64)
    for (let x = (y / 64) % 2 ? 24 : 0; x < W; x += 48) {
      cx.beginPath();
      cx.moveTo(x, y + 6);
      cx.quadraticCurveTo(x + 7, y + 18, x, y + 30);
      cx.quadraticCurveTo(x - 7, y + 18, x, y + 6);
      cx.fill();
      cx.beginPath();
      cx.arc(x, y + 44, 2.4, 0, Math.PI * 2);
      cx.fill();
    }
  noise(cx, W, H, 26);
  const vg = cx.createLinearGradient(0, 0, 0, H);
  vg.addColorStop(0, 'rgba(0,0,0,0.35)');
  vg.addColorStop(0.2, 'rgba(0,0,0,0)');
  vg.addColorStop(0.85, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.4)');
  cx.fillStyle = vg;
  cx.fillRect(0, 0, W, H);
  // gold through the mask
  const [gold, gx] = canvas(W, H);
  const gg = gx.createLinearGradient(0, 0, W, H);
  ['#8a6420', '#e9c977', '#fff0c2', '#c99c45', '#8a6420', '#e3bd6c', '#9a7429'].forEach((c, i, a) => gg.addColorStop(i / (a.length - 1), c));
  gx.fillStyle = gg;
  gx.fillRect(0, 0, W, H);
  gx.globalCompositeOperation = 'destination-in';
  gx.drawImage(mask, 0, 0);
  cx.drawImage(gold, 0, 0);

  // bump: soft raised gold, faint velvet pile
  const [bump, bx] = canvas(W, H);
  bx.fillStyle = '#202020';
  bx.fillRect(0, 0, W, H);
  noise(bx, W, H, 18);
  bx.filter = 'blur(2px)';
  bx.drawImage(mask, 0, 0);
  bx.filter = 'none';

  // metalness: gold only
  const [met, mx] = canvas(W, H);
  mx.fillStyle = '#000';
  mx.fillRect(0, 0, W, H);
  mx.drawImage(mask, 0, 0);

  // roughness: velvet rough, gold polished
  const [rou, rx] = canvas(W, H);
  rx.fillStyle = '#e6e6e6';
  rx.fillRect(0, 0, W, H);
  const [gm, gmx] = canvas(W, H);
  gmx.fillStyle = '#505050';
  gmx.fillRect(0, 0, W, H);
  gmx.globalCompositeOperation = 'destination-in';
  gmx.drawImage(mask, 0, 0);
  rx.drawImage(gm, 0, 0);

  return { map: tex(col), bumpMap: tex(bump, false), metalnessMap: tex(met, false), roughnessMap: tex(rou, false) };
}

/**
 * The door seal: the couple's SK logo (exact traced vectors, true colours) set as enamel
 * inside a slim polished-gold bezel with a beaded ring. The canvas square spans the seal's diameter.
 */
export function sealTextures() {
  const S = 2048;
  const c = S / 2;
  const inner = S * 0.432; // radius of the enamel medallion
  const k = inner / SEAL_R; // logo units → canvas px
  const ring = (x: CanvasRenderingContext2D, r: number) => {
    x.beginPath();
    x.arc(c, c, r, 0, Math.PI * 2);
  };
  const logo = (x: CanvasRenderingContext2D, paint: (mono: Path2D, leaves: Path2D) => void) => {
    x.save();
    ring(x, inner);
    x.clip();
    x.translate(c - SK_WREATH.cx * k, c - SK_WREATH.cy * k);
    x.scale(k, k);
    paint(new Path2D(SK_MONO), new Path2D(SK_LEAVES));
    x.restore();
  };
  // a ring of little gold beads between the bezel's two engraved lines
  const beadR = S * 0.466;
  const beads = 72;
  const eachBead = (f: (bx: number, by: number, r: number) => void) => {
    for (let i = 0; i < beads; i++) {
      const a = (i / beads) * Math.PI * 2;
      f(c + Math.cos(a) * beadR, c + Math.sin(a) * beadR, S * 0.0115);
    }
  };

  // colour
  const [col, x] = canvas(S, S);
  const g = x.createRadialGradient(S * 0.34, S * 0.28, 10, c, c, S * 0.58);
  g.addColorStop(0, '#fff6d2');
  g.addColorStop(0.32, '#efc85a');
  g.addColorStop(0.75, '#bf8d22');
  g.addColorStop(1, '#80590b');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  // engraved lines either side of the beads
  x.lineWidth = S * 0.003;
  for (const [r, colr] of [
    [S * 0.452, 'rgba(105,70,8,0.8)'],
    [S * 0.48, 'rgba(105,70,8,0.8)'],
    [S * 0.455, 'rgba(255,246,210,0.6)'],
  ] as const) {
    x.strokeStyle = colr;
    ring(x, r);
    x.stroke();
  }
  eachBead((bx, by, r) => {
    const bg = x.createRadialGradient(bx - r * 0.35, by - r * 0.4, r * 0.1, bx, by, r);
    bg.addColorStop(0, '#fff8dc');
    bg.addColorStop(0.5, '#e2b445');
    bg.addColorStop(1, '#7d560c');
    x.fillStyle = bg;
    x.beginPath();
    x.arc(bx, by, r, 0, Math.PI * 2);
    x.fill();
  });
  // a dark seat for the enamel
  x.fillStyle = '#5a3e08';
  ring(x, inner + S * 0.007);
  x.fill();
  // the enamel sky: a shade deeper than the artwork, so under the hall's warm key light and
  // tone mapping it lands on the artwork's soft blue (SK_COLORS.skyTop → skyBottom)
  const sky = x.createLinearGradient(0, c - inner, 0, c + inner);
  sky.addColorStop(0, '#93a0d0');
  sky.addColorStop(1, '#a7b3da');
  x.fillStyle = sky;
  ring(x, inner);
  x.fill();
  logo(x, (mono, leaves) => {
    x.fillStyle = SK_COLORS.leaves;
    x.fill(leaves, 'evenodd');
    x.fillStyle = '#8d1855'; // renders as the artwork's magenta (SK_COLORS.mono) in the hall's light
    x.fill(mono, 'evenodd');
  });
  // a soft inner shadow where the enamel meets the gold
  const v = x.createRadialGradient(c, c, inner * 0.86, c, c, inner);
  v.addColorStop(0, 'rgba(40,25,5,0)');
  v.addColorStop(1, 'rgba(40,25,5,0.26)');
  x.fillStyle = v;
  ring(x, inner);
  x.fill();

  // relief: raised bezel and beads, flat enamel, the logo standing a touch proud
  const [bump, bx] = canvas(S, S);
  bx.fillStyle = '#e6e6e6';
  bx.fillRect(0, 0, S, S);
  eachBead((px, py, r) => {
    const bg = bx.createRadialGradient(px, py, 0, px, py, r);
    bg.addColorStop(0, '#fff');
    bg.addColorStop(1, '#c8c8c8');
    bx.fillStyle = bg;
    bx.beginPath();
    bx.arc(px, py, r, 0, Math.PI * 2);
    bx.fill();
  });
  bx.fillStyle = '#6a6a6a';
  ring(bx, inner);
  bx.fill();
  bx.filter = 'blur(1.5px)';
  logo(bx, (mono, leaves) => {
    bx.fillStyle = '#7e7e7e';
    bx.fill(leaves, 'evenodd');
    bx.fillStyle = '#8e8e8e';
    bx.fill(mono, 'evenodd');
  });

  // gold is metal; the enamel is not
  const [met, mx] = canvas(S, S);
  mx.fillStyle = '#fff';
  mx.fillRect(0, 0, S, S);
  mx.fillStyle = '#000';
  ring(mx, inner);
  mx.fill();
  const [rou, rx] = canvas(S, S);
  rx.fillStyle = '#454545';
  rx.fillRect(0, 0, S, S);
  rx.fillStyle = '#b4b4b4';
  ring(rx, inner);
  rx.fill();

  return { map: tex(col), bumpMap: tex(bump, false), metalnessMap: tex(met, false), roughnessMap: tex(rou, false) };
}

export function marbleTexture() {
  const W = 1024,
    H = 1024;
  const [c, x] = canvas(W, H);
  x.fillStyle = '#efe4d2';
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    x.strokeStyle = `rgba(${150 + Math.random() * 40},${130 + Math.random() * 30},${120 + Math.random() * 30},${0.08 + Math.random() * 0.12})`;
    x.lineWidth = 0.6 + Math.random() * 2.2;
    x.beginPath();
    let px = Math.random() * W,
      py = Math.random() * H;
    x.moveTo(px, py);
    for (let k = 0; k < 6; k++) {
      const nx = px + (Math.random() - 0.3) * 260,
        ny = py + (Math.random() - 0.5) * 220;
      x.quadraticCurveTo(px + (Math.random() - 0.5) * 160, py + (Math.random() - 0.5) * 160, nx, ny);
      px = nx;
      py = ny;
    }
    x.stroke();
  }
  noise(x, W, H, 10);
  const t = tex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Carved jali lattice: colour + alpha (holes let the light through). */
export function jaliTextures() {
  const S = 512;
  const [c, x] = canvas(S, S);
  x.fillStyle = '#eadcc4';
  x.fillRect(0, 0, S, S);
  const [a, ax] = canvas(S, S);
  ax.fillStyle = '#fff';
  ax.fillRect(0, 0, S, S);
  ax.fillStyle = '#000';
  const step = 42;
  for (let y = step / 2; y < S; y += step)
    for (let xx = step / 2; xx < S; xx += step) {
      ax.beginPath();
      ax.moveTo(xx, y - 14);
      ax.lineTo(xx + 14, y);
      ax.lineTo(xx, y + 14);
      ax.lineTo(xx - 14, y);
      ax.closePath();
      ax.fill();
    }
  const t = tex(c);
  const al = tex(a, false);
  t.wrapS = t.wrapT = al.wrapS = al.wrapT = THREE.RepeatWrapping;
  return { map: t, alphaMap: al };
}

export function radialSprite(inner: string, outer: string) {
  const S = 256;
  const [c, x] = canvas(S, S);
  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  return tex(c);
}

/** The cover painting, blurred and darkened for the wide backdrop. */
export function blurredTexture(img: HTMLImageElement) {
  // wide (16:10) soft wash of the painting: cover-fit, blurred, a touch richer
  const W = 1024,
    H = 640;
  const [c, x] = canvas(W, H);
  const h = (W * img.height) / img.width;
  x.filter = 'blur(22px) saturate(1.2) brightness(0.95)';
  x.drawImage(img, -60, -(h - H) * 0.42 - 60, W + 120, h + 120);
  return tex(c);
}
