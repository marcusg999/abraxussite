/* ════════════════════════════════════════════════════════════
   THE GRIMOIRE — app
   · real Three.js seal (engraved gold, lamp-lit, counter-rotating)
   · broken-grid codex rendered from the register
   · one pinned, scrubbed timeline drives everything
   ════════════════════════════════════════════════════════════ */

import * as THREE from './vendor/three.module.js';
import './vendor/lenis.js';
import { esc, inline, loadContent } from './lib/md.js';
import { openTrailer, trailerControl } from './lib/trailer.js';

/* ── THE REGISTER: every word comes from content/*.json (editable at admin/) ── */
const svgText = u => fetch(u).then(r => r.ok ? r.text() : '').catch(() => '');
const [SITE, SLATE, EMBLEM, WORDMARK] = await Promise.all([loadContent('site'), loadContent('slate'),
  svgText('assets/logo/emblem.svg'), svgText('assets/logo/wordmark.svg')]);
const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'];
const CHAPTERS = (SLATE.projects || []).filter(p => p.published).map((p, i) => ({
  ...p, _key: String(i), roman: ROMAN[i] || String(i + 1), slug: p.plate || ''
}));
const F = SITE.front || {}, MI = SITE.mission || {}, PR = SITE.printed || {}, CR = SITE.credits || {},
      HO = SITE.honours || {}, CO = SITE.colophon || {};
const lines = s => String(s || '').split('\n').map(inline).join('<br>');
const orn = `<svg viewBox="0 0 120 22" preserveAspectRatio="none"><path d="M0 11h44M76 11h44M60 3l7 8-7 8-7-8z" stroke="currentColor" fill="none" stroke-width="1"/><circle cx="52" cy="11" r="1.6" fill="currentColor"/><circle cx="68" cy="11" r="1.6" fill="currentColor"/></svg>`;
const hasTrailer = p => p.trailer && (String(p.trailer.src || '').trim() || String(p.trailer.comingSoon || '').trim());
const first = [...String(MI.statement || ' ')][0];
const after = String(MI.statement || '').slice(first.length);
const listLeaf = (L, chap) => `
  <section class="leaf leaf--apoc" data-chapter="${chap}">
    <p class="marg">${esc(L.label)}</p>
    <h2 class="chap__title"><span class="ink" data-ink>${esc(L.title)}</span></h2>
    <div class="hair" aria-hidden="true"></div>
    <ul class="apoc">${(L.items || []).map(i => `<li><b>${esc(i.title)}</b><span>${inline(i.note)}</span></li>`).join('')}</ul>
    ${L.foot ? `<p class="marg marg--low">${inline(L.foot)}</p>` : ''}
    ${L.gloss ? `<aside class="chap__marg" aria-hidden="true"><span></span>${esc(L.gloss)}</aside>` : ''}
  </section>`;
const END = CHAPTERS.length + 1;

/* Brandon's mark: the emblem and the wordmark, inlined so they can be
   coloured and animated (the ring is engraved, the letters are inked in) */
const HAS_LOGO = !!(EMBLEM && WORDMARK);
const lockup = (id, cls = '') => `<span class="lockup ${cls}">
    <span class="lockup__emblem"><span class="lockup__float">${EMBLEM.replace(/__ID__/g, id)}</span></span>
    <span class="lockup__word">${WORDMARK}</span>
  </span>`;
const brandName = `${F.name || ''} ${F.name2 || ''}`.trim();

document.getElementById('codex').innerHTML = `
  <section class="leaf leaf--front" data-chapter="0">
    <div class="front__orn" aria-hidden="true">${orn}</div>
    <p class="front__super">${esc(F.super)}</p>
    ${HAS_LOGO && F.logo !== false
      ? `<h1 class="front__logo" aria-label="${esc(brandName)}">${lockup('fl')}</h1>`
      : `<h1 class="front__name">
      <span class="ink" data-ink>${esc(F.name)}</span>
      <span class="ink" data-ink>${esc(F.name2)}</span>
    </h1>`}
    <p class="front__roles">${esc(F.roles).replace(/ · /g, ' <i>·</i> ')}</p>
    <div class="front__rule" aria-hidden="true"></div>
    <p class="front__imprint">${lines(F.imprint)}</p>
    <p class="front__scroll" aria-hidden="true"><span>${esc(F.cue)}</span></p>
    <aside class="front__rubric" aria-hidden="true">${esc(F.rubric).replace(/ · /g, ' <i>·</i> ')}</aside>
  </section>

  <section class="leaf leaf--incipit" data-chapter="0">
    <p class="marg">${esc(MI.label)}</p>
    <p class="body body--drop body--mission">
      <span class="drop" aria-hidden="true">${esc(first)}</span><span class="sr-only">${esc(first)}</span>${inline(after)}
    </p>
    ${MI.body ? `<p class="body">${inline(MI.body)}</p>` : ''}
    <div class="hair hair--short" aria-hidden="true"></div>
    ${MI.gloss ? `<aside class="chap__marg" aria-hidden="true"><span></span>${esc(MI.gloss)}</aside>` : ''}
  </section>

  ${CHAPTERS.map((c, i) => `
  <section class="leaf leaf--chap" data-chapter="${i + 1}">
    <div class="chap__num" aria-hidden="true">${c.roman}</div>
    <p class="marg">Caput ${c.roman}</p>
    <h2 class="chap__title"><span class="ink" data-ink>${esc(c.title)}</span>
      <span class="chap__years">${esc(c.years)}</span>
    </h2>
    <p class="chap__meta">${inline(c.meta)}</p>
    ${c.plate ? `<figure class="chap__plate">
      <img src="${esc(c.plate)}" alt="" loading="lazy" decoding="async">
      ${hasTrailer(c) ? trailerControl(c, esc) : ''}
    </figure>` : ''}
    ${(c.works || []).length ? `<ul class="chap__index">
      ${c.works.map(w => `<li><div><b>${esc(w.t)}</b><i>${esc(w.r)}</i></div><em>${esc(w.c)}</em></li>`).join('')}
    </ul>` : ''}
    ${c.gloss ? `<aside class="chap__marg" aria-hidden="true"><span></span>${esc(c.gloss)}</aside>` : ''}
    ${c.note ? `<p class="chap__note">${inline(c.note)}</p>` : ''}
    <div class="leaf__foot" aria-hidden="true">
      <span class="leaf__tail"></span>
      <span class="leaf__folio">fol. ${c.roman}<sup>${i % 2 ? 'v' : 'r'}</sup></span>
    </div>
  </section>`).join('')}

  ${CR.show && CR.items?.length ? listLeaf(CR, END) : ''}
  ${PR.show !== false && PR.items?.length ? listLeaf(PR, END) : ''}

  ${HO.show !== false && HO.items?.length ? `
  <section class="leaf leaf--hon" data-chapter="${END}">
    <p class="marg">${esc(HO.label)}</p>
    <h2 class="chap__title"><span class="ink" data-ink>${esc(HO.title)}</span></h2>
    <div class="hair" aria-hidden="true"></div>
    <ol class="hon">${HO.items.map(i => `<li><i>${esc(i.kind)}</i><b>${esc(i.value)}</b><span>${inline(i.note)}</span></li>`).join('')}</ol>
    ${HO.gloss ? `<aside class="chap__marg" aria-hidden="true"><span></span>${esc(HO.gloss)}</aside>` : ''}
  </section>` : ''}

  <section class="leaf leaf--colo" data-chapter="${END}">
    <p class="marg">${esc(CO.label)}</p>
    ${HAS_LOGO && F.logo !== false
      ? `<h2 class="colo__logo" aria-label="${esc(`${CO.mark || ''} ${CO.sub || ''}`.trim())}">${lockup('cl', 'lockup--small')}</h2>`
      : `<h2 class="colo__mark"><span class="ink" data-ink>${esc(CO.mark)}</span></h2>
    <p class="colo__sub">${esc(CO.sub)}</p>`}
    <div class="hair hair--short" aria-hidden="true"></div>
    <p class="body body--sm">${inline(CO.body)}</p>
    <ul class="colo__links">
      ${(CO.links || []).map((l, n) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span>${(ROMAN[n] || '').toLowerCase()}</span>${esc(l.label)}<em>${esc(l.note || '')}</em></a></li>`).join('')}
    </ul>
    <div class="front__orn colo__orn" aria-hidden="true">${orn}</div>
    <p class="colo__end">${esc(CO.end)} — <span id="year">MMXXVI</span></p>
  </section>`;

document.title = SITE.meta?.title || document.title;

/* trailers */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-trailer]');
  if (!b) return;
  const c = CHAPTERS.find(x => x._key === b.dataset.trailer);
  if (c) openTrailer({ src: c.trailer.src, title: c.title, poster: c.trailer.poster || c.plate });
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
renderer.setClearColor(0x05040A, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.42;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene  = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x05040A, 0.052);
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 700);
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

/* — THE PASSAGE: behind the seal, a flight through deep space —
   Scrolling carries you forward: stars stream past, nebulae swell and
   slide by, galaxies wheel overhead, the Milky Way hangs far off. A slow
   drift keeps it moving even at rest. Nothing here takes fog or tone
   mapping, so the colours stay as photographed. */
const COSMOS_LEN = 420;                       // length of one lap of the tunnel
const TRAVEL = 340;                           // how far a full page of scrolling flies you
const small = matchMedia('(max-width: 1000px)').matches;
const cosmos = new THREE.Group();
scene.add(cosmos);

// stars: a long tube of points, wrapped endlessly in the vertex shader
const STARS = small ? 2600 : 5200;
const sPos = new Float32Array(STARS * 3), sSize = new Float32Array(STARS), sTint = new Float32Array(STARS * 3), sSeed = new Float32Array(STARS);
const TINTS = [[1, .93, .82], [1, .82, .62], [.78, .86, 1], [1, 1, 1], [1, .7, .55]];
for (let i = 0; i < STARS; i++){
  const a = Math.random() * Math.PI * 2, r = 3 + Math.pow(Math.random(), .6) * 70;   // keep a clear lane round the seal
  sPos[i*3] = Math.cos(a) * r; sPos[i*3+1] = Math.sin(a) * r * .7; sPos[i*3+2] = Math.random() * COSMOS_LEN;
  sSize[i] = Math.random() < .04 ? 2.6 + Math.random() * 2 : .7 + Math.random() * 1.3;
  const c = TINTS[(Math.random() * TINTS.length) | 0]; sTint.set(c, i * 3);
  sSeed[i] = Math.random() * 6.28;
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
starGeo.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1));
starGeo.setAttribute('aTint', new THREE.BufferAttribute(sTint, 3));
starGeo.setAttribute('aSeed', new THREE.BufferAttribute(sSeed, 1));
const starMat = new THREE.ShaderMaterial({
  transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, fog:false, toneMapped:false,
  uniforms:{ uTravel:{ value:0 }, uCamZ:{ value:5.4 }, uLen:{ value:COSMOS_LEN }, uTime:{ value:0 },
             uPx:{ value:Math.min(devicePixelRatio, 1.75) }, uSpeed:{ value:0 } },
  vertexShader:`
    attribute float aSize; attribute vec3 aTint; attribute float aSeed;
    uniform float uTravel, uCamZ, uLen, uTime, uPx, uSpeed;
    varying vec3 vTint; varying float vA;
    void main(){
      vec3 p = position;
      float z = mod(p.z + uTravel, uLen);            // 0 = far end, uLen = at the camera
      p.z = uCamZ + 1.0 - uLen + z;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float d = -mv.z;
      float near = smoothstep(0.5, 6.0, d), far = 1.0 - smoothstep(uLen * 0.72, uLen * 0.98, d);
      float tw = 0.75 + 0.25 * sin(uTime * 2.2 + aSeed * 7.0);
      vA = near * far * tw;
      vTint = aTint;
      gl_PointSize = clamp(aSize * uPx * (34.0 / d) * (1.0 + uSpeed * 1.6), 0.0, 9.0 * uPx);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader:`
    varying vec3 vTint; varying float vA;
    void main(){
      vec2 c = gl_PointCoord - 0.5; float r = length(c);
      float core = smoothstep(0.5, 0.0, r); core *= core;
      gl_FragColor = vec4(vTint * core * vA * 1.35, core * vA);
    }`
});
const stars = new THREE.Points(starGeo, starMat);
stars.frustumCulled = false;
cosmos.add(stars);

// nebulae, galaxies and the far Milky Way: photographed on black, laid in additively
const cosmosTex = name => {
  const t = new THREE.TextureLoader().load(`assets/cosmos/${name}.webp`);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
const DEEP = [
  { tex:'nebula-rose',   at: 30,  x:-26, y: 10, size:95, sprite:true,  o:.85 },
  { tex:'galaxy-spiral', at: 95,  x: 34, y:-14, size:46, sprite:false, o:.9, rx:.9,  rz:.4 },
  { tex:'nebula-teal',   at:150,  x: 22, y: 18, size:110, sprite:true, o:.8 },
  { tex:'galaxy-barred', at:215,  x:-30, y:-20, size:40, sprite:false, o:.85, rx:-.6, rz:-.9 },
  { tex:'nebula-amber',  at:270,  x:-14, y:-26, size:105, sprite:true, o:.8 },
  { tex:'nebula-rose',   at:330,  x: 30, y: 22, size:80, sprite:true,  o:.7 },
  { tex:'galaxy-spiral', at:385,  x:-38, y: 24, size:34, sprite:false, o:.8, rx:-1.1, rz:1.4 },
];
const texCacheC = {};
const deepObjs = DEEP.map(d => {
  const map = texCacheC[d.tex] ||= cosmosTex(d.tex);
  const mat = new (d.sprite ? THREE.SpriteMaterial : THREE.MeshBasicMaterial)({
    map, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, fog:false, toneMapped:false, opacity:0,
    ...(d.sprite ? {} : { side:THREE.DoubleSide })
  });
  const o = d.sprite ? new THREE.Sprite(mat) : new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  o.scale.set(d.size, d.size, 1);
  if (!d.sprite) o.rotation.set(d.rx, 0, d.rz);
  o.userData = d;
  cosmos.add(o);
  return o;
});
const milky = new THREE.Mesh(new THREE.PlaneGeometry(1300, 650), new THREE.MeshBasicMaterial({
  map:cosmosTex('milkyway'), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
  fog:false, toneMapped:false, opacity:.55 }));
milky.rotation.z = -0.32;
cosmos.add(milky);

let lastProgress = 0;
function flyCosmos(t){
  const travel = progress * TRAVEL + (reduced ? 0 : t * 0.9);
  const speed = Math.min(1, Math.abs(progress - lastProgress) * 120);
  lastProgress = progress;
  const camZ = camera.position.z;
  starMat.uniforms.uTravel.value = travel;
  starMat.uniforms.uCamZ.value = camZ;
  starMat.uniforms.uTime.value = t;
  starMat.uniforms.uSpeed.value = lerp(starMat.uniforms.uSpeed.value, speed, 0.1);
  deepObjs.forEach(o => {
    const d = o.userData;
    const z = ((d.at + travel) % COSMOS_LEN + COSMOS_LEN) % COSMOS_LEN;   // 0 far → LEN at the camera
    const ahead = COSMOS_LEN - z + 1;                                     // distance in front of the camera
    o.position.set(d.x, d.y, camZ + 1 - ahead);
    // swell in from the dark, then slip past before reaching the lens
    o.material.opacity = d.o * THREE.MathUtils.smoothstep(ahead, 10, 48) * (1 - THREE.MathUtils.smoothstep(ahead, COSMOS_LEN * .7, COSMOS_LEN * .95));
    if (!d.sprite) o.rotation.z = d.rz + t * 0.02;
  });
  milky.position.set(-40 + progress * 80, 30 - progress * 50, camZ - 560);
}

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

const PLATE_MAX = 0.34;                      // the chapter stills are a faint projection over the passage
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
    const t = loader.load(slug);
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
  // keep the seal framed on tall/narrow panes: on a phone the pane is the
  // whole screen, so frame by width rather than height
  const aspect = w / h;
  camera.position.z = aspect >= 1 ? 5.4 : aspect > 0.85 ? 6.9 : 6.2 / Math.max(aspect, 0.38);
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

/* ── THE SCRUBBED TIMELINE ────────────────────────────────── */
let progress = 0, targetProgress = 0;
const frontLogo = matchMedia('(hover: hover)').matches && !reduced ? document.querySelector('.front__logo') : null;
let lampTarget = 0, emberTarget = 0, ignition = 0;
const mouse = { x:0, y:0, tx:0, ty:0 };
const meter = document.getElementById('meterFill');

addEventListener('pointermove', e => {
  mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
  mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
}, { passive:true });

const narrowMQ = matchMedia('(max-width: 1000px)');
let lastM = -1;
function readScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  targetProgress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  // phones: how far the leaf has slid over the seal's window (0 → 1)
  if (narrowMQ.matches){
    const m = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.46)));
    if (Math.abs(m - lastM) > 0.002){ document.documentElement.style.setProperty('--m', m.toFixed(3)); lastM = m; }
  }
}
addEventListener('scroll', readScroll, { passive:true });
readScroll();

/* per-chapter armillary keys — each chapter gets its own configuration */
const KEYS = Array.from({ length: Math.max(1, CHAPTERS.length) }, (_, i) => ([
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
  frontPlate.material.opacity = frontPlate.material.map ? plateFade * PLATE_MAX : 0;
  backPlate.material.opacity  = backPlate.material.map ? (1 - plateFade) * PLATE_MAX : 0;
  frontPlate.position.z = lerp(frontPlate.position.z, -2.55 + progress * 0.5, 0.05);

  // camera dolly + parallax
  camera.position.x = lerp(camera.position.x, mouse.x * 0.34, 0.045);
  camera.position.y = lerp(camera.position.y, -mouse.y * 0.22 + progress * 0.3, 0.045);
  camera.lookAt(0, progress * 0.12, 0);

  flyCosmos(t);

  if (meter) meter.style.width = (progress * 100).toFixed(2) + '%';
  if (frontLogo){
    frontLogo.style.setProperty('--tx', (mouse.x * 9).toFixed(2) + 'deg');
    frontLogo.style.setProperty('--ty', (-mouse.y * 7).toFixed(2) + 'deg');
  }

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
  if (activeSlug === 'c' + c._key) return;
  activeSlug = 'c' + c._key;

  numEl.textContent = c.roman;
  capEl.textContent = c.caption;
  subEl.textContent = c.sub;
  key = KEYS[idx - 1];
  lampTarget = 40 + (idx % 3) * 7;
  emberTarget = 22 + (idx % 4) * 7;

  // swap the tipped-in plate
  if (!c.slug) return;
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
  document.querySelectorAll('.emblem').forEach(svg => svg.pauseAnimations?.());
  document.body.classList.add('unsealed');
  document.querySelectorAll('.leaf').forEach(el => el.classList.add('in'));
  lampTarget = 46; emberTarget = 28; ignition = 1;
  lamp.intensity = 46; ember.intensity = 28;
  if (CHAPTERS[0]?.slug) frontPlate.material.map = plateTexture(CHAPTERS[0].slug);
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
