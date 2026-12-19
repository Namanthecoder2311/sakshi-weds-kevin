// A small real-time 3D film shot: a marble palace wall with an arched doorway,
// maroon & gold doors sealed with a wax seal. open() cracks the seal, swings the doors
// and dollies the camera through the doorway into the couple painting.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { blurredTexture, doorTextures, jaliTextures, marbleTexture, radialSprite, sealTextures } from './textures';
import { createFilmPass, createGarlands, createKnocker, createLanterns, createPetals, createRays } from './extras';

export type Palace = { start: () => void; stop: () => void; open: () => void; dispose: () => void };

/** Lets the browser draw and react between two heavy steps, so building the scene never freezes the page. */
const breathe = () => new Promise<void>((r) => setTimeout(r));

const DOOR_W = 1;
const DOOR_H = 3.4;
const DOOR_T = 0.1;
const HOLE_W = 1.06;
const HOLE_H = 1.75;
/** height of the SK seal's centre on the doors */
const SEAL_Y = -0.2;
const PAINT_Z = -4;
const PAINT_H = 3.6;
const PAINT_W = 2.4;
const FOV = 36;

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

function sealHalf(side: 'left' | 'right', r: number) {
  // one half of a round gold medallion, split cleanly down the middle where the doors meet
  const s = new THREE.Shape();
  const dir = side === 'left' ? 1 : -1;
  s.moveTo(0, r);
  s.absarc(0, 0, r, Math.PI / 2, Math.PI / 2 + dir * Math.PI, side === 'right');
  s.lineTo(0, r);
  return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.018, bevelSegments: 6, curveSegments: 48 });
}

export async function createPalace(canvas: HTMLCanvasElement, opts: { cover: string; monogram: string; onDone: () => void }): Promise<Palace> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  let ratio = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(ratio);
  // asking for shader errors forces the browser to finish compiling on the spot
  renderer.debug.checkShaderErrors = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  // (PCFSoft is an alias three.js swaps for this on the first frame, which threw away every compiled shader)
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // refreshed every few frames in draw()
  await breathe();
  const small = window.innerWidth < 700;
  // asked here, while the graphics chip has nothing queued: later on the answer has to wait for it
  const aniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#140306');
  scene.fog = new THREE.Fog('#140306', 9, 22);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const scratch = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  renderer.setRenderTarget(scratch);
  await renderer.compileAsync(room, new THREE.PerspectiveCamera());
  renderer.setRenderTarget(null);
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scratch.dispose();
  await breathe();
  scene.environmentIntensity = 0.22;

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 60);
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(FOV / 2));

  /* ── painting behind the doors ── */
  const coverImg = await loadImage(opts.cover);
  const coverTex = new THREE.Texture(coverImg);
  coverTex.colorSpace = THREE.SRGBColorSpace;
  coverTex.needsUpdate = true;
  const paintMat = new THREE.MeshBasicMaterial({ map: coverTex, toneMapped: false });
  paintMat.color.setScalar(1.12);
  const painting = new THREE.Mesh(new THREE.PlaneGeometry(PAINT_W, PAINT_H), paintMat);
  painting.position.set(0, 0, PAINT_Z);
  scene.add(painting);
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), new THREE.MeshBasicMaterial({ map: blurredTexture(coverImg), toneMapped: false }));
  backdrop.position.set(0, 0, PAINT_Z - 0.05);
  scene.add(backdrop);
  await breathe();

  /* ── light pouring through the doorway ── */
  const glowMat = new THREE.MeshBasicMaterial({ map: radialSprite('rgba(255,236,190,1)', 'rgba(255,200,120,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(5, 6), glowMat);
  glow.position.set(0, 0.2, -0.7);
  scene.add(glow);
  const seamMat = new THREE.MeshBasicMaterial({ color: '#ffe2a8', transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
  const seam = new THREE.Mesh(new THREE.PlaneGeometry(0.04, DOOR_H), seamMat);
  seam.position.set(0, 0, -0.08);
  scene.add(seam);

  /* ── marble wall with arched doorway ── */
  const marble = marbleTexture();
  marble.repeat.set(0.25, 0.25);
  await breathe();
  const wallShape = new THREE.Shape();
  wallShape.moveTo(-9, -HOLE_H - 0.05);
  wallShape.lineTo(9, -HOLE_H - 0.05);
  wallShape.lineTo(9, 9);
  wallShape.lineTo(-9, 9);
  wallShape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-HOLE_W, -HOLE_H);
  hole.lineTo(-HOLE_W, HOLE_H);
  hole.absarc(0, HOLE_H, HOLE_W, Math.PI, 0, true);
  hole.lineTo(HOLE_W, -HOLE_H);
  hole.closePath();
  wallShape.holes.push(hole);
  const wallMat = new THREE.MeshStandardMaterial({ map: marble, roughness: 0.8, metalness: 0, color: '#cbb89c' });
  const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(wallShape, { depth: 0.4, bevelEnabled: false, curveSegments: 48 }), wallMat);
  wall.position.z = -0.32;
  wall.castShadow = true;
  wall.receiveShadow = true;
  scene.add(wall);

  // gold arch trim
  const goldMat = new THREE.MeshStandardMaterial({ color: '#d9b25e', metalness: 1, roughness: 0.32 });
  const trimShape = new THREE.Shape();
  const T = 0.14;
  trimShape.moveTo(-HOLE_W - T, -HOLE_H - 0.05);
  trimShape.lineTo(-HOLE_W - T, HOLE_H);
  trimShape.absarc(0, HOLE_H, HOLE_W + T, Math.PI, 0, true);
  trimShape.lineTo(HOLE_W + T, -HOLE_H - 0.05);
  trimShape.lineTo(HOLE_W, -HOLE_H - 0.05);
  trimShape.lineTo(HOLE_W, HOLE_H);
  trimShape.absarc(0, HOLE_H, HOLE_W, 0, Math.PI, false);
  trimShape.lineTo(-HOLE_W, -HOLE_H - 0.05);
  trimShape.closePath();
  const trim = new THREE.Mesh(new THREE.ExtrudeGeometry(trimShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 48 }), goldMat);
  trim.position.z = 0.06;
  scene.add(trim);

  // carved jali in the arch above the doors
  const jt = jaliTextures();
  jt.map.repeat.set(5, 2.5);
  jt.alphaMap.repeat.set(5, 2.5);
  const jaliShape = new THREE.Shape();
  jaliShape.moveTo(-HOLE_W, HOLE_H - 0.05);
  jaliShape.absarc(0, HOLE_H - 0.05, HOLE_W, Math.PI, 0, true);
  jaliShape.closePath();
  const jali = new THREE.Mesh(
    new THREE.ShapeGeometry(jaliShape, 48),
    new THREE.MeshStandardMaterial({ map: jt.map, alphaMap: jt.alphaMap, transparent: true, alphaTest: 0.5, roughness: 0.8, side: THREE.DoubleSide, forceSinglePass: true }),
  );
  const jg = jali.geometry as THREE.BufferGeometry;
  const uv = jg.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + HOLE_W) / (2 * HOLE_W), (uv.getY(i) - HOLE_H) / HOLE_W);
  jali.position.z = 0.0;
  // the lattice casts patterned light onto the floor
  jali.castShadow = true;
  jali.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaMap: jt.alphaMap, alphaTest: 0.5 });
  scene.add(jali);

  // pillars either side
  const pillarMat = new THREE.MeshStandardMaterial({ map: marble, color: '#d8c7ac', roughness: 0.6 });
  [-1.62, 1.62].forEach((x) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 4.2, 32), pillarMat);
    p.position.set(x, 0.3, 0.25);
    p.castShadow = true;
    scene.add(p);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.19, 0.22, 32), goldMat);
    cap.position.set(x, 2.5, 0.25);
    scene.add(cap);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.2, 32), goldMat);
    base.position.set(x, -1.68, 0.25);
    scene.add(base);
  });

  // reflective marble floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ map: marble, color: '#9e8478', roughness: 0.3, metalness: 0.05 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -HOLE_H - 0.05;
  floor.receiveShadow = true;
  scene.add(floor);

  /* ── the doors ── */
  await breathe();
  const dt = doorTextures();
  await breathe();
  const mirror = (t: THREE.Texture) => {
    const c = t.clone();
    c.wrapS = THREE.RepeatWrapping;
    c.repeat.x = -1;
    c.offset.x = 1;
    c.needsUpdate = true;
    return c;
  };
  type Maps = { map: THREE.Texture; bumpMap: THREE.Texture; metalnessMap: THREE.Texture; roughnessMap: THREE.Texture };
  const faceMat = (m: Maps) =>
    new THREE.MeshStandardMaterial({ map: m.map, bumpMap: m.bumpMap, bumpScale: 3, metalnessMap: m.metalnessMap, roughnessMap: m.roughnessMap, metalness: 1, roughness: 1 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: '#3a0a12', roughness: 0.6 });
  const liningMat = new THREE.MeshStandardMaterial({ color: '#efe3cb', roughness: 0.85 });
  const frontL = faceMat(dt);
  const frontR = faceMat({ map: mirror(dt.map), bumpMap: mirror(dt.bumpMap), metalnessMap: mirror(dt.metalnessMap), roughnessMap: mirror(dt.roughnessMap) });
  const doorGeo = new THREE.BoxGeometry(DOOR_W, DOOR_H, DOOR_T);

  const sealTex = sealTextures();
  await breathe();
  const R = 0.57;
  for (const t of [sealTex.map, sealTex.bumpMap, sealTex.metalnessMap, sealTex.roughnessMap, sealTex.emissiveMap]) {
    t.repeat.set(1 / (2 * R), 1 / (2 * R));
    t.offset.set(0.5, 0.5);
    t.anisotropy = aniso;
  }
  const sealFace = new THREE.MeshStandardMaterial({
    map: sealTex.map,
    bumpMap: sealTex.bumpMap,
    bumpScale: 1.2,
    metalnessMap: sealTex.metalnessMap,
    roughnessMap: sealTex.roughnessMap,
    metalness: 1,
    roughness: 1,
    // the enamel is softly lit from within, so the logo reads clearly in the candle-lit hall
    emissive: '#ffffff',
    emissiveMap: sealTex.emissiveMap,
    emissiveIntensity: 0.34,
  });
  const sealSide = new THREE.MeshStandardMaterial({ color: '#b8861c', metalness: 0.9, roughness: 0.4 });

  const makeDoor = (side: 'left' | 'right') => {
    const hinge = new THREE.Group();
    hinge.position.set(side === 'left' ? -DOOR_W : DOOR_W, 0, 0);
    const mesh = new THREE.Mesh(doorGeo, [edgeMat, edgeMat, edgeMat, edgeMat, side === 'left' ? frontL : frontR, liningMat]);
    mesh.position.x = side === 'left' ? DOOR_W / 2 : -DOOR_W / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hinge.add(mesh);
    const knock = createKnocker();
    knock.pivot.position.set(side === 'left' ? DOOR_W - 0.14 : -DOOR_W + 0.14, 0.52, DOOR_T / 2 + 0.035);
    hinge.add(knock.pivot);
    const half = new THREE.Mesh(sealHalf(side, R), [sealFace, sealSide]);
    half.position.set(side === 'left' ? DOOR_W : -DOOR_W, SEAL_Y, DOOR_T / 2 + 0.005);
    hinge.add(half);
    scene.add(hinge);
    return { hinge, half, ring: knock.ring };
  };
  const L = makeDoor('left');
  const Rt = makeDoor('right');

  /* ── candles on the floor ── */
  const flames: THREE.Sprite[] = [];
  const flameTex = radialSprite('rgba(255,230,160,1)', 'rgba(255,120,30,0)');
  [-1.95, 1.95].forEach((x) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.34, 24), new THREE.MeshStandardMaterial({ color: '#f6ead2', roughness: 0.5 }));
    c.position.set(x, -HOLE_H + 0.12, 0.9);
    scene.add(c);
    const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    f.position.set(x, -HOLE_H + 0.38, 0.9);
    f.scale.set(0.16, 0.3, 1);
    scene.add(f);
    flames.push(f);
  });

  /* ── lights ── */
  scene.add(new THREE.HemisphereLight('#ffd7a8', '#1a0508', 0.18));
  const key = new THREE.SpotLight('#ffd9a0', 30, 20, 0.42, 0.9, 2);
  key.position.set(0.4, 3.6, 6);
  key.target.position.set(0, 0, 0);
  scene.add(key, key.target);
  const candles = [-1.95, 1.95].map((x) => {
    const l = new THREE.PointLight('#ff9a3c', 2.2, 6, 2);
    l.position.set(x, -HOLE_H + 0.5, 1.05);
    scene.add(l);
    return l;
  });
  const rim = new THREE.PointLight('#ffe9c4', 0, 6, 2);
  rim.position.set(0, 0.3, -0.5);
  scene.add(rim);

  // light from inside the palace: spills out across the floor in the shape of the doorway
  const spill = new THREE.SpotLight('#ffdca6', 0, 16, 0.62, 0.45, 1.4);
  spill.position.set(0, 1.7, -3.3);
  spill.target.position.set(0, -HOLE_H, 3.6);
  spill.castShadow = true;
  spill.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024);
  spill.shadow.camera.near = 0.5;
  spill.shadow.camera.far = 14;
  spill.shadow.bias = -0.0006;
  spill.shadow.normalBias = 0.02;
  // no light comes through until the doors open, so its shadow is only needed once before that
  spill.shadow.autoUpdate = false;
  spill.shadow.needsUpdate = true;
  scene.add(spill, spill.target);
  await breathe();

  /* -- life: petals, garlands, lanterns, rays -- */
  const petals = createPetals(small ? 110 : 170);
  scene.add(petals.mesh);
  const garlands = createGarlands(HOLE_W, HOLE_H);
  scene.add(garlands.group);
  const lanterns = createLanterns([-2.45, 2.45], 3.4);
  scene.add(lanterns.group);
  const rays = createRays();
  rays.group.position.y = -0.2;
  scene.add(rays.group);

  /* ── gold dust ── */
  const N = 360;
  const pos = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 5;
    pos[i * 3 + 1] = Math.random() * 5 - 2;
    pos[i * 3 + 2] = Math.random() * 5 - 1.5;
    vel[i * 3] = (Math.random() - 0.5) * 0.002;
    vel[i * 3 + 1] = Math.random() * 0.002 + 0.0008;
    vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.PointsMaterial({ size: 0.045, map: radialSprite('rgba(255,240,200,1)', 'rgba(255,200,120,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: '#ffd98a', opacity: 0.35 });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* ── post ── */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.3, 0.55, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const film = createFilmPass();
  composer.addPass(film);

  /* ── framing ── */
  let zStart = 7;
  let zEnd = 1.5;
  const fit = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const a = w / h;
    // start: show the whole arched doorway with a little wall around it
    zStart = Math.max(5.6 / (2 * tanHalf), 2.9 / (2 * tanHalf * a));
    // end: the painting fills the frame exactly like the page behind it (object-cover)
    const stageA = Math.min(a, 0.68);
    const visH = stageA < PAINT_W / PAINT_H ? PAINT_H : PAINT_W / stageA;
    zEnd = PAINT_Z + visH / (2 * tanHalf);
  };
  fit();
  window.addEventListener('resize', fit);

  // most of the hall never moves: no need to work out its position again on every frame
  const moves = new Set<THREE.Object3D>([L.hinge, Rt.hinge, garlands.group, lanterns.group, ...flames]);
  scene.traverse((o) => {
    for (let p: THREE.Object3D | null = o; p; p = p.parent) if (moves.has(p)) return;
    o.updateMatrix();
    o.matrixAutoUpdate = false;
  });

  /* ── warm-up: shaders compile in the background and textures go up one by one ── */
  renderer.setRenderTarget(composer.readBuffer);
  for (const part of scene.children) {
    let lit = false;
    part.traverse((o) => void (lit ||= (o as THREE.Light).isLight));
    if (lit) continue; // compiled with the whole scene below
    renderer.compile(part, camera, scene);
    await breathe();
  }
  await renderer.compileAsync(scene, camera);
  const quads = new THREE.Scene();
  for (const m of [bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial, bloom.blendMaterial]) quads.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m));
  await renderer.compileAsync(quads, camera);
  renderer.setRenderTarget(null);
  const textures = new Set<THREE.Texture>();
  scene.traverse((o) => {
    const m = (o as THREE.Mesh).material;
    for (const mm of Array.isArray(m) ? m : m ? [m] : []) for (const v of Object.values(mm)) if (v instanceof THREE.Texture && v.image) textures.add(v);
  });
  for (const t of textures) {
    renderer.initTexture(t);
    await breathe();
  }

  /* ── animation ── */
  let openedAt = -1;
  let done = false;
  let raf = 0;
  let t = 3.4; // the camera has already arrived when the doors are first seen
  let last = 0;
  let count = 0;
  let slow = 0;
  let light = 1; // 2 on phones that still struggle: fewer petals, shadows refreshed half as often
  const tmp = new THREE.Vector3();

  const draw = (dt: number) => {
    t += dt;
    count++;
    const o = openedAt < 0 ? -1 : t - openedAt;
    // opening shot: crane down and in towards the doors
    const intro = ease(clamp01(t / 3.4));

    // candle flicker
    candles.forEach((l, i) => (l.intensity = 2.2 + Math.sin(t * 9 + i * 2) * 0.3 + Math.sin(t * 23 + i) * 0.2));
    flames.forEach((f, i) => f.scale.set(0.15 + Math.sin(t * 11 + i) * 0.01, 0.3 + Math.sin(t * 7 + i * 3) * 0.03, 1));

    // seal cracks, doors swing, camera dollies
    const crack = o < 0 ? 0 : ease(clamp01(o / 0.35));
    L.half.rotation.z = crack * 0.14;
    Rt.half.rotation.z = -crack * 0.14;
    L.half.position.x = DOOR_W - crack * 0.02;
    Rt.half.position.x = -DOOR_W + crack * 0.02;
    const swing = o < 0 ? 0 : ease(clamp01((o - 0.35) / 2.7));
    L.hinge.rotation.y = swing * 1.95;
    Rt.hinge.rotation.y = -swing * 1.95;
    const dolly = o < 0 ? 0 : ease(clamp01((o - 0.8) / 3.1));
    const zPre = zStart + (1 - intro) * 2.8;
    const yPre = 0.32 + (1 - intro) * 1.25;
    // the camera only moves forward: no swaying, and nothing follows the mouse or the phone's tilt
    camera.position.set(0, yPre * (1 - dolly), THREE.MathUtils.lerp(zPre, zEnd, dolly));
    tmp.set(0, (0.3 + (1 - intro) * 0.35) * (1 - dolly), PAINT_Z);
    camera.lookAt(tmp);
    // knocker rings jolt and swing as the doors start moving
    const knockSwing = o < 0.35 ? Math.sin(t * 1.3) * 0.02 : Math.sin((o - 0.35) * 8) * Math.exp(-(o - 0.35) * 1.4) * 0.7;
    L.ring.rotation.x = knockSwing;
    Rt.ring.rotation.x = knockSwing * 0.9;

    // light & bloom
    // a short warm burst as the doors part, fading before the camera reaches the painting
    const pour = o < 0 ? 0 : clamp01((o - 0.3) / 0.6) * (1 - clamp01((o - 1.3) / 1.1));
    glowMat.opacity = pour * 0.45;
    seamMat.opacity = o < 0 ? 0.0 : clamp01(o / 0.3) * (1 - swing);
    rim.intensity = pour * 3;
    bloom.strength = 0.3 + pour * 0.4;
    // no bloom on the painting as the camera arrives, so it stays crisp
    bloom.threshold = 0.9 + 0.6 * dolly;
    dustMat.opacity = 0.35 + pour * 0.6;
    // soft shadows do not need redrawing on every single frame
    renderer.shadowMap.needsUpdate = count === 1 || count % ((o < 0 ? 4 : 2) * light) === 0;
    if (o >= 0) spill.shadow.autoUpdate = true;
    spill.intensity = o < 0 ? 0 : 55 * clamp01((o - 0.35) / 1.2) * (1 - 0.4 * dolly);

    // petals, garlands and lanterns catch the gust from the doorway
    const gust = o < 0 ? 0 : clamp01((o - 0.5) / 0.4) * (1 - clamp01((o - 2.3) / 1.4));
    petals.update(dt, t, gust, -HOLE_H - 0.05);
    garlands.update(t, gust);
    lanterns.update(t, gust);
    rays.update(t, o < 0 ? 0 : clamp01((o - 0.5) / 0.6) * (1 - clamp01((o - 2.4) / 1.2)));
    film.uniforms.time.value = t;
    film.uniforms.vignette.value = 0.55 * (1 - dolly * 0.85);

    // dust drifts; after opening it streams out of the doorway toward the camera
    const p = dustGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      let x = p.getX(i) + vel[i * 3],
        y = p.getY(i) + vel[i * 3 + 1],
        z = p.getZ(i) + vel[i * 3 + 2] + (o > 0.4 ? 0.012 * pour : 0);
      if (y > 3.2 || z > 6) {
        y = -2 + Math.random() * 0.5;
        z = o > 0.4 ? -1.5 + Math.random() : Math.random() * 5 - 1.5;
        x = (Math.random() - 0.5) * (o > 0.4 ? 2 : 5);
      }
      p.setXYZ(i, x, y, z);
    }
    p.needsUpdate = true;

    composer.render();

    if (o > 3.5 && !done) {
      done = true;
      opts.onDone();
    }
  };
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const gap = last ? now - last : 16;
    last = now;
    // slower phones: draw a little less sharply rather than stutter (settled before the doors open)
    if (openedAt < 0 && count > 8) {
      slow += gap;
      if ((count - 8) % 24 === 0) {
        if (slow / 24 > 21) {
          if (ratio > 0.9) {
            ratio = Math.max(0.9, ratio * 0.75);
            renderer.setPixelRatio(ratio);
            composer.setPixelRatio(ratio);
            fit();
          }
          light = 2;
          petals.mesh.count = 60;
        }
        slow = 0;
      }
    }
    draw(Math.min(gap / 1000, 0.1));
  };
  draw(0);

  return {
    // only runs once the trailer has made way for it
    start: () => {
      if (!raf) raf = requestAnimationFrame(frame);
    },
    stop: () => cancelAnimationFrame(raf),
    open: () => {
      if (openedAt < 0) openedAt = t;
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
      composer.dispose();
      room.dispose();
      renderer.dispose();
      pmrem.dispose();
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mm) => {
          Object.values(mm).forEach((v) => v instanceof THREE.Texture && v.dispose());
          mm.dispose();
        });
      });
    },
  };
}
