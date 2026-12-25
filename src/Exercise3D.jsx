import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Each move is two poses: joint positions as [x, y]. The figure eases between them.
// h head, n neck, p hips, e elbow, w hand, k knee, f foot. A second letter "2" = far side if it differs.
const MOVES = {
  Chest: { yaw: .15, gap: .35, a: { h: [1.45, 1.55], n: [1.05, 1.35], p: [-.2, .9], e: [1.0, .7], w: [1.05, .05], k: [-.9, .55], f: [-1.6, .12] },
    b: { h: [1.5, .72], n: [1.1, .55], p: [-.2, .45], e: [.55, .65], w: [1.05, .05], k: [-.9, .3], f: [-1.6, .12] } },
  Back: { yaw: .2, gap: .35, bell: true, a: { h: [1.1, 2.0], n: [.75, 1.85], p: [-.4, 1.45], e: [.8, 1.25], w: [.85, .65], k: [-.1, .8], f: [-.35, .05] },
    b: { h: [1.1, 2.0], n: [.75, 1.85], p: [-.4, 1.45], e: [.05, 2.05], w: [.3, 1.45], k: [-.1, .8], f: [-.35, .05] } },
  Shoulders: { yaw: 1.35, gap: .42, bell: true, front: true, a: { h: [0, 2.75], n: [0, 2.35], p: [0, 1.35], e: [.95, 1.95], w: [.9, 2.6], k: [.34, .7], f: [.42, .05] },
    b: { h: [0, 2.75], n: [0, 2.35], p: [0, 1.35], e: [.7, 2.9], w: [.45, 3.55], k: [.34, .7], f: [.42, .05] } },
  Arms: { yaw: .6, gap: .4, bell: true, a: { h: [0, 2.75], n: [0, 2.35], p: [0, 1.35], e: [.02, 1.65], w: [.12, .95], k: [.04, .7], f: [0, .05] },
    b: { h: [0, 2.75], n: [0, 2.35], p: [0, 1.35], e: [.02, 1.65], w: [.5, 2.2], k: [.04, .7], f: [0, .05] } },
  Core: { yaw: .15, gap: .35, hold: true, a: { h: [1.4, 1.02], n: [1.02, .85], p: [-.2, .65], e: [1.02, .1], w: [1.6, .1], k: [-.9, .4], f: [-1.6, .12] },
    b: { h: [1.4, 1.08], n: [1.02, .9], p: [-.2, .7], e: [1.02, .1], w: [1.6, .1], k: [-.9, .43], f: [-1.6, .12] } },
  Legs: { yaw: .45, gap: .4, bell: true, a: { h: [0, 2.75], n: [0, 2.35], p: [0, 1.35], e: [.2, 1.75], w: [.45, 2.05], k: [.04, .7], f: [0, .05] },
    b: { h: [.15, 1.95], n: [.05, 1.57], p: [-.6, .7], e: [.25, .95], w: [.5, 1.3], k: [.3, .7], f: [0, .05] } }
};

export default function Exercise3D({ muscle, play }) {
  const ref = useRef(), state = useRef({ muscle, start: 0 });
  useEffect(() => { state.current = { muscle, start: performance.now() }; }, [muscle, play]);
  useEffect(() => {
    const el = ref.current; let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { el.textContent = '3D preview needs WebGL.'; return; }
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 50), man = new THREE.Group();
    cam.position.set(0, 2.5, 7); cam.lookAt(0, 1.6, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x331111, 2.2));
    const sun = new THREE.DirectionalLight(0xffe5d8, 2.8); sun.position.set(2, 5, 6); scene.add(sun);
    const rim = new THREE.DirectionalLight(0xff3030, 1.1); rim.position.set(-4, 2, -3); scene.add(rim);
    const mat = (c, roughness = .58, metalness = .04) => new THREE.MeshStandardMaterial({ color: c, roughness, metalness });
    const skin = mat(0xc99170), skinLight = mat(0xdba889), red = mat(0xb91f28), redLight = mat(0xe52b35), dark = mat(0x17191d), shoeMat = mat(0x090a0c);
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, .07, 64), mat(0x202124)); floor.position.y = -.08; man.add(floor);
    const ball = (r, m, scale = [1,1,1]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), m); b.scale.set(...scale); man.add(b); return b; };
    const up = new THREE.Vector3(0, 1, 0);
    const limb = (r, m) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r * .78, r, 1, 24, 1), m); c.castShadow = true; c.receiveShadow = true; man.add(c); const ends = [ball(r, m), ball(r * .78, m)];
      return (a, b) => { const d = b.clone().sub(a), len = d.length(); c.position.copy(a).addScaledVector(d, .5); c.scale.set(1, len, 1); c.quaternion.setFromUnitVectors(up, d.normalize()); ends[0].position.copy(a); ends[1].position.copy(b); }; };
    const head = ball(.255, skin, [.88,1.12,.88]), hair = ball(.245, dark, [.92,.48,.92]);
    const neck = ball(.105, skin, [.9,1.25,.9]);
    const torso = limb(.29, red), hips = limb(.19, dark), shoulders = limb(.145, redLight);
    const shorts = ball(.22, dark, [1.5,.72,1.05]);
    const chestMark = new THREE.Mesh(new THREE.BoxGeometry(.035,.3,.025), redLight); man.add(chestMark);
    const shoes = [ball(.13, shoeMat, [1.55,.58,1]), ball(.13, shoeMat, [1.55,.58,1])];
    const sides = [1, -1].map(s => {
      const bell = new THREE.Group();
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .6, 12), dark); bar.rotation.x = Math.PI / 2; bell.add(bar);
      [-.3, .3].forEach(z => { const d = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .13, 24), red); d.rotation.x = Math.PI / 2; d.position.z = z; bell.add(d); });
      man.add(bell);
      return { s, bell, upper: limb(.125, skin), fore: limb(.095, skinLight), thigh: limb(.17, dark), shin: limb(.115, skin) };
    });
    scene.add(man); el.appendChild(renderer.domElement);
    const size = () => { renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix(); };
    size(); const watch = new ResizeObserver(size); watch.observe(el);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setAnimationLoop(now => {
      const { muscle, start } = state.current, mv = MOVES[muscle];
      const t = still ? 0 : (1 - Math.cos(Math.max(0, now - start) / (mv.hold ? 2400 : 1400) * Math.PI * 2)) / 2;
      const at = (j, z = 0, side = 1) => {
        const x = mv.a[j][0] + (mv.b[j][0] - mv.a[j][0]) * t, y = mv.a[j][1] + (mv.b[j][1] - mv.a[j][1]) * t;
        // "front" moves (press) spread the arms sideways instead of forwards
        return mv.front ? new THREE.Vector3(0, y, z + x * side) : new THREE.Vector3(x, y, z);
      };
      const n = at('n'), p = at('p');
      head.position.copy(at('h')); hair.position.copy(head.position).add(new THREE.Vector3(0,.19,0));
      neck.position.copy(n.clone().lerp(p,.08)); torso(p, n);
      hips(at('p', mv.gap * .6), at('p', -mv.gap * .6)); shoulders(at('n', mv.gap), at('n', -mv.gap));
      shorts.position.copy(p).add(new THREE.Vector3(0,-.12,0));
      chestMark.position.set(n.x*.1,n.y-.18,.28);
      sides.forEach(({ s, bell, upper, fore, thigh, shin }) => {
        const z = s * mv.gap;
        // the row works one arm; the other hangs still
        const hang = muscle === 'Back' && s < 0;
        const e = hang ? new THREE.Vector3(.8, 1.25, z) : at('e', z, s), w = hang ? new THREE.Vector3(.85, .65, z) : at('w', z, s);
        upper(at('n', z), e); fore(e, w);
        const knee = at('k', z * .7, s), foot = at('f', z * .7, s);
        thigh(at('p', z * .6), knee); shin(knee, foot);
        shoes[s === 1 ? 0 : 1].position.copy(foot).add(new THREE.Vector3(-.08,-.045,.04));
        bell.visible = !!mv.bell && !(muscle === 'Back' && s < 0) && !(muscle === 'Legs' && s < 0);
        bell.position.copy(w); if (muscle === 'Legs') bell.position.z = 0; bell.rotation.y = mv.front ? Math.PI / 2 : 0;
      });
      man.rotation.y = -mv.yaw + (still ? 0 : Math.sin(now / 2600) * .25);
      renderer.render(scene, cam);
    });
    return () => { watch.disconnect(); renderer.setAnimationLoop(null); renderer.dispose(); renderer.forceContextLoss(); el.innerHTML = ''; };
  }, []);
  return <div className="figure" ref={ref} role="img" aria-label={`Animated 3D figure doing a ${muscle.toLowerCase()} exercise`} />;
}
