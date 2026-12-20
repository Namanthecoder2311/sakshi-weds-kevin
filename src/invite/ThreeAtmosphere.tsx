// Real-time 3D WebGL atmosphere: depth-layered Himalayan snow, glowing golden diya embers,
// and 3D-tumbling cherry & jasmine petals that respond gently to scroll and pointer parallax.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function makeSoftCircleTexture(innerColor: string, midColor: string) {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.45, midColor);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function makePetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.14);
  shape.bezierCurveTo(0.11, -0.05, 0.13, 0.08, 0, 0.15);
  shape.bezierCurveTo(-0.13, 0.08, -0.11, -0.05, 0, -0.14);
  return new THREE.ShapeGeometry(shape, 6);
}

export function ThreeAtmosphere() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const mobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 40);
    camera.position.set(0, 0, 10);

    // Textures
    const snowTex = makeSoftCircleTexture('rgba(255,255,255,0.95)', 'rgba(235,242,255,0.45)');
    const emberTex = makeSoftCircleTexture('rgba(255,244,195,1)', 'rgba(255,196,86,0.55)');

    // 1. 3D Depth Snowflakes
    const snowCount = mobile ? 55 : 110;
    const snowPos = new Float32Array(snowCount * 3);
    const snowVel = new Float32Array(snowCount * 2); // speedY, phase
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 18;
      snowPos[i * 3 + 1] = (Math.random() - 0.5) * 13;
      snowPos[i * 3 + 2] = -6 + Math.random() * 10;
      snowVel[i * 2] = 0.25 + Math.random() * 0.45;
      snowVel[i * 2 + 1] = Math.random() * Math.PI * 2;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snowMat = new THREE.PointsMaterial({
      size: mobile ? 0.18 : 0.16,
      map: snowTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    // 2. 3D Rising Golden Diya Embers / Stardust
    const emberCount = mobile ? 32 : 68;
    const emberPos = new Float32Array(emberCount * 3);
    const emberVel = new Float32Array(emberCount * 2);
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 16;
      emberPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      emberPos[i * 3 + 2] = -4 + Math.random() * 8;
      emberVel[i * 2] = 0.18 + Math.random() * 0.38;
      emberVel[i * 2 + 1] = Math.random() * Math.PI * 2;
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    const emberMat = new THREE.PointsMaterial({
      size: mobile ? 0.22 : 0.2,
      map: emberTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const emberPoints = new THREE.Points(emberGeo, emberMat);
    scene.add(emberPoints);

    // 3. 3D Tumbling Cherry & Jasmine Petals
    const petalCount = mobile ? 14 : 26;
    const petalGeo = makePetalGeometry();
    const petalColors = [0xf6a6c1, 0xffd7e5, 0xfff8f2, 0xf285a8];
    const petalMats = petalColors.map(
      (c) =>
        new THREE.MeshBasicMaterial({
          color: c,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
        }),
    );
    const petals: {
      mesh: THREE.Mesh;
      vy: number;
      vx: number;
      rx: number;
      ry: number;
      rz: number;
      phase: number;
    }[] = [];
    for (let i = 0; i < petalCount; i++) {
      const mesh = new THREE.Mesh(petalGeo, petalMats[i % petalMats.length]);
      mesh.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 12, -2 + Math.random() * 6);
      const s = 0.75 + Math.random() * 0.7;
      mesh.scale.set(s, s, s);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      scene.add(mesh);
      petals.push({
        mesh,
        vy: 0.28 + Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.16,
        rx: (Math.random() - 0.5) * 1.6,
        ry: (Math.random() - 0.5) * 1.9,
        rz: (Math.random() - 0.5) * 1.1,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Parallax & scroll velocity tracking
    let targetX = 0;
    let targetY = 0;
    let lastScroll = window.scrollY;
    let scrollBoost = 0;

    const onPointer = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.75;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    const onScroll = () => {
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      scrollBoost = Math.max(-2.4, Math.min(2.4, scrollBoost + dy * 0.008));
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let raf = 0;
    let prev = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) {
        prev = now;
        return;
      }
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      elapsed += dt;
      scrollBoost *= 0.92;

      // Smooth 3D camera parallax
      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (targetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      // Update snow
      const sArr = snowGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < snowCount; i++) {
        const idx = i * 3;
        const speed = snowVel[i * 2];
        const phase = snowVel[i * 2 + 1];
        sArr[idx] += Math.sin(elapsed * 0.8 + phase) * 0.22 * dt;
        sArr[idx + 1] -= (speed + Math.max(0, scrollBoost) * 0.45) * dt;
        if (scrollBoost < 0) sArr[idx + 1] -= scrollBoost * 0.35 * dt;
        if (sArr[idx + 1] < -6.8) {
          sArr[idx + 1] = 6.8;
          sArr[idx] = (Math.random() - 0.5) * 18;
        } else if (sArr[idx + 1] > 6.8) {
          sArr[idx + 1] = -6.8;
        }
      }
      snowGeo.attributes.position.needsUpdate = true;

      // Update golden embers
      const eArr = emberGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < emberCount; i++) {
        const idx = i * 3;
        const speed = emberVel[i * 2];
        const phase = emberVel[i * 2 + 1];
        eArr[idx] += Math.cos(elapsed * 0.9 + phase) * 0.26 * dt;
        eArr[idx + 1] += speed * dt - scrollBoost * 0.32 * dt;
        if (eArr[idx + 1] > 6.4) {
          eArr[idx + 1] = -6.4;
          eArr[idx] = (Math.random() - 0.5) * 16;
        } else if (eArr[idx + 1] < -6.4) {
          eArr[idx + 1] = 6.4;
        }
      }
      emberGeo.attributes.position.needsUpdate = true;
      emberMat.opacity = 0.58 + Math.sin(elapsed * 2.1) * 0.14;

      // Update 3D petals
      for (const p of petals) {
        p.mesh.position.y -= (p.vy + Math.max(0, scrollBoost) * 0.25) * dt;
        p.mesh.position.x += (p.vx + Math.sin(elapsed * 1.1 + p.phase) * 0.32) * dt;
        p.mesh.rotation.x += p.rx * dt;
        p.mesh.rotation.y += p.ry * dt;
        p.mesh.rotation.z += p.rz * dt;
        if (p.mesh.position.y < -6.5) {
          p.mesh.position.y = 6.5;
          p.mesh.position.x = (Math.random() - 0.5) * 15;
        }
      }

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      snowGeo.dispose();
      snowMat.dispose();
      snowTex.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      emberTex.dispose();
      petalGeo.dispose();
      petalMats.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden />;
}
