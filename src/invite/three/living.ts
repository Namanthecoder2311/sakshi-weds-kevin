// "Living painting": the couple painting with a little life in it. The lake ripples and
// sparkles, clouds drift, the dupatta flutters and a warm sunbeam sweeps across. The picture
// itself stays perfectly still: it does not follow the mouse or the tilt of the phone.
import * as THREE from 'three';

export type Living = { play: (on: boolean) => void; dispose: () => void };

const frag = /* glsl */ `
precision highp float;
uniform sampler2D uImg;
uniform sampler2D uDepth;
uniform vec2 uBox;      // container size (px)
uniform vec2 uImgSize;  // image size (px)
uniform float uTime;
varying vec2 vUv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), u.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}

void main(){
  // object-fit: cover, object-position: 50% 72% (same framing as the page)
  float boxA = uBox.x / uBox.y, imgA = uImgSize.x / uImgSize.y;
  vec2 scale = boxA > imgA ? vec2(1.0, imgA / boxA) : vec2(boxA / imgA, 1.0);
  vec2 off = (1.0 - scale) * vec2(0.5, 0.72);
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y) * scale + off; // image space, v down

  vec3 m = texture2D(uDepth, uv).rgb;   // r: depth, g: lake, b: veil
  float depth = m.r;

  vec2 p = uv;

  // drifting clouds in the sky
  float sky = smoothstep(0.37, 0.30, uv.y) * (1.0 - smoothstep(0.5, 0.9, depth));
  p.x += sky * (sin(uTime * 0.07 + uv.y * 6.0) * 0.006);

  // lake ripples
  float lake = m.g;
  p.x += lake * sin(uv.y * 420.0 - uTime * 1.6) * 0.0016;
  p.y += lake * sin(uv.x * 160.0 + uTime * 1.1) * 0.0008;

  // the dupatta flutters in the breeze
  float veil = m.b;
  float wave = sin(uv.y * 22.0 - uTime * 2.1 + uv.x * 6.0) * 0.5 + sin(uv.y * 41.0 - uTime * 3.3) * 0.25;
  p += veil * vec2(wave * 0.0022, wave * 0.0008) * smoothstep(0.5, 0.75, uv.y + 0.1);

  vec3 c = texture2D(uImg, p).rgb;

  // sun sparkles on the water
  float sp = noise(uv * vec2(260.0, 900.0) + vec2(uTime * 0.6, 0.0));
  c += lake * pow(sp, 18.0) * 1.6 * vec3(1.0, 0.95, 0.85);

  // a warm sunbeam slowly sweeping across
  float beamPos = fract(uTime * 0.07) * 2.6 - 0.8;
  float beam = exp(-pow((uv.x * 0.9 + uv.y * 0.5) - beamPos, 2.0) * 22.0);
  c += beam * 0.09 * vec3(1.0, 0.86, 0.62) * (1.0 - depth * 0.4);

  // gentle warm vignette
  vec2 q = vUv - 0.5;
  c *= mix(0.86, 1.0, smoothstep(0.75, 0.25, length(q)));
  gl_FragColor = vec4(c, 1.0);
}`;

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

function load(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

export async function createLiving(canvas: HTMLCanvasElement, src: string, depthSrc: string): Promise<Living> {
  const [img, dep] = await Promise.all([load(src), load(depthSrc)]);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const imgTex = new THREE.Texture(img);
  imgTex.colorSpace = THREE.SRGBColorSpace;
  imgTex.minFilter = THREE.LinearFilter;
  imgTex.flipY = false; // shader works in image space with v pointing down
  imgTex.needsUpdate = true;
  const depTex = new THREE.Texture(dep);
  depTex.flipY = false;
  depTex.needsUpdate = true;

  const uniforms = {
    uImg: { value: imgTex },
    uDepth: { value: depTex },
    uBox: { value: new THREE.Vector2(1, 1) },
    uImgSize: { value: new THREE.Vector2(img.width, img.height) },
    uTime: { value: 0 },
  };
  // raw sRGB in, raw out: keep the painting's colours exactly as painted
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, toneMapped: false });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  imgTex.colorSpace = THREE.NoColorSpace;

  // Resizing a WebGL canvas wipes it, and this one changes size on every frame of the scroll into the
  // arch, so the still image behind it used to flash through. The buffer therefore only ever grows;
  // smaller sizes just reframe it (uBox), drawn here, before the browser paints the new size.
  let bufW = 0,
    bufH = 0,
    drawn = false;
  const fit = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    if (w > bufW || h > bufH) {
      bufW = Math.max(bufW, w);
      bufH = Math.max(bufH, h);
      renderer.setSize(bufW, bufH, false);
    }
    uniforms.uBox.value.set(w, h);
    renderer.render(scene, camera);
    drawn = true;
  };
  const ro = new ResizeObserver(fit);
  ro.observe(canvas);
  fit();

  let raf = 0;
  let last = 0;
  let drawnAt = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    uniforms.uTime.value += Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    // while the size is changing, fit() draws each frame at its final size; don't draw it twice
    if (drawn) drawn = false;
    // ripples and clouds move slowly: 30 drawings a second look the same and leave the phone room to scroll
    else if (now - drawnAt > 30) {
      drawnAt = now;
      renderer.render(scene, camera);
    }
  };

  return {
    play: (on) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (on) raf = requestAnimationFrame(frame);
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mat.dispose();
      imgTex.dispose();
      depTex.dispose();
      renderer.dispose();
    },
  };
}
