import React, { useEffect, useRef, useState } from 'react';
import { Media } from './blocks.jsx';

const BASE = import.meta.env.BASE_URL + 'media/';

// Real-time 3D hero visual (glossy gold, red and pearl forms). Shown until you add your own photo or video.
function Scene3D() {
  const host = useRef(null);
  useEffect(() => {
    let dead = false, raf = 0, cleanup = () => {};
    (async () => {
      const THREE = await import('three');
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
      const el = host.current; if (dead || !el) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35;
      el.appendChild(renderer.domElement); renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
      const scene = new THREE.Scene();
      const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100); cam.position.set(0, 0, 11);
      const key = new THREE.DirectionalLight(0xfff1cf, 2.2); key.position.set(4, 5, 6); scene.add(key);
      const fill = new THREE.PointLight(0xffe2a0, 60, 30); fill.position.set(0, 0, 7); scene.add(fill);
      const rim = new THREE.DirectionalLight(0xff5a1f, 1.6); rim.position.set(-6, -2, -3); scene.add(rim);
      const gold = new THREE.MeshPhysicalMaterial({ color: 0xffd36a, metalness: 0.9, roughness: 0.22, clearcoat: 0.8, envMapIntensity: 2.2 });
      const red = new THREE.MeshPhysicalMaterial({ color: 0xc4000f, metalness: 0.15, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08 });
      const pearl = new THREE.MeshPhysicalMaterial({ color: 0xfff6e6, metalness: 0, roughness: 0.08, clearcoat: 1, sheen: 1 });
      const grp = new THREE.Group(); scene.add(grp);
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.25, 0.42, 260, 40, 2, 3), gold); knot.position.set(0.6, 0.1, 0); grp.add(knot);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.07, 24, 200), pearl); ring.rotation.set(1.1, 0.3, 0); grp.add(ring);
      const spec = [[-2.4, 1.6, 0.8, 0.62, red], [2.9, -1.4, 0.4, 0.8, pearl], [-1.6, -1.8, 1.4, 0.42, gold], [3.1, 1.7, -0.6, 0.38, red], [-3.2, -0.2, -0.8, 0.3, pearl], [0.2, 2.5, -1, 0.34, gold], [1.4, -2.5, 1, 0.3, red]];
      const orbs = spec.map(([x, y, z, r, m], i) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 48), m); o.position.set(x, y, z); o.userData = { y, i }; grp.add(o); return o; });
      const resize = () => { const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w / h < 0.9 ? 15 : 11; cam.updateProjectionMatrix(); };
      resize(); const ro = new ResizeObserver(resize); ro.observe(el);
      let px = 0, py = 0, vis = true;
      const mm = (e) => { px = (e.clientX / innerWidth - 0.5); py = (e.clientY / innerHeight - 0.5); };
      addEventListener('pointermove', mm);
      const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { threshold: 0.01 }); io.observe(el);
      const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
      const t0 = performance.now();
      const frame = (n) => {
        raf = requestAnimationFrame(frame);
        if (!vis && !still) return;
        const t = (n - t0) / 1000;
        knot.rotation.x = t * 0.28; knot.rotation.y = t * 0.4;
        ring.rotation.z = t * 0.18;
        orbs.forEach((o) => { o.position.y = o.userData.y + Math.sin(t * 0.8 + o.userData.i) * 0.18; });
        grp.rotation.y += (px * 0.7 - grp.rotation.y) * 0.04; grp.rotation.x += (py * 0.4 - grp.rotation.x) * 0.04;
        renderer.render(scene, cam);
        if (still) cancelAnimationFrame(raf);
      };
      raf = requestAnimationFrame(frame);
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', mm);
        grp.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); [gold, red, pearl].forEach((m) => m.dispose());
        pm.dispose(); renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
      if (dead) cleanup();
    })().catch(() => {});
    return () => { dead = true; cleanup(); };
  }, []);
  return <div className="h3d" ref={host} aria-hidden="true" />;
}

// Uses your own photo or video if public/media/<name>.jpg|mp4 exists, otherwise the 3D scene.
export function HeroVisual({ name, pa = 0 }) {
  const [own, setOwn] = useState(null); // null = checking
  useEffect(() => {
    if (!name) { setOwn(false); return; }
    let live = true;
    const done = (v) => live && setOwn((o) => (o === true ? true : v));
    const im = new Image(); im.onload = () => done(true); im.onerror = () => {}; im.src = `${BASE}${name}.jpg`;
    fetch(`${BASE}${name}.mp4`, { method: 'HEAD' }).then((r) => { if (r.ok && /video/.test(r.headers.get('content-type') || '')) done(true); }).catch(() => {});
    const t = setTimeout(() => done(false), 900);
    return () => { live = false; clearTimeout(t); };
  }, [name]);
  if (own) return <Media pa={pa} name={name} video ratio="auto" />;
  return own === false ? <Scene3D /> : null;
}
