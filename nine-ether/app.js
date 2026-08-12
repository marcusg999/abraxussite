/* ════════════════════════════════════════════════════════════
   NINE ETHER — app
   · a chrome orrery: nine env-mapped bodies on tilted orbits
   · magnetic cursor — the bodies lean toward the pointer
   · scrubbed scroll choreography
   · View Transitions: a sphere morphs into its own record
   ════════════════════════════════════════════════════════════ */

import * as THREE from './vendor/three.module.js';
import './vendor/lenis.js';
import { esc, loadContent } from './lib/md.js';

const [SITE, SPH, LINKS] = await Promise.all([
  loadContent('site'), loadContent('spheres'), loadContent('links')
]);
const SPHERES = SPH.spheres;

/* ── MARKUP ───────────────────────────────────────────────── */
const words = SITE.hero.name.split(' ');
document.getElementById('app').innerHTML = `
  <section class="sec hero">
    <p class="kick">${esc(SITE.hero.kicker)}</p>
    <h1 class="giant">${words.map(w => `<span class="w"><span>${esc(w)}</span></span>`).join('')}</h1>
    <div class="roles">${SITE.hero.roles.map(r => `<span>${esc(r)}</span>`).join('')}</div>
    <p class="herosub">${esc(SITE.hero.sub)}</p>
    <p class="cue"><span>${esc(SITE.hero.cue)}</span></p>
  </section>

  <section class="sec intro">
    <p class="lab">${esc(SITE.intro.label)}</p>
    <h2 class="big">${esc(SITE.intro.headline)}</h2>
    <div class="copy">${SITE.intro.body.split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>
  </section>

  <section class="sec">
    <p class="lab">THE NINE</p>
    <div class="grid">
      ${SPHERES.map(s => `
        <button class="node" data-id="${esc(s.id)}" style="--t:${esc(s.tint)}">
          <span class="node__dot" data-orb="${esc(s.id)}"></span>
          <span class="node__no">BODY ${esc(s.index)}</span>
          <span class="node__t">${esc(s.title)}</span>
          <span class="node__y">${esc(s.years)}</span>
        </button>`).join('')}
    </div>
  </section>

  <section class="sec close">
    <p class="lab">${esc(SITE.closing.label)}</p>
    <h2 class="mark">${esc(SITE.closing.headline)}</h2>
    <p class="marksub">${esc(SITE.closing.sub)}</p>
    <p class="closebody">${esc(SITE.closing.body)}</p>
    <ul class="links">
      ${LINKS.items.map((l, n) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
        <i>${String(n + 1).padStart(2, '0')}</i>${esc(l.label)}<em>${esc(l.note)}</em></a></li>`).join('')}
    </ul>
    <p class="endline">${esc(SITE.closing.end)}</p>
  </section>`;

document.title = SITE.meta.title;

/* ── SMOOTH SCROLL ────────────────────────────────────────── */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = (globalThis.Lenis && !reduced)
  ? new globalThis.Lenis({ duration:1.15, wheelMultiplier:.95 }) : null;
function raf(t){ lenis?.raf(t); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

/* ── THE ORRERY ───────────────────────────────────────────── */
const renderer = new THREE.WebGLRenderer({ canvas:document.getElementById('gl'), antialias:true });
renderer.setClearColor(0x0B0A1A, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.16;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene  = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0B0A1A, 0.032);
const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 200);
camera.position.set(0, 3.2, 15);

/* The sky the chrome reflects.
   A smooth gradient makes a mirror look matte — there is nothing in it to
   see. Chrome needs STRUCTURE: a hard horizon, banding, a hot source. Built
   procedurally so the contrast is exactly what the reflections need. */
function buildEnv(){
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const g = c.getContext('2d');

  // upper half — deep indigo into lavender
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0.00, '#0A0820');
  sky.addColorStop(0.55, '#3A2C6E');
  sky.addColorStop(0.88, '#C9A7FF');
  sky.addColorStop(1.00, '#FFD9F2');
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 256);

  // lower half — the ground plane, brighter, so spheres catch a floor
  const gnd = g.createLinearGradient(0, 256, 0, 512);
  gnd.addColorStop(0.00, '#7CE7FF');
  gnd.addColorStop(0.22, '#2E4A7A');
  gnd.addColorStop(1.00, '#0B0A1A');
  g.fillStyle = gnd; g.fillRect(0, 256, 1024, 256);

  // the horizon itself — the single hardest edge, and the one that sells it
  g.fillStyle = '#FFFFFF';
  g.fillRect(0, 253, 1024, 3);

  // hot source, blooming
  const sun = g.createRadialGradient(300, 190, 2, 300, 190, 150);
  sun.addColorStop(0.00, '#FFFFFF');
  sun.addColorStop(0.14, '#FFE58F');
  sun.addColorStop(0.42, 'rgba(255,155,224,.55)');
  sun.addColorStop(1.00, 'rgba(255,155,224,0)');
  g.fillStyle = sun; g.fillRect(0, 0, 1024, 512);

  // banding gives the mirrors something to slide across as they turn
  g.globalAlpha = 0.16;
  for (let i = 0; i < 9; i++){
    g.fillStyle = i % 2 ? '#7CE7FF' : '#FF9BE0';
    g.fillRect(0, 268 + i * 22, 1024, 7);
  }
  g.globalAlpha = 1;

  const t = new THREE.CanvasTexture(c);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
scene.environment = buildEnv();
scene.environmentIntensity = 1.5;

const system = new THREE.Group();
system.position.set(3.1, -1.4, 0);
system.rotation.x = 0.34;
scene.add(system);

const bodies = [];
SPHERES.forEach(s => {
  const g = new THREE.Group();
  g.rotation.z = s.tilt;

  // the orbit itself, drawn thin
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(s.orbit, 0.006, 6, 220),
    new THREE.MeshBasicMaterial({ color:0x9C97E0, transparent:true, opacity:.55 })
  );
  ring.rotation.x = Math.PI / 2;
  g.add(ring);

  // chrome, tinted — metalness 1 with an env map is what makes it read as chrome
  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(s.size, 48, 48),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(s.tint), metalness:1, roughness:0.02
    })
  );
  g.add(orb);
  system.add(g);
  bodies.push({ s, g, orb, a: s.phase });
});

/* the centre — a still chrome mass everything else turns around */
const core = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.75, 2),
  new THREE.MeshStandardMaterial({ color:0xEDEBFF, metalness:1, roughness:0.02 })
);
system.add(core);

scene.add(new THREE.AmbientLight(0x8C87B8, 0.5));
const key = new THREE.PointLight(0xFF9BE0, 60, 60, 2); key.position.set(-6, 7, 8);
const fill = new THREE.PointLight(0x7CE7FF, 45, 60, 2); fill.position.set(7, -4, 5);
scene.add(key, fill);

function resize(){
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.position.z = camera.aspect < 1 ? 21 : 15;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

/* ── POINTER MAGNETISM + CURSOR ───────────────────────────── */
const cur = document.getElementById('cur');
const curLabel = document.getElementById('curLabel');
const M = { x:0, y:0, tx:0, ty:0, px:0, py:0 };

addEventListener('pointermove', e => {
  M.tx = (e.clientX / innerWidth - .5) * 2;
  M.ty = (e.clientY / innerHeight - .5) * 2;
  M.px = e.clientX; M.py = e.clientY;
}, { passive:true });

let cx = 0, cy = 0;
function cursorLoop(){
  cx += (M.px - cx) * 0.22;
  cy += (M.py - cy) * 0.22;
  cur.style.transform = `translate(${cx}px, ${cy}px)`;
  requestAnimationFrame(cursorLoop);
}
if (matchMedia('(pointer:fine)').matches && !reduced) requestAnimationFrame(cursorLoop);

/* elements that pull the cursor open */
function magnetise(){
  document.querySelectorAll('.node, .links a, .record__close').forEach(n => {
    if (n.dataset.mag) return;
    n.dataset.mag = '1';
    const label = n.classList.contains('node') ? 'OPEN'
                : n.classList.contains('record__close') ? 'CLOSE' : 'VISIT';
    n.addEventListener('pointerenter', () => {
      document.body.classList.add('cur-on'); curLabel.textContent = label;
    });
    n.addEventListener('pointerleave', () => document.body.classList.remove('cur-on'));
    n.addEventListener('pointermove', e => {
      const r = n.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      n.style.setProperty('--mx', `${dx * 9}px`);
      n.style.setProperty('--my', `${dy * 9}px`);
      if (n.classList.contains('node'))
        n.style.transform = `rotate(0deg) translate(${dx * 7}px, ${dy * 7 - 5}px)`;
    });
    n.addEventListener('pointerleave', () => { n.style.transform = ''; });
  });
}
magnetise();

/* ── SCROLL CHOREOGRAPHY ──────────────────────────────────── */
let prog = 0, target = 0;
const railFill = document.getElementById('railFill');
const railNo   = document.getElementById('railNo');
const railBody = document.getElementById('railBody');

function readScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  target = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}
addEventListener('scroll', readScroll, { passive:true });
readScroll();

const lerp = (a, b, t) => a + (b - a) * t;

function tick(time){
  const t = time * .001;
  prog = lerp(prog, target, .075);
  M.x = lerp(M.x, M.tx, .05);
  M.y = lerp(M.y, M.ty, .05);

  bodies.forEach((b, i) => {
    b.a += b.s.speed * 0.006;
    const r = b.s.orbit;
    b.orb.position.set(Math.cos(b.a) * r, 0, Math.sin(b.a) * r);

    // magnetism: each body leans toward the pointer, the near ones hardest
    const pull = 0.55 / (1 + i * 0.22);
    b.orb.position.x += M.x * pull;
    b.orb.position.y += -M.y * pull * 0.8;
    b.orb.rotation.y = t * 0.4;
  });

  core.rotation.y = t * 0.12;
  core.rotation.x = Math.sin(t * .2) * .1;

  system.rotation.y = t * 0.035 + prog * Math.PI * 0.9;
  system.rotation.x = 0.34 + M.y * 0.1 - prog * 0.22;

  camera.position.x = lerp(camera.position.x, M.x * 1.5, .04);
  camera.position.y = lerp(camera.position.y, 3.2 - M.y * 1.1 - prog * 2.2, .04);
  camera.lookAt(1.6, 0.4 - prog * 1.2, 0);

  if (railFill) railFill.style.height = (prog * 100).toFixed(2) + '%';
  const idx = Math.min(SPHERES.length, 1 + Math.floor(prog * SPHERES.length * 0.999));
  if (railNo) railNo.textContent = String(idx).padStart(2, '0');
  if (railBody) railBody.textContent = SPHERES[idx - 1]?.title.toUpperCase() || '';

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ── A SPHERE OPENS ───────────────────────────────────────
   The clicked dot and the panel's orb share a view-transition
   name, so the browser tweens one into the other as a single
   continuous shape rather than a crossfade. */
const rec      = document.getElementById('record');
const recOrb   = document.getElementById('recordOrb');
const recBody  = document.getElementById('recordBody');
let lastOpener = null;

function fillRecord(s){
  recOrb.style.setProperty('--t', s.tint);
  recBody.innerHTML = `
    <p class="yr">BODY ${esc(s.index)} — ${esc(s.years)}</p>
    <h2>${esc(s.title)}</h2>
    <p class="nt">${esc(s.note)}</p>
    <ul>${s.works.map(w => `<li><div><b>${esc(w.t)}</b><i>${esc(w.r)}</i></div><em>${esc(w.c)}</em></li>`).join('')}</ul>`;
}

function open(id, dot){
  const s = SPHERES.find(x => x.id === id);
  if (!s) return;
  lastOpener = dot;
  fillRecord(s);
  const run = () => {
    rec.hidden = false;
    document.body.style.overflow = 'hidden';
    recOrb.style.viewTransitionName = 'orb';
    magnetise();
  };
  if (document.startViewTransition && !reduced){
    dot.style.viewTransitionName = 'orb';
    document.startViewTransition(() => {
      dot.style.viewTransitionName = '';
      run();
    });
  } else run();
}

function close(){
  const run = () => {
    rec.hidden = true;
    recOrb.style.viewTransitionName = '';
    document.body.style.overflow = '';
  };
  if (document.startViewTransition && !reduced && lastOpener){
    document.startViewTransition(() => {
      run();
      lastOpener.style.viewTransitionName = 'orb';
    }).finished.then(() => { if (lastOpener) lastOpener.style.viewTransitionName = ''; });
  } else run();
}

document.addEventListener('click', e => {
  const node = e.target.closest('.node');
  if (node) open(node.dataset.id, node.querySelector('.node__dot'));
});
document.getElementById('recordClose').onclick = close;
addEventListener('keydown', e => { if (e.key === 'Escape' && !rec.hidden) close(); });
