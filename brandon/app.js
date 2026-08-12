/* ════════════════════════════════════════════════════════════
   THE ABDUCTION LOG — app
   · real Three.js: the Object, a volumetric cone, genuine lighting
   · a living particle field drawn upward into the beam
   · pinned scroll choreography + the missing-time splice
   ════════════════════════════════════════════════════════════ */

import * as THREE from './vendor/three.module.js';
import './vendor/lenis.js';

/* ── THE REGISTER ─────────────────────────────────────────── */
const ENTRIES = [
  { no:'01', years:'2004 — 2007', site:'The drafting table', title:'First Contact',
    plate:'desk', cap:'Working notes, recovered.',
    note:'Three years and better than sixty episodes of network animation. The apprenticeship, served in full.',
    works:[
      {t:'Super Robot Monkey Team Hyperforce Go!', r:'Writer', c:'52 episodes'},
      {t:'Tak and the Power of Juju', r:'Writer', c:'Nickelodeon'},
      {t:'Skunk Fu!', r:'Writer', c:'Cartoon Network'},
      {t:'Cartoon Monsoon', r:'Writer', c:'2004'}
    ]},
  { no:'02', years:'2010 — 2011', site:'Treeline, after dark', title:'Descent',
    plate:'treeline', cap:'Perimeter, 02:40.',
    note:'Two video-game canons and one circle of Hell, adapted inside eighteen months. The years the animation grew teeth.',
    works:[
      {t:'Dante’s Inferno: An Animated Epic', r:'Writer', c:'2010'},
      {t:'Dead Space: Aftermath', r:'Writer', c:'2011'},
      {t:'G.I. Joe: Renegades', r:'Writer', c:'Hasbro Studios'},
      {t:'DC Super Friends: The Joker’s Playhouse', r:'Writer', c:'2010'}
    ]},
  { no:'03', years:'2010 — 2014', site:'The clearing', title:'The Pantheon',
    plate:'clearing', cap:'Canopy breach, source unseen.',
    note:'Five years inside Marvel Animation, writing gods, monsters and men in powered armour. The house style never really left the writing.',
    works:[
      {t:'The Avengers: Earth’s Mightiest Heroes', r:'Writer', c:'5 episodes'},
      {t:'Marvel’s Hulk and the Agents of S.M.A.S.H.', r:'Writer', c:'2 episodes'},
      {t:'Ultimate Spider-Man', r:'Writer', c:'Disney XD'},
      {t:'Iron Man: Rise of Technovore', r:'Story', c:'2013'},
      {t:'Iron Man & Hulk: Heroes United', r:'Writer', c:'2013'}
    ]},
  { no:'04', years:'2012 — 2016', site:'County road', title:'Subterranean',
    plate:'road', cap:'Last frame before the gap.',
    note:'Twenty-nine episodes of the Nickelodeon Turtles — and the first time the Television Academy came calling.',
    works:[
      {t:'Teenage Mutant Ninja Turtles', r:'Writer', c:'29 episodes'},
      {t:'“The Manhattan Project”', r:'Emmy nominee, 2014', c:'Animated Program'},
      {t:'Half-Shell Heroes: Blast to the Past', r:'Writer', c:'2015'},
      {t:'Turtles Take Time (and Space)', r:'Writer · Exec. Producer', c:'2016'}
    ]},
  { gap:true },
  { no:'05', years:'2018 — 2020', site:'Open country', title:'The Outer Rim',
    plate:'farmhouse', cap:'First frame after the gap.',
    note:'Head writer and executive producer at Lucasfilm Animation. Thirty-eight episodes, and two consecutive Emmy nominations.',
    works:[
      {t:'Star Wars Resistance', r:'Head Writer · Exec. Producer', c:'38 episodes'},
      {t:'“The Recruit” · “Signal from Sector Six”', r:'Written by', c:'Season One'},
      {t:'“Station Theta Black” · “No Escape” I & II', r:'Written by', c:'Season One'},
      {t:'Outstanding Children’s Program', r:'Emmy nominee', c:'2019 & 2020'}
    ]},
  { no:'06', years:'2021', site:'Standing water', title:'Replicant',
    plate:'car', cap:'Vehicle recovered. Occupant not.',
    note:'Teleplay for the series set between Ridley Scott’s film and its sequel. A noir where the detective is the hunted thing. Written wet.',
    works:[
      {t:'Blade Runner: Black Lotus', r:'Teleplay', c:'3 episodes'},
      {t:'Alcon Entertainment · Sola Digital Arts', r:'Production', c:'2021'}
    ]},
  { no:'07', years:'2022 — present', site:'Ground trace', title:'The Oath',
    plate:'ring', cap:'Impression, 18m diameter.',
    note:'Showrunner and head writer of Critical Role’s The Legend of Vox Machina for Prime Video — a live tabletop campaign rebuilt as serialized animation. The original two-episode pilot was thrown out entirely.',
    works:[
      {t:'The Legend of Vox Machina', r:'Showrunner · Head Writer', c:'Prime Video'},
      {t:'Executive Producer', r:'Series', c:'36 episodes'},
      {t:'Written by', r:'Brandon Auman', c:'7 episodes'},
      {t:'Saturn Award', r:'Winner', c:'Best Animated Series'}
    ]},
  { no:'08', years:'2024 — 2026', site:'The house, 03:00', title:'Night Terror',
    plate:'beam', cap:'Column, source above frame.',
    note:'A seven-minute short made under his own banner, expanded into a feature he wrote and directed himself. A grieving painter, a husband in a coma, and a daughter who is not coming back.',
    works:[
      {t:'Sleepwalker', r:'Writer · Director', c:'Feature, 2026'},
      {t:'Hayden Panettiere · Beverly D’Angelo · Mischa Barton', r:'Starring', c:'Justin Chatwin'},
      {t:'Verdi Productions · Appian Way', r:'Produced by', c:'Brainstorm Media'},
      {t:'Sleepwalker', r:'Writer · Exec. Producer', c:'Short, 2024'},
      {t:'Secret Gospel', r:'Writer · Exec. Producer', c:'2024'}
    ]},
  { no:'09', years:'Ongoing', site:'Daybreak', title:'The Atelier',
    plate:'dawn', cap:'Sequence ends. Witness continues.',
    note:'Away from all of it: an illustrator and a painter, a collector of old books, older toys, and other people’s artwork. Abraxas is the name on the door.',
    works:[
      {t:'Abraxas Productions, Inc.', r:'Owner', c:'Development · Production'},
      {t:'Abraxas Films', r:'Banner', c:'Sleepwalker (short)'},
      {t:'Creatures & Corridors', r:'Creator', c:'Original graphic novel'},
      {t:'Illustration & painting', r:'Practice', c:'Ongoing'}
    ]}
];

/* ── BUILD THE LOG ────────────────────────────────────────── */
document.getElementById('entries').innerHTML = ENTRIES.map(e => e.gap ? `
  <section class="band band--night gap" id="gapZone">
    <span id="spliceMark" aria-hidden="true"></span>
    <div class="gap__bar" aria-hidden="true"></div>
    <p class="gap__big" data-flick>Missing time</p>
    <p class="gap__count" data-rise>00:90:00</p>
    <p class="gap__sub" data-rise>Between entry four and entry five the record is discontinuous. No footage was recovered.</p>
    <div class="gap__bar" aria-hidden="true"></div>
  </section>` : `
  <section class="band band--night entry">
    <div class="entry__grid">
      <div class="entry__body">
        <div class="entry__no" data-flick>${e.no}</div>
        <div class="entry__stamp" data-rise>
          <b>${e.years}</b><span>${e.site}</span>
        </div>
        <h2 class="entry__title" data-flick>${e.title}</h2>
        <p class="entry__note" data-rise>${e.note}</p>
        <ul class="entry__list" data-rise>
          ${e.works.map(w => `<li><div><b>${w.t}</b><i>${w.r}</i></div><em>${w.c}</em></li>`).join('')}
        </ul>
      </div>
      <figure class="entry__plate" data-rise>
        <img src="assets/plates/${e.plate}.webp" alt="" loading="lazy" decoding="async" width="1500" height="844">
        <figcaption><span>Plate ${e.no}</span><b>${e.cap}</b></figcaption>
      </figure>
    </div>
  </section>`).join('');

/* ── SMOOTH SCROLL ────────────────────────────────────────── */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = (globalThis.Lenis && !reduced)
  ? new globalThis.Lenis({ duration:1.2, wheelMultiplier:.95, touchMultiplier:1.6 })
  : null;

/* ── THE SCENE ────────────────────────────────────────────── */
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, powerPreference:'high-performance' });
renderer.setClearColor(0x0A0705, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0A0705, 0.048);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
camera.position.set(0, -2.2, 10.5);

/* the room the metal reflects — without this the Object renders black */
function environment(){
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, '#4A2E10'); sky.addColorStop(.42, '#160E07');
  sky.addColorStop(1, '#050302');
  g.fillStyle = sky; g.fillRect(0, 0, 512, 256);
  const glow = g.createRadialGradient(256, 40, 4, 256, 40, 190);
  glow.addColorStop(0, '#FFE6BE'); glow.addColorStop(.25, '#E8A33D');
  glow.addColorStop(1, 'rgba(232,163,61,0)');
  g.fillStyle = glow; g.fillRect(0, 0, 512, 256);
  const t = new THREE.CanvasTexture(c);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
scene.environment = environment();
scene.environmentIntensity = 0.75;

const loader = new THREE.TextureLoader();
const mechTex = loader.load('assets/mechanism.webp', t => {
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
});

/* ── THE OBJECT ───────────────────────────────────────────── */
const object = new THREE.Group();
object.position.set(0, 6.9, -1.5);
object.rotation.x = -0.62;
scene.add(object);

const hull = new THREE.Mesh(
  new THREE.CylinderGeometry(3.4, 3.4, 0.42, 128),
  new THREE.MeshStandardMaterial({
    map: mechTex, bumpMap: mechTex, bumpScale: 0.09,
    color: 0x8E7A5C, metalness: 0.94, roughness: 0.34
  })
);
hull.rotation.x = Math.PI / 2;
object.add(hull);

const ringMat = (c, r) => new THREE.MeshStandardMaterial({ color:c, metalness:1, roughness:r });
object.add(new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.12, 16, 160), ringMat(0xC08B33, 0.22)));
const halo = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.03, 10, 200), ringMat(0xE8A33D, 0.18));
halo.rotation.x = 0.62;
object.add(halo);

/* the underside lamp — the thing the field is climbing toward */
const eye = new THREE.Mesh(
  new THREE.SphereGeometry(0.26, 24, 24),
  new THREE.MeshBasicMaterial({ color:0xFFC069, fog:false })
);
eye.position.y = -0.30;
object.add(eye);

/* ── THE BEAM — a real tapered volume, not a gradient div ─── */
const beamGeo = new THREE.CylinderGeometry(6.4, 0.9, 15.5, 72, 1, true);
const beamMat = new THREE.ShaderMaterial({
  transparent:true, depthWrite:false, side:THREE.DoubleSide,
  blending:THREE.AdditiveBlending,
  uniforms:{ uTime:{value:0}, uStrength:{value:0} },
  vertexShader:`
    varying vec2 vUv; varying vec3 vN; varying vec3 vView;
    void main(){
      vUv = uv;
      vN  = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(position,1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader:`
    varying vec2 vUv; varying vec3 vN; varying vec3 vView;
    uniform float uTime; uniform float uStrength;
    void main(){
      // geometry is flipped, so the source is at uv.y = 0
      float h = 1.0 - vUv.y;

      // A shaft of light has no edge. Limb-brighten where the surface turns
      // away from the eye and let it fall to nothing at the silhouette —
      // this is what stops it reading as a flat triangle.
      float rim = 1.0 - abs(dot(normalize(vN), normalize(vView)));
      rim = pow(clamp(rim, 0.0, 1.0), 1.6);

      float core = pow(h, 2.1);                  // hottest at the source
      float fall = smoothstep(0.0, 0.75, h);     // dissolves toward the ground
      float band = 0.86 + 0.14 * sin(h * 24.0 - uTime * 1.2)
                        + 0.07 * sin(h * 57.0 + uTime * 0.7);

      float a = (core * 0.85 + 0.05) * fall * band * rim;
      vec3 col = mix(vec3(0.62,0.26,0.08), vec3(1.0,0.86,0.60), core);
      gl_FragColor = vec4(col, a * uStrength);
    }`
});
const beam = new THREE.Mesh(beamGeo, beamMat);
beam.position.set(0, -0.6, -1.5);
beam.rotation.x = Math.PI;   // narrow end up, at the Object
scene.add(beam);

/* ── THE LIVING FIELD ─────────────────────────────────────
   Not decoration: every mote is being drawn up the column,
   swirling faster and tightening as it nears the source. */
const N = 3600;
const pos = new Float32Array(N * 3);
const vel = new Float32Array(N);
const phase = new Float32Array(N);
const radius = new Float32Array(N);
const angle = new Float32Array(N);

function seed(i, atBottom){
  const r = 0.5 + Math.pow(Math.random(), 0.75) * 5.2;
  radius[i] = r;
  angle[i]  = Math.random() * Math.PI * 2;
  pos[i*3+1] = atBottom ? -8.2 - Math.random() * 2.6 : -8.2 + Math.random() * 16.0;
  vel[i]   = 0.006 + Math.random() * 0.017;
  phase[i] = Math.random() * 6.283;
}
for (let i = 0; i < N; i++) seed(i, false);

const fieldGeo = new THREE.BufferGeometry();
fieldGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const field = new THREE.Points(fieldGeo, new THREE.PointsMaterial({
  color:0xF3C179, size:0.048, sizeAttenuation:true,
  transparent:true, opacity:.9, blending:THREE.AdditiveBlending, depthWrite:false
}));
field.position.z = -1.5;
scene.add(field);

/* ── LIGHT ────────────────────────────────────────────────── */
scene.add(new THREE.AmbientLight(0x3A2612, 0.55));
const key = new THREE.PointLight(0xFFC069, 0, 40, 2);
key.position.set(0, 3.2, -1.0);
scene.add(key);
const ember = new THREE.PointLight(0xA8391C, 22, 30, 2);
ember.position.set(-5, -3, 3);
scene.add(ember);
scene.add(new THREE.DirectionalLight(0xFFE3B8, 0.4).translateZ(6));

function resize(){
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.position.z = w / h < 1 ? 15.5 : 10.5;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

/* ── SCROLL + HUD ─────────────────────────────────────────── */
let prog = 0, target = 0, lit = 0;
const mouse = { x:0, y:0, tx:0, ty:0 };
const hudTime = document.getElementById('hudTime');
const hudReel = document.getElementById('hudReel');
const hudFill = document.getElementById('hudFill');
let lostTime = 0;

addEventListener('pointermove', e => {
  mouse.tx = (e.clientX / innerWidth - .5) * 2;
  mouse.ty = (e.clientY / innerHeight - .5) * 2;
}, { passive:true });

function readScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  target = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}
addEventListener('scroll', readScroll, { passive:true });
readScroll();

const pad = n => String(n | 0).padStart(2, '0');
function stamp(p){
  // 00:00:00 → 02:14:00 across the record, plus the 90 lost minutes
  const total = p * 134 + lostTime;
  return `${pad(total / 60)}:${pad(total % 60)}:${pad((p * 3600) % 60)}`;
}

const lerp = (a, b, t) => a + (b - a) * t;

function tick(time){
  const t = time * .001;
  prog = lerp(prog, target, .075);
  mouse.x = lerp(mouse.x, mouse.tx, .045);
  mouse.y = lerp(mouse.y, mouse.ty, .045);
  lit = lerp(lit, 1, .05);

  object.rotation.y = t * .11 + prog * Math.PI * 1.2;
  object.rotation.z = Math.sin(t * .28) * .045;
  object.position.y = 6.9 + Math.sin(t * .42) * .2 - prog * 1.1;
  halo.rotation.z = -t * .34;
  halo.rotation.y = 0.3 + Math.sin(t * .2) * .25;

  beamMat.uniforms.uTime.value = t;
  beamMat.uniforms.uStrength.value = lit * (0.95 + Math.sin(t * 1.6) * .06);
  key.intensity = lit * (46 + Math.sin(t * 1.9) * 4);
  eye.material.color.setRGB(1, .78 + Math.sin(t * 2.4) * .06, .45);

  // the field climbs, tightening and accelerating into the source
  const a = fieldGeo.attributes.position;
  for (let i = 0; i < N; i++){
    let y = a.array[i*3+1];
    const climb = 1 + Math.max(0, (y + 8.2) / 16.0) * 3.4;   // faster as it rises
    y += vel[i] * climb;
    if (y > 7.8){ seed(i, true); continue; }
    a.array[i*3+1] = y;

    const pull = Math.max(0, (y + 8.2) / 16.0);
    const r = radius[i] * (1 - pull * .88) + Math.sin(t * .7 + phase[i]) * .1;
    angle[i] += (.0016 + pull * .014);
    a.array[i*3]   = Math.cos(angle[i]) * r;
    a.array[i*3+2] = Math.sin(angle[i]) * r;
  }
  a.needsUpdate = true;

  camera.position.x = lerp(camera.position.x, mouse.x * .9, .04);
  camera.position.y = lerp(camera.position.y, -2.2 - mouse.y * .6 + prog * 2.6, .04);
  camera.lookAt(0, 3.4 - prog * 1.6, -1.5);

  if (hudFill) hudFill.style.width = (prog * 100).toFixed(2) + '%';
  if (hudTime) hudTime.textContent = stamp(prog);
  if (hudReel) hudReel.textContent = pad(1 + Math.floor(prog * 8.99));

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

function raf(time){ lenis?.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

/* ── REVEALS ──────────────────────────────────────────────── */
const io = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold:.14, rootMargin:'-8% 0px -16% 0px' });
document.querySelectorAll('.band, .entry').forEach(el => io.observe(el));

/* ── THE MISSING TIME ─────────────────────────────────────
   Crossing the mark once takes ninety minutes off the clock and
   drops you further down the page than you scrolled. Nothing is
   lost — the skipped band is the gap. */
let spliced = false;
const mark = document.getElementById('spliceMark');
if (mark && !reduced){
  const so = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting || spliced) return;
      spliced = true;
      so.disconnect();
      document.body.classList.add('splicing');
      setTimeout(() => {
        lostTime = 90;
        document.body.classList.add('spliced');
        const to = scrollY + innerHeight * 1.02;
        if (lenis) lenis.scrollTo(to, { immediate:true });
        else scrollTo({ top:to, behavior:'instant' });
      }, 190);
      setTimeout(() => document.body.classList.remove('splicing'), 760);
    });
  }, { threshold:0, rootMargin:'0px 0px -42% 0px' });
  so.observe(mark);
}
