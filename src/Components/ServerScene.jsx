import { useEffect, useRef } from 'react';
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, Object3D, Color,
  BoxGeometry, MeshStandardMaterial, MeshBasicMaterial, AmbientLight, DirectionalLight, PointLight,
  SRGBColorSpace,
} from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ACCENT = 0x8b9dff;
const BLADES = 12;
const FRAME_MS = 1000 / 30; // cap at ~30fps; the scene is ambient, not interactive

/**
 * Lightweight hero visual: a small low-poly server rack.
 * - ~8 draw calls (blades and LEDs are instanced), no shadows, DPR capped at 1.5
 * - only renders while on screen (IntersectionObserver) and the tab is visible
 * - scroll drives rotation through GSAP ScrollTrigger (scrubbed, no per-scroll React state)
 * - respects prefers-reduced-motion (renders on demand only)
 */
export default function ServerScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the CSS backdrop alone is a fine hero
    }
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';

    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0.2, 9);

    scene.add(new AmbientLight(0xffffff, 0.55));
    const key = new DirectionalLight(0xffffff, 1.4);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new PointLight(ACCENT, 28, 14);
    rim.position.set(-3.5, 1.5, 3);
    scene.add(rim);

    // ── Materials ─────────────────────────────────────────────────────────
    const shell = new MeshStandardMaterial({ color: 0x151a26, metalness: 0.7, roughness: 0.4 });
    const bladeMat = new MeshStandardMaterial({ color: 0x1d2433, metalness: 0.6, roughness: 0.45 });
    const accentMat = new MeshStandardMaterial({ color: ACCENT, metalness: 0.4, roughness: 0.5, emissive: ACCENT, emissiveIntensity: 0.35 });
    const ledMat = new MeshBasicMaterial({ color: 0xffffff });

    // ── Rack ──────────────────────────────────────────────────────────────
    const W = 2.2, H = 3.6, D = 1.3, T = 0.07;
    const rack = new Group();
    scene.add(rack);

    const part = (w, h, d, mat, x, y, z) => {
      const m = new Mesh(new BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      rack.add(m);
    };
    part(W, T, D, shell, 0, H / 2, 0);          // top
    part(W, T, D, shell, 0, -H / 2, 0);         // bottom
    part(T, H, D, shell, -W / 2, 0, 0);         // left
    part(T, H, D, shell, W / 2, 0, 0);          // right
    part(W, H, T, shell, 0, 0, -D / 2);         // back
    part(W, 0.035, D + 0.01, accentMat, 0, H / 2 - 0.1, 0); // accent stripe

    // Blades: one instanced mesh
    const innerH = H - 0.4;
    const pitch = innerH / BLADES;
    const dummy = new Object3D();
    const blades = new InstancedMesh(new BoxGeometry(W - 0.2, pitch - 0.05, D - 0.12), bladeMat, BLADES);
    for (let i = 0; i < BLADES; i++) {
      dummy.position.set(0, -innerH / 2 + pitch * (i + 0.5), 0);
      dummy.updateMatrix();
      blades.setMatrixAt(i, dummy.matrix);
    }
    rack.add(blades);

    // LEDs: two per blade, one instanced mesh with per-instance colour
    const ledGeo = new BoxGeometry(0.05, 0.05, 0.02);
    const leds = new InstancedMesh(ledGeo, ledMat, BLADES * 2);
    const base = new Color(ACCENT);
    const dim = new Color(0x2a3350);
    const white = new Color(0xe6e9f2);
    for (let i = 0; i < BLADES; i++) {
      for (let j = 0; j < 2; j++) {
        dummy.position.set(-0.8 + j * 0.14, -innerH / 2 + pitch * (i + 0.5), D / 2 - 0.05);
        dummy.updateMatrix();
        leds.setMatrixAt(i * 2 + j, dummy.matrix);
        leds.setColorAt(i * 2 + j, base);
      }
    }
    rack.add(leds);

    // Drive-bay slits per blade (instanced)
    const slits = new InstancedMesh(new BoxGeometry(0.7, 0.03, 0.02), shell, BLADES);
    for (let i = 0; i < BLADES; i++) {
      dummy.position.set(0.45, -innerH / 2 + pitch * (i + 0.5), D / 2 - 0.05);
      dummy.updateMatrix();
      slits.setMatrixAt(i, dummy.matrix);
    }
    rack.add(slits);

    // ── Pose / scroll ─────────────────────────────────────────────────────
    const pose = { rotY: -0.55, rotX: 0.05, camZ: 9 };
    rack.rotation.set(pose.rotX, pose.rotY, 0);

    const trigger = ScrollTrigger.create({
      trigger: host.closest('section') ?? host,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6,
      animation: gsap.to(pose, { rotY: 0.45, rotX: 0.18, camZ: 11, ease: 'none' }),
      onUpdate: () => { if (reduced) draw(performance.now()); },
    });

    // ── Sizing (observe the host, not the window) ─────────────────────────
    let fit = 1; // pull the camera back on narrow/portrait hosts so the rack never clips
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      fit = Math.max(1, 0.7 / (w / h));
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(() => { resize(); if (reduced) draw(performance.now()); });
    ro.observe(host);
    resize();

    // ── Render loop (only while visible) ──────────────────────────────────
    let visible = true;
    let raf = 0;
    let last = 0;

    function draw(now) {
      const t = now / 1000;
      const sway = reduced ? 0 : Math.sin(t * 0.5) * 0.04;
      rack.rotation.y = pose.rotY + sway;
      rack.rotation.x = pose.rotX;
      camera.position.z = pose.camZ * fit;
      camera.lookAt(0, 0, 0);

      if (!reduced) {
        for (let i = 0; i < leds.count; i++) {
          const on = Math.sin(t * (1.2 + (i % 5) * 0.37) + i * 1.7) > -0.2;
          leds.setColorAt(i, on ? (i % 7 === 0 ? white : base) : dim);
        }
        leds.instanceColor.needsUpdate = true;
      }
      renderer.render(scene, camera);
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now);
    };
    const start = () => { if (!raf && !reduced) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(host);
    draw(performance.now());
    if (visible) start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      trigger.animation?.kill();
      trigger.kill();
      scene.traverse((o) => { o.geometry?.dispose(); });
      [shell, bladeMat, accentMat, ledMat].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="h-full w-full" aria-hidden="true" />;
}
