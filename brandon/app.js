/* ════════════════════════════════════════════════════════════
   THE ABDUCTION LOG — app
   · every word rendered from content/*.json (editable at /admin/)
   · real Three.js: the Object, a volumetric cone, genuine lighting
   · a living particle field drawn upward into the beam
   · pinned scroll choreography + the missing-time splice
   ════════════════════════════════════════════════════════════ */

import * as THREE from './vendor/three.module.js';
import './vendor/lenis.js';
import { esc, inline, markdown, loadContent } from './lib/md.js';

/* ── RENDER THE RECORD ────────────────────────────────────── */
const app = document.getElementById('app');

function coverHTML(c, hud){
  return `
  <section class="band band--night cover">
    <p class="kicker">${inline(c.kicker)}</p>
    <h1 class="cover__title">
      <span data-flick>${esc(c.firstName)}</span>
      <span data-flick class="cover__title--lo">${esc(c.lastName)}</span>
    </h1>
    <p class="cover__sub">${c.roles.split('·').map(r => esc(r.trim())).join(' <i>·</i> ')}</p>
    <div class="cover__meta">
      ${c.meta.map(m => `<div><b>${esc(m.label)}</b><span class="${m.lit ? 'live' : ''}">${esc(m.value)}</span></div>`).join('')}
    </div>
    <p class="cover__scroll" aria-hidden="true"><span>${esc(c.scrollCue)}</span></p>
  </section>`;
}

function incidentHTML(i){
  return `
  <section class="band band--paper">
    <div class="sheet">
      <p class="rule-label" data-rise>${esc(i.label)}</p>
      <h2 class="head" data-flick>${inline(i.headline)}</h2>
      <div class="cols" data-rise>
        ${i.paragraphs.map((p, n) => {
          const t = inline(p);
          // drop-cap the first letter of the opening paragraph, but only when
          // it actually starts with text — never reach inside a tag for it
          return (n === 0 && !t.startsWith('<'))
            ? `<p>${t.replace(/^(.)/, '<span class="dropcap">$1</span>')}</p>`
            : `<p>${t}</p>`;
        }).join('')}
      </div>
      ${i.pullQuote ? `<blockquote class="pull" data-rise>
        <p>“${inline(i.pullQuote)}”</p>
        <cite>${inline(i.pullCite || '')}</cite>
      </blockquote>` : ''}
    </div>
  </section>`;
}

function entryHTML(e, gap){
  if (e.gap) return `
  <section class="band band--night gap" id="gapZone">
    <span id="spliceMark" aria-hidden="true"></span>
    <div class="gap__bar" aria-hidden="true"></div>
    <p class="gap__big" data-flick>${esc(gap.title)}</p>
    <p class="gap__count" data-rise>${esc(gap.count)}</p>
    <p class="gap__sub" data-rise>${inline(gap.body)}</p>
    <div class="gap__bar" aria-hidden="true"></div>
  </section>`;
  return `
  <section class="band band--night entry">
    <div class="entry__grid">
      <div class="entry__body">
        <div class="entry__no" data-flick>${esc(e.no)}</div>
        <div class="entry__stamp" data-rise><b>${esc(e.years)}</b><span>${esc(e.site)}</span></div>
        <h2 class="entry__title" data-flick>${esc(e.title)}</h2>
        <p class="entry__note" data-rise>${inline(e.note)}</p>
        <ul class="entry__list" data-rise>
          ${e.works.map(w => `<li><div><b>${inline(w.t)}</b><i>${esc(w.r)}</i></div><em>${esc(w.c)}</em></li>`).join('')}
        </ul>
      </div>
      <figure class="entry__plate" data-rise>
        <img src="assets/plates/${encodeURIComponent(e.plate)}.webp" alt="" loading="lazy" decoding="async" width="1500" height="844">
        <figcaption><span>Plate ${esc(e.no)}</span><b>${esc(e.cap)}</b></figcaption>
      </figure>
    </div>
  </section>`;
}

function journalHTML(j, posts){
  if (!posts.length) return '';
  return `
  <section class="band band--paper">
    <div class="sheet">
      <p class="rule-label" data-rise>${esc(j.label)}</p>
      <h2 class="head" data-flick>${esc(j.headline)}</h2>
      <ul class="mats" data-rise>
        ${posts.slice(0, 4).map(p => `<li><a class="jlink" href="post.html?slug=${encodeURIComponent(p.slug)}">
          <b>${esc(p.title)}</b><span>${esc(p.date)} — ${esc(p.excerpt || '')}</span></a></li>`).join('')}
      </ul>
      <p class="foot" data-rise><a class="jmore" href="journal.html">All transmissions →</a></p>
    </div>
  </section>`;
}

function printedHTML(p){
  return `
  <section class="band band--paper">
    <div class="sheet">
      <p class="rule-label" data-rise>${esc(p.label)}</p>
      <h2 class="head" data-flick>${esc(p.headline)}</h2>
      <ul class="mats" data-rise>
        ${p.items.map(i => `<li><b>${inline(i.title)}</b><span>${inline(i.note)}</span></li>`).join('')}
      </ul>
      <p class="foot" data-rise>${inline(p.footnote)}</p>
    </div>
  </section>`;
}

function awardsHTML(a){
  return `
  <section class="band band--night">
    <div class="sheet">
      <p class="rule-label rule-label--lit" data-rise>${esc(a.label)}</p>
      <h2 class="head head--lit" data-flick>${esc(a.headline)}</h2>
      <ol class="awards" data-rise>
        ${a.items.map(i => `<li><b>${esc(i.kind)}</b><i>${esc(i.value)}</i><span>${inline(i.note)}</span></li>`).join('')}
      </ol>
    </div>
  </section>`;
}

function colophonHTML(l){
  return `
  <section class="band band--night closing">
    <div class="sheet">
      <p class="rule-label rule-label--lit" data-rise>End of record</p>
      <h2 class="closing__mark" data-flick>${esc(l.heading)}</h2>
      <p class="closing__sub" data-rise>${esc(l.subheading)}</p>
      <p class="closing__body" data-rise>${inline(l.blurb)}</p>
      <ul class="links" data-rise>
        ${l.items.map((x, n) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">
          <span>${String(n + 1).padStart(2, '0')}</span>${esc(x.label)}<em>${esc(x.note || '')}</em></a></li>`).join('')}
      </ul>
      <p class="closing__end" aria-hidden="true">${esc(l.endnote)}</p>
    </div>
  </section>`;
}

const [SITE, ENTRIES, LINKS, JOURNAL] = await Promise.all([
  loadContent('site'), loadContent('entries'), loadContent('links'), loadContent('posts')
]);

document.title = SITE.meta.title;
document.querySelector('meta[name=description]')?.setAttribute('content', SITE.meta.description);
document.getElementById('hudCoord').textContent = SITE.hud.coords;

app.innerHTML =
  coverHTML(SITE.cover, SITE.hud) +
  incidentHTML(SITE.incident) +
  ENTRIES.map(e => entryHTML(e, SITE.gap)).join('') +
  journalHTML(SITE.journal, JOURNAL.posts || []) +
  printedHTML(SITE.printed) +
  awardsHTML(SITE.awards) +
  colophonHTML(LINKS);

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
