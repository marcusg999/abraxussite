/* ════════════════════════════════════════════════════════════
   THE ABDUCTION LOG — editor

   No database and no backend: content lives as JSON in the repo, and
   this page commits it through the GitHub Contents API using a token
   the author supplies. The token never leaves this browser except in
   an Authorization header to api.github.com.
   ════════════════════════════════════════════════════════════ */

const REPO   = { owner:'marcusg999', repo:'abraxussite', branch:'main' };
const DIR    = 'brandon/content';
const TOKKEY = 'abduction_log_gh_token';

const $  = s => document.querySelector(s);
const el = (t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt != null) n.textContent = txt; return n; };

/* ── token ────────────────────────────────────────────────── */
let TOKEN = sessionStorage.getItem(TOKKEY) || localStorage.getItem(TOKKEY) || '';

/* ── base64 that survives non-ASCII (the copy is full of em dashes) ── */
function b64encode(str){
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000)          // chunked: spreading a
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); // big array blows the stack
  return btoa(bin);
}
const b64decode = b64 =>
  new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), c => c.charCodeAt(0)));

/* ── GitHub ───────────────────────────────────────────────── */
async function gh(path, options = {}){
  const res = await fetch(`https://api.github.com/repos/${REPO.owner}/${REPO.repo}/${path}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers
    }
  });
  if (!res.ok){
    let detail = '';
    try { detail = (await res.json()).message || ''; } catch {}
    throw new Error(`${res.status} ${res.statusText}${detail ? ` — ${detail}` : ''}`);
  }
  return res.json();
}

const FILES = {};   // name → { data, sha }

async function pull(name){
  const r = await gh(`contents/${DIR}/${name}.json?ref=${REPO.branch}`);
  FILES[name] = { data: JSON.parse(b64decode(r.content)), sha: r.sha };
  return FILES[name].data;
}

async function push(name, message){
  const f = FILES[name];
  const body = {
    message,
    content: b64encode(JSON.stringify(f.data, null, 2) + '\n'),
    sha: f.sha,
    branch: REPO.branch
  };
  const r = await gh(`contents/${DIR}/${name}.json`, { method:'PUT', body: JSON.stringify(body) });
  f.sha = r.content.sha;      // keep the new sha or the next save 409s
}

/* ── toast ────────────────────────────────────────────────── */
let toastTimer;
function toast(msg, kind = ''){
  const t = $('#toast');
  t.textContent = msg;
  t.className = `toast ${kind}`;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, kind === 'err' ? 9000 : 4200);
}

/* ── generic recursive form, so new fields are editable for free ── */
const LABEL = k => k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
const isLong = (k, v) => v.length > 90 || /body|paragraph|blurb|note|headline|description|quote/i.test(k);

function fieldFor(obj, key, path){
  const v = obj[key];
  const row = el('div', 'f');
  row.appendChild(el('label', 'f__label', LABEL(key)));

  if (typeof v === 'string'){
    const input = isLong(key, v) ? el('textarea') : el('input');
    if (input.tagName === 'TEXTAREA') input.rows = Math.min(10, Math.max(3, Math.ceil(v.length / 70)));
    input.value = v;
    input.oninput = () => { obj[key] = input.value; };
    row.appendChild(input);
  } else if (typeof v === 'boolean'){
    const cb = el('input'); cb.type = 'checkbox'; cb.checked = v;
    cb.onchange = () => { obj[key] = cb.checked; };
    row.classList.add('f--check');
    row.appendChild(cb);
  } else if (Array.isArray(v)){
    row.appendChild(arrayEditor(v, key));
  } else if (v && typeof v === 'object'){
    const box = el('div', 'nest');
    Object.keys(v).forEach(k => box.appendChild(fieldFor(v, k, `${path}.${k}`)));
    row.appendChild(box);
  }
  return row;
}

function arrayEditor(arr, key){
  const box = el('div', 'arr');
  const redraw = () => {
    box.innerHTML = '';
    arr.forEach((item, i) => {
      const card = el('div', 'arr__item');
      const tools = el('div', 'arr__tools');
      const up = el('button', 'mini', '↑'), dn = el('button', 'mini', '↓'), rm = el('button', 'mini mini--del', 'Delete');
      up.onclick = () => { if (i > 0){ [arr[i-1], arr[i]] = [arr[i], arr[i-1]]; redraw(); } };
      dn.onclick = () => { if (i < arr.length - 1){ [arr[i+1], arr[i]] = [arr[i], arr[i+1]]; redraw(); } };
      rm.onclick = () => { if (confirm('Delete this item?')){ arr.splice(i, 1); redraw(); } };
      tools.append(up, dn, rm);
      card.appendChild(tools);

      if (typeof item === 'string'){
        const ta = el('textarea'); ta.rows = 4; ta.value = item;
        ta.oninput = () => { arr[i] = ta.value; };
        card.appendChild(ta);
      } else {
        Object.keys(item).forEach(k => card.appendChild(fieldFor(item, k, k)));
      }
      box.appendChild(card);
    });
    const add = el('button', 'btn btn--ghost btn--sm', '+ Add');
    add.onclick = () => {
      const proto = arr[0];
      arr.push(typeof proto === 'string' || proto === undefined
        ? ''
        : Object.fromEntries(Object.keys(proto).map(k => [k, typeof proto[k] === 'boolean' ? false : ''])));
      redraw();
    };
    box.appendChild(add);
  };
  redraw();
  return box;
}

/* ── panels ───────────────────────────────────────────────── */
function renderCopy(){
  const host = $('#form-copy'); host.innerHTML = '';
  const d = FILES.site.data;
  Object.keys(d).forEach(section => {
    const g = el('section', 'group');
    g.appendChild(el('h3', 'group__title', LABEL(section)));
    const inner = el('div', 'group__body');
    if (d[section] && typeof d[section] === 'object' && !Array.isArray(d[section]))
      Object.keys(d[section]).forEach(k => inner.appendChild(fieldFor(d[section], k, `${section}.${k}`)));
    else inner.appendChild(fieldFor(d, section, section));
    g.appendChild(inner);
    host.appendChild(g);
  });
}

function renderEntries(){
  const host = $('#form-entries'); host.innerHTML = '';
  const arr = FILES.entries.data;
  arr.forEach((e, i) => {
    const card = el('div', 'card');
    const head = el('div', 'card__head');
    head.appendChild(el('b', '', e.gap ? '— Missing time —' : `${e.no || '??'} · ${e.title || 'Untitled'}`));
    const tools = el('div', 'arr__tools');
    const up = el('button', 'mini', '↑'), dn = el('button', 'mini', '↓'), rm = el('button', 'mini mini--del', 'Delete');
    up.onclick = () => { if (i > 0){ [arr[i-1], arr[i]] = [arr[i], arr[i-1]]; renderEntries(); } };
    dn.onclick = () => { if (i < arr.length - 1){ [arr[i+1], arr[i]] = [arr[i], arr[i+1]]; renderEntries(); } };
    rm.onclick = () => { if (confirm('Delete this entry?')){ arr.splice(i, 1); renderEntries(); } };
    tools.append(up, dn, rm);
    head.appendChild(tools);
    card.appendChild(head);
    const body = el('div', 'card__body');
    Object.keys(e).forEach(k => body.appendChild(fieldFor(e, k, k)));
    card.appendChild(body);
    host.appendChild(card);
  });
}

function renderLinks(){
  const host = $('#form-links'); host.innerHTML = '';
  const d = FILES.links.data;
  const meta = el('section', 'group');
  meta.appendChild(el('h3', 'group__title', 'Section text'));
  const mb = el('div', 'group__body');
  ['heading','subheading','blurb','endnote'].forEach(k => k in d && mb.appendChild(fieldFor(d, k, k)));
  meta.appendChild(mb); host.appendChild(meta);

  d.items.forEach((it, i) => {
    const card = el('div', 'card');
    const head = el('div', 'card__head');
    head.appendChild(el('b', '', it.label || 'New link'));
    const tools = el('div', 'arr__tools');
    const up = el('button', 'mini', '↑'), dn = el('button', 'mini', '↓'), rm = el('button', 'mini mini--del', 'Delete');
    up.onclick = () => { if (i > 0){ [d.items[i-1], d.items[i]] = [d.items[i], d.items[i-1]]; renderLinks(); } };
    dn.onclick = () => { if (i < d.items.length - 1){ [d.items[i+1], d.items[i]] = [d.items[i], d.items[i+1]]; renderLinks(); } };
    rm.onclick = () => { if (confirm(`Delete the ${it.label || 'this'} link?`)){ d.items.splice(i, 1); renderLinks(); } };
    tools.append(up, dn, rm);
    head.appendChild(tools);
    card.appendChild(head);
    const body = el('div', 'card__body');
    ['label','note','url'].forEach(k => { if (!(k in it)) it[k] = ''; body.appendChild(fieldFor(it, k, k)); });
    card.appendChild(body);
    host.appendChild(card);
  });
}

const slugify = s => String(s).toLowerCase().trim()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'untitled';

function renderPosts(){
  const host = $('#form-posts'); host.innerHTML = '';
  const posts = FILES.posts.data.posts;
  posts.forEach((p, i) => {
    const card = el('div', 'card');
    const head = el('div', 'card__head');
    head.appendChild(el('b', '', `${p.date || '????-??-??'} · ${p.title || 'Untitled'}`));
    const tools = el('div', 'arr__tools');
    const rm = el('button', 'mini mini--del', 'Delete');
    rm.onclick = () => { if (confirm(`Delete “${p.title}”?`)){ posts.splice(i, 1); renderPosts(); } };
    tools.append(rm);
    head.appendChild(tools);
    card.appendChild(head);

    const body = el('div', 'card__body');
    ['title','slug','date','excerpt'].forEach(k => { if (!(k in p)) p[k] = ''; body.appendChild(fieldFor(p, k, k)); });

    const wrap = el('div', 'f');
    wrap.appendChild(el('label', 'f__label', 'Body (markdown)'));
    const ta = el('textarea', 'mono'); ta.rows = 16; ta.value = p.body || '';
    const prev = el('div', 'preview');
    const draw = async () => {
      const { markdown } = await import('../lib/md.js');
      prev.innerHTML = markdown(ta.value);
    };
    ta.oninput = () => { p.body = ta.value; draw(); };
    wrap.append(ta, el('span', 'f__hint', 'Preview'), prev);
    body.appendChild(wrap);
    draw();

    card.appendChild(body);
    host.appendChild(card);
  });
}

/* ── save ─────────────────────────────────────────────────── */
async function save(name){
  const btn = document.querySelector(`[data-save="${name}"]`);
  const label = btn.textContent;
  btn.disabled = true; btn.textContent = 'Publishing…';
  try {
    if (name === 'posts')
      FILES.posts.data.posts.forEach(p => { if (!p.slug) p.slug = slugify(p.title); });
    await push(name, `Content: update ${name}.json via editor`);
    toast('Published. The live site updates in about a minute.', 'ok');
  } catch (e) {
    toast(`Could not publish — ${e.message}`, 'err');
  } finally {
    btn.disabled = false; btn.textContent = label;
  }
}

/* ── boot ─────────────────────────────────────────────────── */
async function start(){
  $('#gate').hidden = true;
  $('#editor').hidden = false;
  $('#signOut').hidden = false;
  try {
    await Promise.all(['site','entries','links','posts'].map(pull));
    renderCopy(); renderEntries(); renderLinks(); renderPosts();
  } catch (e) {
    toast(`Could not load content — ${e.message}`, 'err');
  }
}

$('#signIn').onclick = async () => {
  const t = $('#tokenInput').value.trim();
  const err = $('#gateErr');
  err.hidden = true;
  if (!t){ err.textContent = 'Paste your token first.'; err.hidden = false; return; }
  TOKEN = t;
  try {
    await gh(`contents/${DIR}/site.json?ref=${REPO.branch}`);   // prove it works before storing
    ($('#remember').checked ? localStorage : sessionStorage).setItem(TOKKEY, t);
    start();
  } catch (e) {
    TOKEN = '';
    err.textContent = `That token was rejected — ${e.message}. Check it has Contents: Read and write on ${REPO.owner}/${REPO.repo}.`;
    err.hidden = false;
  }
};
$('#tokenInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#signIn').click(); });

$('#signOut').onclick = () => {
  localStorage.removeItem(TOKKEY); sessionStorage.removeItem(TOKKEY);
  location.reload();
};

document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('is-on', x === t));
  document.querySelectorAll('.panel').forEach(p =>
    p.classList.toggle('is-on', p.id === `panel-${t.dataset.tab}`));
});
document.querySelectorAll('[data-save]').forEach(b => b.onclick = () => save(b.dataset.save));

$('#addEntry').onclick = () => {
  const arr = FILES.entries.data;
  const n = String(arr.filter(e => !e.gap).length + 1).padStart(2, '0');
  arr.push({ no:n, years:'', site:'', title:'', plate:'road', cap:'', note:'',
             works:[{ t:'', r:'', c:'' }] });
  renderEntries();
  toast('Entry added. Set its plate to one of the filenames in assets/plates/.');
};
$('#addLink').onclick = () => {
  FILES.links.data.items.push({ label:'Substack', note:'Newsletter', url:'https://' });
  renderLinks();
};
$('#addPost').onclick = () => {
  const today = new Date().toISOString().slice(0, 10);
  FILES.posts.data.posts.unshift({ slug:'', title:'Untitled', date:today, excerpt:'', body:'' });
  renderPosts();
};

if (TOKEN) start();
