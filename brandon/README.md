# The Abduction Log — Brandon Auman

Brandon Auman's personal site. Two decades of credits filed as a field record:
nine entries, warm 1970s film stock, and a gap in the tape between entry four
and entry five.

## Run it

```bash
./serve.command          # or:
python3 -m http.server 8900
```

Zero build step — plain HTML, CSS and ES modules, servable from any static host.

## The design contract

| | |
|---|---|
| **Direction** | Abduction Log — the career as a witness statement |
| **Palette** | sodium amber `#E8A33D` · rust `#A8391C` · cream `#F2E7D5` · night `#0A0705` |
| **Type** | Bodoni Moda variable (Didone display) · Source Sans 3 variable (humanist body) |
| **Layout** | Editorial magazine columns with pull quotes; night bands alternating with paper |
| **Hero moment** | The missing time — the clock jumps ninety minutes and you land further down the page than you scrolled |

### The three techniques, integrated

1. **A living particle field** — 3,600 motes are genuinely being drawn up the
   column, tightening their radius and accelerating as they near the source.
   Not a decorative starfield: the rise is the abduction.
2. **Real WebGL** (Three.js r169) — the Object is real geometry with a machined
   bump-mapped hull, orbiting rings and a painted equirectangular environment
   (metal without one renders black). The beam is a tapered volume whose shader
   limb-brightens by view angle and falls to nothing at the silhouette — that
   fresnel term is what stops a light shaft reading as a flat triangle.
3. **Scroll choreography** — one scrubbed timeline drives the camera climb, the
   Object's descent, beam strength, the instrument strip, and staged reveals.

### The missing time

Crossing the mark once takes ninety minutes off the clock, tears a splice
through the gate, and drops you past the gap. It fires only once, and nothing
is lost — the skipped band *is* the gap. Scroll back up and it's still there.

## Structure

```
index.html      cover, the incident, printed record, corroboration, colophon
app.js          the register (all credits), log renderer, Three.js scene
styles.css      the design system
assets/
  plates/       nine generated evidence plates (WebP)
  mechanism.webp  hull albedo + bump map
  newsprint.webp  paper-band texture
  fonts/        self-hosted Bodoni Moda + Source Sans 3 variable subsets
vendor/         three.js, lenis
```

## Notes

- Total page weight ≈ 1.4 MB including all nine plates, both variable fonts and
  Three.js.
- The cover reveal is CSS animation, deliberately: it runs on the compositor, so
  the title lands on time no matter how long the WebGL context takes to compile.
- Credits sit on a scrim over the footage — a portfolio whose credits can't be
  read is not a portfolio.
- Respects `prefers-reduced-motion`: the splice is disabled and every band
  renders in its resting state.
- Content is drawn from public records (IMDb, TMDB, the Television Academy,
  Wikipedia, Simon & Schuster, Goodreads). The case-file framing is a conceit;
  the dates, roles and episode counts are real. No photographs of any real
  person are used or synthesized, and no third-party characters appear in the
  artwork.

## Editing the site

All copy lives in `content/*.json`. Nothing is hardcoded in the markup.

| File | What it holds |
|---|---|
| `content/site.json` | Every word outside the log entries — cover, incident, gap, printed record, awards, journal headings |
| `content/entries.json` | The nine log entries and the missing-time marker |
| `content/links.json` | The Abraxas list at the foot of the page |
| `content/posts.json` | Journal posts (markdown bodies) |

### The editor

Open **`/brandon/admin/`** and sign in with a GitHub fine-grained personal
access token scoped to this repository with **Contents: Read and write**. The
token is stored only in that browser and is sent only to `api.github.com`.

Saving commits the JSON straight to `main`; GitHub Pages republishes in about a
minute. There is no database and no backend — the repository *is* the database.

The editor covers site copy, log entries, the Abraxas links (add a Substack
here), and the journal, with a live markdown preview for posts.

If the token ever leaks, revoke it on GitHub and generate a new one — that is
the whole of the incident response, because the token is the only credential.

### The journal

- `journal.html` — index of all posts
- `post.html?slug=…` — a single post
- The four most recent posts also surface on the main page.

## Not yet built

`docs/GATED-MEDIA-PLAN.md` — password-gated video and pitch decks. Deliberately
unbuilt: a real gate cannot be implemented on static hosting, and a fake one
would be worse than none. The document records the decision and the build order.
