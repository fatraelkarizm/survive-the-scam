// The 3D hostel room: low-poly furniture, a walkable player, and three
// interactive objects (phone, laptop, door) that start each day's scenario.
import * as THREE from 'three';

const COL = {
  bg: '#f6f2ea', floor: '#e4d3b8', plank: '#d9c6a7', wall: '#f3ece0', wallSide: '#eadfcd', trim: '#d6c7ae',
  wood: '#b9875a', woodDark: '#7e5434', ink: '#16151b', blue: '#3b74f0', amber: '#f0a43a', green: '#22a06b',
  sheet: '#fbf8f2', skin: '#c68b5e', hair: '#231d1a', shirt: '#22a06b', pants: '#2c3445', red: '#c8423b',
};

const ROOM = { minX: -4.55, maxX: 4.55, minZ: -3.55, maxZ: 3.7 };
// Furniture footprints the player cannot walk through: [minX, maxX, minZ, maxZ]
const BLOCKS = [
  [-4.95, -2.6, -3.95, -0.6],  // bed
  [0.85, 3.55, -3.95, -2.75],  // desk
  [3.0, 3.75, -2.75, -2.0],    // chair
  [3.95, 4.7, -3.95, -3.2],    // plant
  [-4.95, -4.0, 2.9, 3.95],    // wardrobe
];
const PLAYER_R = 0.3;

const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, flatShading: true, ...extra });

function box(w, h, d, color, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'string' ? mat(color) : color);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COL.bg);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(11, 12, 11);
  camera.lookAt(0, 0.6, 0);
  const camBase = camera.position.clone();

  // ---------- light ----------
  const hemi = new THREE.HemisphereLight('#fff6e8', '#b9a88f', 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff1d6', 2.2);
  sun.position.set(6, 12, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  sun.shadow.bias = -0.0015;
  scene.add(sun);
  const lamp = new THREE.PointLight('#ffb35c', 0, 7, 1.6);
  lamp.position.set(3.2, 1.9, -3.2);
  scene.add(lamp);
  const flash = new THREE.PointLight('#ffffff', 0, 6, 1.5);
  scene.add(flash);

  // ---------- room ----------
  const room = new THREE.Group();
  scene.add(room);

  const floor = box(10, 0.2, 8, COL.floor, 0, -0.1, 0, room);
  for (let i = -4; i <= 4; i += 1.6) box(0.04, 0.01, 8, COL.plank, i, 0.005, 0, room);
  box(10.2, 3.2, 0.2, COL.wall, 0, 1.6, -4.1, room);         // back wall
  box(0.2, 3.2, 8.2, COL.wallSide, -5.1, 1.6, 0, room);      // left wall
  box(10, 0.18, 0.06, COL.trim, 0, 0.09, -3.98, room);       // skirting
  box(0.06, 0.18, 8, COL.trim, -4.98, 0.09, 0, room);

  // window with a small Penang skyline
  const winGlass = box(2.4, 1.5, 0.05, mat('#bfe0ff', { emissive: '#9cc9ff', emissiveIntensity: 0.25 }), -0.4, 1.85, -3.98, room);
  box(2.6, 0.1, 0.12, COL.trim, -0.4, 2.65, -3.95, room);
  box(2.6, 0.1, 0.2, COL.trim, -0.4, 1.05, -3.92, room);
  box(0.06, 1.5, 0.08, COL.trim, -0.4, 1.85, -3.94, room);
  const skyline = [];
  [[-1.4, 0.35], [-1.15, 0.6], [-0.85, 0.45], [-0.15, 0.8], [0.15, 0.5], [0.45, 0.65]].forEach(([x, h]) => {
    skyline.push(box(0.22, h, 0.02, mat('#8fb3d9'), x, 1.12 + h / 2, -3.95, room));
  });

  // poster: Pause. Check. Lock.
  box(0.9, 1.2, 0.03, '#fffdf8', 2.2, 2.0, -3.98, room);
  [[COL.amber, 2.35], [COL.blue, 2.0], [COL.green, 1.65]].forEach(([c, y]) => box(0.6, 0.18, 0.02, c, 2.2, y, -3.95, room));

  // rug
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.03, 40), mat('#efc98c'));
  rug.position.set(0.6, 0.015, 0.6);
  rug.receiveShadow = true;
  room.add(rug);

  // bed
  box(2.3, 0.4, 3.3, COL.woodDark, -3.8, 0.2, -2.3, room);
  box(2.1, 0.25, 3.1, COL.sheet, -3.8, 0.52, -2.3, room);
  box(2.15, 0.12, 2.0, COL.blue, -3.8, 0.68, -1.75, room);
  box(1.3, 0.2, 0.6, '#ffffff', -3.8, 0.74, -3.45, room);
  box(2.3, 0.9, 0.12, COL.woodDark, -3.8, 0.65, -3.95, room);

  // desk, laptop, lamp, chair
  box(2.6, 0.1, 1.1, COL.wood, 2.2, 0.9, -3.35, room);
  [[1.0, -3.8], [3.4, -3.8], [1.0, -2.9], [3.4, -2.9]].forEach(([x, z]) => box(0.08, 0.85, 0.08, COL.woodDark, x, 0.43, z, room));
  box(1.0, 0.04, 0.65, '#c9cbd1', 1.9, 0.97, -3.25, room);
  const laptopScreen = box(1.0, 0.65, 0.04, mat('#2a2d36', { emissive: '#3b74f0', emissiveIntensity: 0.15 }), 1.9, 1.3, -3.58, room);
  laptopScreen.rotation.x = -0.18;
  box(0.06, 0.6, 0.06, COL.ink, 3.2, 1.25, -3.6, room);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.3, 12, 1, true), mat(COL.amber, { side: THREE.DoubleSide }));
  shade.position.set(3.2, 1.6, -3.55);
  room.add(shade);
  const chair = new THREE.Group();
  box(0.7, 0.08, 0.7, COL.ink, 0, 0.5, 0, chair);
  box(0.7, 0.7, 0.08, COL.ink, 0, 0.85, 0.32, chair);
  box(0.08, 0.5, 0.08, '#555', 0, 0.25, 0, chair);
  chair.position.set(3.35, 0, -2.4);
  chair.rotation.y = -0.35;
  room.add(chair);

  // books shelf
  box(1.6, 0.06, 0.35, COL.wood, -1.0 + 4.2, 2.35, -3.85, room);
  [COL.red, COL.blue, COL.amber, COL.green, COL.ink].forEach((c, i) => box(0.12, 0.38 - (i % 2) * 0.08, 0.26, c, 2.6 + i * 0.17, 2.57 - (i % 2) * 0.04, -3.85, room));

  // plant
  box(0.5, 0.5, 0.5, '#d97a4a', 4.3, 0.25, -3.55, room);
  const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 0), mat(COL.green));
  leaf.position.set(4.3, 0.95, -3.55);
  leaf.castShadow = true;
  room.add(leaf);

  // wardrobe + door on the left wall
  box(0.9, 2.4, 1.0, COL.wood, -4.5, 1.2, 3.4, room);
  const door = new THREE.Group();
  box(0.1, 2.3, 1.15, COL.woodDark, 0, 1.15, 0, door);
  const knob = box(0.08, 0.08, 0.08, COL.amber, 0.08, 1.1, 0.4, door);
  knob.castShadow = false;
  door.position.set(-4.97, 0, 1.6);
  room.add(door);
  box(0.12, 2.45, 0.1, COL.trim, -4.95, 1.2, 0.98, room);
  box(0.12, 2.45, 0.1, COL.trim, -4.95, 1.2, 2.22, room);
  box(0.12, 0.1, 1.34, COL.trim, -4.95, 2.4, 1.6, room);

  // phone on the bed
  const phone = new THREE.Group();
  box(0.36, 0.05, 0.66, COL.ink, 0, 0, 0, phone);
  const phoneScreen = box(0.3, 0.01, 0.56, mat('#222', { emissive: '#ffffff', emissiveIntensity: 0 }), 0, 0.03, 0, phone);
  phone.position.set(-3.0, 0.78, -1.4);
  phone.rotation.y = 0.4;
  room.add(phone);

  // ---------- player ----------
  const player = new THREE.Group();
  const body = new THREE.Group();
  player.add(body);
  box(0.5, 0.55, 0.32, COL.shirt, 0, 0.75, 0, body);
  const legL = box(0.18, 0.45, 0.2, COL.pants, -0.12, 0.25, 0, body);
  const legR = box(0.18, 0.45, 0.2, COL.pants, 0.12, 0.25, 0, body);
  box(0.36, 0.45, 0.16, COL.amber, 0, 0.8, -0.24, body); // backpack
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), mat(COL.skin));
  head.position.y = 1.28;
  head.castShadow = true;
  body.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.275, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(COL.hair));
  hair.position.y = 1.32;
  hair.rotation.x = -0.25;
  body.add(hair);
  [-0.09, 0.09].forEach((x) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), mat(COL.ink));
    eye.position.set(x, 1.3, 0.23);
    body.add(eye);
  });
  player.position.set(0.6, 0, 0.8);
  scene.add(player);

  // ---------- hotspots ----------
  const spots = {
    phone: { obj: phone, stand: new THREE.Vector3(-2.15, 0, -1.25), marker: new THREE.Vector3(-3.0, 1.5, -1.4) },
    laptop: { obj: laptopScreen, stand: new THREE.Vector3(1.9, 0, -2.25), marker: new THREE.Vector3(1.9, 2.1, -3.4) },
    door: { obj: door, stand: new THREE.Vector3(-4.05, 0, 1.6), marker: new THREE.Vector3(-4.9, 2.9, 1.6) },
  };
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 32), new THREE.MeshBasicMaterial({ color: COL.amber, transparent: true, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);

  // ---------- state ----------
  let active = null;
  let onArrive = null;
  let frozen = true;
  let target = null;
  const keys = new Set();
  const particles = [];
  let shake = 0;
  let flashT = 0;

  // ---------- input ----------
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  canvas.addEventListener('pointerdown', (e) => {
    if (frozen) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    if (active && raycaster.intersectObject(spots[active].obj, true).length) {
      target = spots[active].stand.clone();
      return;
    }
    const hit = raycaster.intersectObject(floor)[0] || raycaster.intersectObject(rug)[0];
    if (hit) target = new THREE.Vector3(hit.point.x, 0, hit.point.z);
  });
  const KEYMAP = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' };
  window.addEventListener('keydown', (e) => {
    if (frozen || !KEYMAP[e.code]) return;
    keys.add(KEYMAP[e.code]);
    target = null;
    e.preventDefault();
  });
  window.addEventListener('keyup', (e) => keys.delete(KEYMAP[e.code]));

  // ---------- movement ----------
  const blocked = (x, z) =>
    x < ROOM.minX || x > ROOM.maxX || z < ROOM.minZ || z > ROOM.maxZ ||
    BLOCKS.some(([a, b, c, d]) => x > a - PLAYER_R && x < b + PLAYER_R && z > c - PLAYER_R && z < d + PLAYER_R);

  function step(dx, dz) {
    const p = player.position;
    if (!blocked(p.x + dx, p.z)) p.x += dx;
    if (!blocked(p.x, p.z + dz)) p.z += dz;
  }

  const dir = new THREE.Vector3();
  function move(dt, t) {
    dir.set(0, 0, 0);
    // camera looks from +x+z, so "up" on screen is -x-z
    if (keys.has('u')) dir.add({ x: -1, y: 0, z: -1 });
    if (keys.has('d')) dir.add({ x: 1, y: 0, z: 1 });
    if (keys.has('l')) dir.add({ x: -1, y: 0, z: 1 });
    if (keys.has('r')) dir.add({ x: 1, y: 0, z: -1 });
    if (!dir.lengthSq() && target) {
      dir.subVectors(target, player.position).setY(0);
      if (dir.length() < 0.08) { target = null; dir.set(0, 0, 0); }
    }
    const moving = dir.lengthSq() > 0 && !frozen;
    if (moving) {
      dir.normalize();
      const before = player.position.clone();
      step(dir.x * 3.4 * dt, dir.z * 3.4 * dt);
      if (target && player.position.distanceTo(before) < 0.001) target = null; // stuck against furniture
      const want = Math.atan2(dir.x, dir.z);
      let diff = want - player.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      player.rotation.y += diff * Math.min(1, dt * 14);
    }
    const swing = moving ? Math.sin(t * 14) * 0.5 : 0;
    legL.rotation.x = swing;
    legR.rotation.x = -swing;
    body.position.y = moving ? Math.abs(Math.sin(t * 14)) * 0.06 : Math.sin(t * 2) * 0.015;

    if (active && onArrive && player.position.distanceTo(spots[active].stand) < 0.55) {
      const cb = onArrive;
      onArrive = null;
      target = null;
      keys.clear();
      const look = spots[active].marker;
      player.rotation.y = Math.atan2(look.x - player.position.x, look.z - player.position.z);
      cb();
    }
  }

  // ---------- effects ----------
  function coins(n) {
    for (let i = 0; i < n; i++) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12), mat('#f5c33b', { metalness: 0.4, roughness: 0.4 }));
      c.position.copy(player.position).setY(1.1);
      c.userData.v = new THREE.Vector3((Math.random() - 0.5) * 4, 3 + Math.random() * 3, (Math.random() - 0.5) * 4);
      c.userData.life = 1.4;
      c.rotation.x = Math.random() * 3;
      scene.add(c);
      particles.push(c);
    }
  }

  function burst(kind) {
    flash.color.set(kind === 'good' ? COL.green : COL.red);
    flash.position.copy(player.position).setY(1.6);
    flashT = 1;
    if (kind === 'bad') shake = 0.5;
    if (kind === 'good') {
      const r = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 32), new THREE.MeshBasicMaterial({ color: COL.green, transparent: true, side: THREE.DoubleSide }));
      r.rotation.x = -Math.PI / 2;
      r.position.copy(player.position).setY(0.05);
      r.userData.grow = true;
      r.userData.life = 1;
      scene.add(r);
      particles.push(r);
    }
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.userData.life -= dt;
      if (p.userData.grow) {
        p.scale.multiplyScalar(1 + dt * 4);
        p.material.opacity = Math.max(0, p.userData.life);
      } else {
        p.userData.v.y -= 12 * dt;
        p.position.addScaledVector(p.userData.v, dt);
        p.rotation.x += dt * 8;
        if (p.position.y < 0.05) { p.position.y = 0.05; p.userData.v.multiplyScalar(0.3); }
      }
      if (p.userData.life <= 0) {
        scene.remove(p);
        p.geometry.dispose();
        particles.splice(i, 1);
      }
    }
  }

  // ---------- time of day ----------
  function setTime(kind) {
    const night = kind === 'night';
    scene.background.set(night ? '#2a2838' : COL.bg);
    hemi.intensity = night ? 0.35 : 1.1;
    sun.intensity = night ? 0.25 : 2.2;
    sun.color.set(night ? '#9fb2ff' : '#fff1d6');
    lamp.intensity = night ? 9 : 0;
    winGlass.material.color.set(night ? '#1f2a4d' : '#bfe0ff');
    winGlass.material.emissive.set(night ? '#1f2a4d' : '#9cc9ff');
    skyline.forEach((s) => s.material.color.set(night ? '#f0c060' : '#8fb3d9'));
  }

  // ---------- frame ----------
  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    move(dt, t);
    updateParticles(dt);

    // attention animations on the active object
    phone.rotation.z = active === 'phone' ? Math.sin(t * 40) * 0.12 * (Math.sin(t * 3) > 0 ? 1 : 0) : 0;
    phoneScreen.material.emissiveIntensity = active === 'phone' ? 0.6 + Math.sin(t * 6) * 0.3 : 0;
    laptopScreen.material.emissiveIntensity = active === 'laptop' ? 0.6 + Math.sin(t * 5) * 0.4 : 0.15;
    door.position.x = -4.97 + (active === 'door' ? Math.max(0, Math.sin(t * 22)) * 0.03 * (Math.sin(t * 2.5) > 0.3 ? 1 : 0) : 0);
    if (active) {
      ring.visible = true;
      ring.position.set(spots[active].stand.x, 0.04, spots[active].stand.z);
      const s = 1 + (t % 1.2) * 0.8;
      ring.scale.set(s, s, s);
      ring.material.opacity = 1 - (t % 1.2) / 1.2;
    } else ring.visible = false;

    flashT = Math.max(0, flashT - dt * 1.5);
    flash.intensity = flashT * 25;
    shake = Math.max(0, shake - dt);
    camera.position.copy(camBase);
    if (shake) camera.position.add(new THREE.Vector3((Math.random() - 0.5) * shake * 0.6, 0, (Math.random() - 0.5) * shake * 0.6));

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    // landscape: fit the room height; portrait: fit its width, letting the wall tops crop a little
    const halfH = Math.max(5.6, (aspect < 1 ? 6.1 : 7.4) / aspect);
    Object.assign(camera, { left: -halfH * aspect, right: halfH * aspect, top: halfH, bottom: -halfH });
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();
  setTime('day');
  frame();

  const v = new THREE.Vector3();
  function toScreen(p) {
    v.copy(p).project(camera);
    return { x: (v.x + 1) / 2 * canvas.clientWidth, y: (1 - v.y) / 2 * canvas.clientHeight };
  }

  return {
    // Highlight one object; `arrive` runs once when the player reaches it.
    setActive(name, arrive) { active = name; onArrive = arrive || null; },
    walkToActive() { if (active) target = spots[active].stand.clone(); },
    freeze(on) { frozen = on; if (on) { target = null; keys.clear(); } },
    resetPlayer() { player.position.set(0.6, 0, 0.8); player.rotation.y = 0; },
    setTime,
    burst,
    coins,
    markerPos: () => (active ? toScreen(spots[active].marker) : null),
    playerPos: () => toScreen(new THREE.Vector3(player.position.x, 1.9, player.position.z)),
  };
}
