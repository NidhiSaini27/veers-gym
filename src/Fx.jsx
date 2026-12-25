import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const VIDEO = 'https://assets.mixkit.co/active_storage/video_items/100538/1725384701/100538-video-720.mp4';
export function Dumbbell3D() {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current; let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 50), g = new THREE.Group(), pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment()).texture; cam.position.z = 8;
    const add = (r, h, x, color) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40), new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: .25 })); m.rotation.z = Math.PI / 2; m.position.x = x; g.add(m); };
    add(.22, 4, 0, 0xcccccc); [-1, 1].forEach(s => { add(1.3, .4, s * 1.5, 0x333333); add(1.05, .35, s * 1.95, 0xff3030); add(.35, .25, s * 2.3, 0xcccccc); });
    scene.add(g); el.appendChild(renderer.domElement);
    const size = () => { renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix(); };
    let mx = 0, my = 0; const move = e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    size(); addEventListener('resize', size); addEventListener('pointermove', move);
    renderer.setAnimationLoop(t => { g.rotation.y = (still ? .5 : t / 1800) + mx * 2; g.rotation.x = my + scrollY / 600; g.rotation.z = .25; renderer.render(scene, cam); });
    return () => { removeEventListener('resize', size); removeEventListener('pointermove', move); renderer.setAnimationLoop(null); renderer.dispose(); el.innerHTML = ''; };
  }, []);
  return <div className="bell" ref={ref} aria-hidden="true" />;
}

export function Stack({ items }) {
  const [i, setI] = useState(0), n = items.length;
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % n), 2800); return () => clearInterval(t); }, [n]);
  return <div className="stack">{items.map(([title, text, src], k) => {
    let d = (k - i + n) % n; if (d > n / 2) d -= n;
    return <button key={title} onClick={() => setI(k)} style={{ '--d': d, zIndex: 9 - Math.abs(d), opacity: Math.abs(d) > 1 ? .25 : 1 }}><img src={src} alt={title} /><span><b>{title}</b>{text}</span></button>;
  })}</div>;
}

const GOALS = { 'Try it out': 'Single PT Session', 'Train every week': 'Monthly PT Plan' };
export function Finder() {
  const [g, setG] = useState('');
  return <div className="finder"><h3>What’s your goal?</h3><div className="chips">{Object.keys(GOALS).map(k => <button key={k} aria-pressed={g === k} onClick={() => setG(k)}>{k}</button>)}</div>
    {g && <Link className="btn lime" to={`/book?plan=${encodeURIComponent(GOALS[g])}`}>Book the {GOALS[g]}</Link>}</div>;
}
