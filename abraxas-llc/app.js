/* ════════════════════════════════════════════════════════════
   THE GRIMOIRE — app
   · real Three.js seal (engraved gold, lamp-lit, counter-rotating)
   · broken-grid codex rendered from the register
   · one pinned, scrubbed timeline drives everything
   ════════════════════════════════════════════════════════════ */

import * as THREE from './vendor/three.module.js';
import './vendor/lenis.js';

/* ── THE REGISTER ─────────────────────────────────────────── */
const CHAPTERS = [
  {
    n:'I', roman:'I', slug:'01-scriptorium', gloss:'Fifty-two episodes of one series before the age of thirty. The rest is built on this.',
    title:'The Scriptorium', years:'2004 — 2007',
    caption:'The animation desk, after midnight.',
    sub:'Plate I · Scriptorium',
    meta:'Three years at the drafting table, learning the shape of an act break fifty-two episodes at a time.',
    works:[
      {t:'Super Robot Monkey Team Hyperforce Go!', r:'Writer', c:'52 episodes'},
      {t:'Tak and the Power of Juju', r:'Writer', c:'Nickelodeon'},
      {t:'Skunk Fu!', r:'Writer', c:'Cartoon Network'},
      {t:'Cartoon Monsoon', r:'Writer', c:'2004'}
    ],
    note:'Everything after this chapter is built on the muscle memory of these.'
  },
  {
    n:'II', roman:'II', slug:'02-automata', gloss:'Two video-game canons and one circle of Hell, inside eighteen months.',
    title:'The Automata', years:'2010 — 2011',
    caption:'Tin soldiers on a shelf, backlit.',
    sub:'Plate II · Automata',
    meta:'Direct-to-video features and a run of hard-edged adaptations — the years the animation grew teeth.',
    works:[
      {t:'Dante’s Inferno: An Animated Epic', r:'Writer', c:'2010'},
      {t:'Dead Space: Aftermath', r:'Writer', c:'2011'},
      {t:'G.I. Joe: Renegades', r:'Writer', c:'Hasbro Studios'},
      {t:'DC Super Friends: The Joker’s Playhouse', r:'Writer', c:'2010'}
    ],
    note:'Two video-game canons and one circle of Hell, adapted inside eighteen months.'
  },
  {
    n:'III', roman:'III', slug:'04-pantheon', gloss:'Five years in the Marvel room. Velocity, banter, consequence.',
    title:'The Pantheon', years:'2010 — 2014',
    caption:'A storm over the skyline.',
    sub:'Plate III · Pantheon',
    meta:'Five years inside Marvel Animation, writing gods, monsters and men in powered armour.',
    works:[
      {t:'The Avengers: Earth’s Mightiest Heroes', r:'Writer', c:'5 episodes'},
      {t:'Marvel’s Hulk and the Agents of S.M.A.S.H.', r:'Writer', c:'2 episodes'},
      {t:'Ultimate Spider-Man', r:'Writer', c:'Disney XD'},
      {t:'Iron Man: Rise of Technovore', r:'Story', c:'2013'},
      {t:'Iron Man & Hulk: Heroes United', r:'Writer', c:'2013'}
    ],
    note:'The house style of the Marvel room — velocity, banter, consequence — never really left the writing.'
  },
  {
    n:'IV', roman:'IV', slug:'03-sewer-kings', gloss:'The Academy calls for the first time. Outstanding Animated Program, 2014.',
    title:'The Sewer Kings', years:'2012 — 2016',
    caption:'Steam off a wet Manhattan alley.',
    sub:'Plate IV · Sewer Kings',
    meta:'Twenty-nine episodes of the Nickelodeon Turtles, and the first Emmy nomination with his name on it.',
    works:[
      {t:'Teenage Mutant Ninja Turtles', r:'Writer', c:'29 episodes'},
      {t:'“The Manhattan Project”', r:'Emmy nominee, 2014', c:'Animated Program'},
      {t:'Half-Shell Heroes: Blast to the Past', r:'Writer', c:'2015'},
      {t:'Turtles Take Time (and Space)', r:'Writer · Exec. Producer', c:'2016'}
    ],
    note:'Nominated for Outstanding Animated Program — the first time the Academy came calling.'
  },
  {
    n:'V', roman:'V', slug:'05-outer-rim', gloss:'Head of the room at Lucasfilm. Nominated two years running.',
    title:'The Outer Rim', years:'2018 — 2020',
    caption:'A hangar bay at golden hour.',
    sub:'Plate V · Outer Rim',
    meta:'Head writer and executive producer at Lucasfilm Animation. Thirty-eight episodes. Two consecutive Emmy nominations.',
    works:[
      {t:'Star Wars Resistance', r:'Head Writer · Exec. Producer', c:'38 episodes'},
      {t:'“The Recruit” · “Signal from Sector Six”', r:'Written by', c:'Season One'},
      {t:'“Station Theta Black” · “No Escape” I & II', r:'Written by', c:'Season One'},
      {t:'Outstanding Children’s Program', r:'Emmy nominee', c:'2019 & 2020'}
    ],
    note:'Two years running the room on a galaxy far, far away — and two years running at the Academy.'
  },
  {
    n:'VI', roman:'VI', slug:'06-replicant-rain', gloss:'Written wet. A noir where the detective is the hunted thing.',
    title:'The Replicant Rain', years:'2021',
    caption:'Neon in standing water. It never stops.',
    sub:'Plate VI · Replicant Rain',
    meta:'Teleplay for the Adult Swim and Crunchyroll series set between Ridley Scott’s film and its sequel.',
    works:[
      {t:'Blade Runner: Black Lotus', r:'Teleplay', c:'3 episodes'},
      {t:'Alcon Entertainment · Sola Digital Arts', r:'Production', c:'2021'}
    ],
    note:'A noir where the detective is the thing being hunted. Written wet.'
  },
  {
    n:'VII', roman:'VII', slug:'07-tavern-oath', gloss:'A tabletop campaign, rebuilt for Prime Video. The pilot was thrown out.',
    title:'The Tavern Oath', years:'2022 — present',
    caption:'Firelight, oak and pewter.',
    sub:'Plate VII · Tavern Oath',
    meta:'Showrunner and head writer of Critical Role’s The Legend of Vox Machina for Prime Video — a live tabletop campaign rebuilt as serialized animation.',
    works:[
      {t:'The Legend of Vox Machina', r:'Showrunner · Head Writer', c:'Prime Video'},
      {t:'Executive Producer', r:'Series', c:'36 episodes'},
      {t:'Written by', r:'Brandon Auman', c:'7 episodes'},
      {t:'Saturn Award', r:'Winner', c:'Best Animated Series'}
    ],
    note:'“Figuring out what’s gonna stay and what’s gonna go — that was the hardest part of the show.” The original two-episode pilot was thrown out entirely.'
  },
  {
    n:'VIII', roman:'VIII', slug:'08-night-terror', gloss:'Short first, under his own banner. Then the feature — written and directed.',
    title:'The Night Terror', years:'2024 — 2026',
    caption:'Three in the morning. The door is open.',
    sub:'Plate VIII · Night Terror',
    meta:'A seven-minute short made under his own shingle, expanded into a feature he wrote and directed himself.',
    works:[
      {t:'Sleepwalker', r:'Writer · Director', c:'Feature, 2026'},
      {t:'Hayden Panettiere · Beverly D’Angelo · Mischa Barton', r:'Starring', c:'Justin Chatwin'},
      {t:'Verdi Productions · Appian Way', r:'Produced by', c:'Brainstorm Media'},
      {t:'Sleepwalker', r:'Writer · Exec. Producer', c:'Short, 2024'},
      {t:'Secret Gospel', r:'Writer · Exec. Producer', c:'2024'}
    ],
    note:'A grieving painter, a husband in a coma, and a daughter who is not coming back. Released 9 January 2026.'
  },
  {
    n:'IX', roman:'IX', slug:'09-atelier', gloss:'Abraxas: the seal on the cover, and the thing behind every chapter.',
    title:'The Atelier', years:'The standing work',
    caption:'Canvases, oil, and other people’s ghosts.',
    sub:'Plate IX · Atelier',
    meta:'Away from the page: an illustrator and a painter. A collector of old books, older toys, and artwork by other hands.',
    works:[
      {t:'Abraxas Productions, Inc.', r:'Owner', c:'Development · Production'},
      {t:'Abraxas Films', r:'Banner', c:'Sleepwalker (short)'},
      {t:'Creatures & Corridors', r:'Creator', c:'Original graphic novel'},
      {t:'Illustration & painting', r:'Practice', c:'Ongoing'}
    ],
    note:'The name is old. Abraxas: the seal on the cover of this book, and the thing that sits behind every one of these chapters.'
  }
];

/* ── BUILD THE CODEX ──────────────────────────────────────── */
const host = document.getElementById('chapters');
host.innerHTML = CHAPTERS.map((c,i)=>`
  <section class="leaf leaf--chap" data-chapter="${i+1}">
    <div class="chap__num" aria-hidden="true">${c.roman}</div>
    <p class="marg">Caput ${c.roman}</p>
    <h2 class="chap__title"><span class="ink" data-ink>${c.title}</span>
      <span class="chap__years">${c.years}</span>
    </h2>
    <p class="chap__meta">${c.meta}</p>
    <ul class="chap__index">
      ${c.works.map(w=>`<li><div><b>${w.t}</b><i>${w.r}</i></div><em>${w.c}</em></li>`).join('')}
    </ul>
    <aside class="chap__marg" aria-hidden="true"><span></span>${c.gloss}</aside>
    <p class="chap__note">${c.note}</p>
    <div class="leaf__foot" aria-hidden="true">
      <span class="leaf__tail"></span>
      <span class="leaf__folio">fol. ${c.roman}<sup>${i % 2 ? 'v' : 'r'}</sup></span>
    </div>
  </section>`).join('');

document.getElementById('year').textContent = 'MMXXVI';

/* the closing leaves get their glosses too */
[['apocGloss','Comics, tie-ins and one original property of his own — drawn by Andrea Mutti, with covers by Sienkiewicz and Gene Ha.'],
 ['honGloss','A Saturn on the shelf. Three summonses from the Television Academy, across two studios and twelve years.']
].forEach(([id, text]) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
});

/* ── SMOOTH SCROLL ────────────────────────────────────────── */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;
if (globalThis.Lenis && !reduced) {
  lenis = new globalThis.Lenis({ duration:1.25, wheelMultiplier:.95, touchMultiplier:1.6 });
}

/* ── THE READING TABLE (WebGL) ────────────────────────────── */
const canvas = document.getElementById('gl');
const pane   = document.getElementById('plate');

const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:false, powerPreference:'high-performance' });
renderer.setClearColor(0x0A0705, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.42;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene  = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0A0705, 0.052);
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
camera.position.set(0, 0, 5.4);

/* — the room the gold is standing in —
   metal without an environment renders black: this IS the lamplight
   that the seal reflects. Painted, then wrapped as an equirect env. */
function buildEnvironment(){
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#0A0705'; g.fillRect(0, 0, 512, 256);
  // warm ceiling wash
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0.00, '#5C3B14');
  sky.addColorStop(0.34, '#2A1A09');
  sky.addColorStop(0.62, '#0E0A06');
  sky.addColorStop(1.00, '#060403');
  g.fillStyle = sky; g.fillRect(0, 0, 512, 256);
  // the lamp itself, blooming in the upper left quadrant
  const lampGlow = g.createRadialGradient(132, 54, 4, 132, 54, 150);
  lampGlow.addColorStop(0, '#FFF0CF');
  lampGlow.addColorStop(0.22, '#FFC069');
  lampGlow.addColorStop(1, 'rgba(255,160,60,0)');
  g.fillStyle = lampGlow; g.fillRect(0, 0, 512, 256);
  // the ember, opposite and low
  const emb = g.createRadialGradient(372, 176, 2, 372, 176, 110);
  emb.addColorStop(0, '#C7502A');
  emb.addColorStop(1, 'rgba(168,57,28,0)');
  g.fillStyle = emb; g.fillRect(0, 0, 512, 256);

  const t = new THREE.CanvasTexture(c);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
scene.environment = buildEnvironment();
scene.environmentIntensity = 0.9;

const loader = new THREE.TextureLoader();
const sealTex = loader.load('assets/seal.webp', t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });

/* — the seal: three independently keyed bodies — */
const seal = new THREE.Group();
seal.position.set(-0.38, -0.42, 0);
seal.scale.setScalar(0.93);
scene.add(seal);

const goldMat = (rough, metal, col=0xC08B33) => new THREE.MeshStandardMaterial({
  color:col, metalness:metal, roughness:rough
});

// engraved face — the generated seal drives both albedo and relief
const faceMat = new THREE.MeshStandardMaterial({
  map: sealTex, bumpMap: sealTex, bumpScale: 0.075,
  color: 0xF2D49B, metalness: 0.92, roughness: 0.29
});
const face = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.09, 128), faceMat);
face.rotation.x = Math.PI / 2;
seal.add(face);

// rim of the disc
const rim = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.055, 16, 180), goldMat(0.2, 1.0, 0xE8B65C));
seal.add(rim);

// the armillary — three thin rings that re-key each chapter
const armillary = new THREE.Group();
armillary.position.copy(seal.position);
scene.add(armillary);
const rings = [];
[
  { r:2.02, t:0.016, c:0xC9922F },
  { r:2.34, t:0.012, c:0xA8722A },
  { r:2.66, t:0.009, c:0x8E5F22 }
].forEach((s, i) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(s.r, s.t, 10, 190), goldMat(0.24, 0.98, s.c));
  m.userData.base = i;
  armillary.add(m);
  rings.push(m);
});

/* — gold particulate in the lamp beam — */
const DUST = 1500;
const dpos = new Float32Array(DUST * 3);
const dseed = new Float32Array(DUST);
for (let i = 0; i < DUST; i++) {
  dpos[i*3]   = (Math.random() - 0.5) * 11;
  dpos[i*3+1] = (Math.random() - 0.5) * 8;
  dpos[i*3+2] = (Math.random() - 0.5) * 8 - 1;
  dseed[i]    = Math.random() * 6.28;
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
  color:0xE8B357, size:0.021, sizeAttenuation:true,
  transparent:true, opacity:0.62, blending:THREE.AdditiveBlending, depthWrite:false
}));
scene.add(dust);

/* — the tipped-in plate, thrown on the wall behind like lantern-light.
     A feathered alpha mask dissolves its edges into the dark so it reads
     as projected, not pasted. — */
function featherMask(){
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(128, 118, 20, 128, 128, 132);
  r.addColorStop(0.00, '#ffffff');
  r.addColorStop(0.52, '#d8d8d8');
  r.addColorStop(0.80, '#4a4a4a');
  r.addColorStop(1.00, '#000000');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}
const mask = featherMask();

const plateGeo = new THREE.PlaneGeometry(9.2, 5.17);
const mkPlate = () => {
  const m = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({
    transparent:true, opacity:0, depthWrite:false,
    color:0xFFFFFF, alphaMap:mask, fog:false
  }));
  m.position.set(0.55, 0.55, -2.55);
  m.rotation.set(0, -0.11, 0.014);
  scene.add(m);
  return m;
};
const plateA = mkPlate(), plateB = mkPlate();
let frontPlate = plateA, backPlate = plateB, plateFade = 1;

const texCache = new Map();
function plateTexture(slug){
  if (!texCache.has(slug)) {
    const t = loader.load(`assets/frames/${slug}.webp`);
    t.colorSpace = THREE.SRGBColorSpace;
    texCache.set(slug, t);
  }
  return texCache.get(slug);
}

/* — light: one lamp, one ember, almost nothing else — */
scene.add(new THREE.AmbientLight(0x4A3218, 0.7));
const lamp = new THREE.PointLight(0xFFD9A0, 0, 30, 2);
lamp.position.set(-2.6, 2.8, 3.4);
scene.add(lamp);
const ember = new THREE.PointLight(0xC7502A, 0, 24, 2);
ember.position.set(3.1, -1.9, -1.2);
scene.add(ember);
const fill = new THREE.DirectionalLight(0xFFE3B8, 0.55);
fill.position.set(1, 0.6, 4);
scene.add(fill);

function resize(){
  const w = pane.clientWidth, h = pane.clientHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // keep the seal framed on tall/narrow panes
  camera.position.z = w / h < 1 ? 6.9 : 5.4;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

/* ── THE SCRUBBED TIMELINE ────────────────────────────────── */
let progress = 0, targetProgress = 0;
let lampTarget = 0, emberTarget = 0, ignition = 0;
const mouse = { x:0, y:0, tx:0, ty:0 };
const meter = document.getElementById('meterFill');

addEventListener('pointermove', e => {
  mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
  mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
}, { passive:true });

function readScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  targetProgress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}
addEventListener('scroll', readScroll, { passive:true });
readScroll();

/* per-chapter armillary keys — each chapter gets its own configuration */
const KEYS = CHAPTERS.map((_, i) => ([
  { x: 0.46 * Math.sin(i * 1.07 + 0.3), y: 0.40 * Math.cos(i * 0.83), z: i * 0.22 },
  { x: 0.42 * Math.cos(i * 0.91 + 1.1), y: 0.44 * Math.sin(i * 1.19), z: -0.3 + i * 0.31 },
  { x: 0.38 * Math.sin(i * 0.77 + 2.2), y: 0.36 * Math.cos(i * 1.31 + .6), z: 0.6 - i * 0.15 }
]));
let key = KEYS[0];

const lerp = (a, b, t) => a + (b - a) * t;

function tick(time){
  const t = time * 0.001;

  progress = lerp(progress, targetProgress, 0.075);
  mouse.x  = lerp(mouse.x, mouse.tx, 0.05);
  mouse.y  = lerp(mouse.y, mouse.ty, 0.05);

  // the seal turns, always, and faster the deeper you read
  seal.rotation.z = -t * 0.055 - progress * Math.PI * 2.1;
  seal.rotation.x = lerp(seal.rotation.x, -mouse.y * 0.13 + progress * 0.22, 0.06);
  seal.rotation.y = lerp(seal.rotation.y, mouse.x * 0.17, 0.06);
  seal.position.y = -0.42 + Math.sin(t * 0.4) * 0.045;
  armillary.position.y = seal.position.y;

  // the armillary re-keys per chapter
  rings.forEach((r, i) => {
    const k = key[i];
    r.rotation.x = lerp(r.rotation.x, k.x, 0.022);
    r.rotation.y = lerp(r.rotation.y, k.y, 0.022);
    r.rotation.z = k.z + t * (0.05 + i * 0.035) * (i % 2 ? -1 : 1);
  });
  armillary.rotation.copy(seal.rotation);
  armillary.rotation.z *= 0.35;

  // dust drifts up through the beam
  const pa = dustGeo.attributes.position;
  for (let i = 0; i < DUST; i++) {
    let y = pa.array[i*3+1] + 0.0016 + Math.sin(t * 0.5 + dseed[i]) * 0.0009;
    if (y > 4) y = -4;
    pa.array[i*3+1] = y;
    pa.array[i*3] += Math.sin(t * 0.22 + dseed[i]) * 0.0006;
  }
  pa.needsUpdate = true;
  dust.rotation.y = t * 0.012;

  // ignition + lamp breathing
  ignition = lerp(ignition, 1, 0.042);
  lamp.intensity  = lerp(lamp.intensity, lampTarget * ignition * (1 + Math.sin(t * 1.7) * 0.03), 0.05);
  ember.intensity = lerp(ember.intensity, emberTarget * ignition, 0.04);

  // plate cross-fade
  plateFade = lerp(plateFade, 1, 0.045);
  frontPlate.material.opacity = frontPlate.material.map ? plateFade : 0;
  backPlate.material.opacity  = backPlate.material.map ? (1 - plateFade) : 0;
  frontPlate.position.z = lerp(frontPlate.position.z, -2.55 + progress * 0.5, 0.05);

  // camera dolly + parallax
  camera.position.x = lerp(camera.position.x, mouse.x * 0.34, 0.045);
  camera.position.y = lerp(camera.position.y, -mouse.y * 0.22 + progress * 0.3, 0.045);
  camera.lookAt(0, progress * 0.12, 0);

  if (meter) meter.style.width = (progress * 100).toFixed(2) + '%';

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

/* ── CHAPTER OBSERVER ─────────────────────────────────────── */
const numEl = document.getElementById('plateNum');
const capEl = document.getElementById('plateCap');
const subEl = document.getElementById('plateSub');
let activeSlug = null;

function setChapter(idx){
  if (idx < 1 || idx > CHAPTERS.length) {
    if (idx === 0 && activeSlug !== 'seal') {
      activeSlug = 'seal';
      numEl.textContent = '✦';
      capEl.textContent = 'Abraxas Productions, Inc.';
      subEl.textContent = 'Sigillum';
      lampTarget = 46; emberTarget = 28;
      key = KEYS[0];
    }
    return;
  }
  const c = CHAPTERS[idx - 1];
  if (activeSlug === c.slug) return;
  activeSlug = c.slug;

  numEl.textContent = c.roman;
  capEl.textContent = c.caption;
  subEl.textContent = c.sub;
  key = KEYS[idx - 1];
  lampTarget = 40 + (idx % 3) * 7;
  emberTarget = 22 + (idx % 4) * 7;

  // swap the tipped-in plate
  const tex = plateTexture(c.slug);
  [frontPlate, backPlate] = [backPlate, frontPlate];
  frontPlate.material.map = tex;
  frontPlate.material.color.set(0xEFDCBB);
  frontPlate.material.needsUpdate = true;
  plateFade = 0;
}

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      const c = parseInt(e.target.dataset.chapter, 10);
      if (!Number.isNaN(c)) setChapter(c);
    }
  });
}, { threshold:0.18, rootMargin:'-12% 0px -24% 0px' });

document.querySelectorAll('.leaf').forEach(el => io.observe(el));

/* ── THE SEAL WAKES ───────────────────────────────────────── */
function unseal(){
  document.body.classList.add('unsealed');
  document.body.classList.remove('is-sealed');
  lampTarget = 46; emberTarget = 28;
  document.querySelector('.leaf--front')?.classList.add('in');
}

if (reduced) {
  document.body.classList.add('unsealed');
  document.querySelectorAll('.leaf').forEach(el => el.classList.add('in'));
  lampTarget = 46; emberTarget = 28; ignition = 1;
  lamp.intensity = 46; ember.intensity = 28;
  frontPlate.material.map = plateTexture(CHAPTERS[0].slug);
  frontPlate.material.color.set(0xEFDCBB);
} else {
  // the lamp comes up as soon as there is a frame to show it in
  requestAnimationFrame(() => requestAnimationFrame(unseal));
}

function raf(time){
  lenis?.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
requestAnimationFrame(tick);
