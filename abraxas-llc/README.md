# The Grimoire — Brandon Auman / Abraxas Productions, Inc.

A dynamic single-page site for the writer, showrunner and executive producer
Brandon Auman, built as an illuminated codex: a fixed, lamp-lit reading table
on the left, a vellum leaf that turns on the right.

## Run it

```bash
./serve.command          # or:
python3 -m http.server 8899
```

Then open <http://localhost:8899>. Zero build step — plain HTML, CSS and ES
modules, servable from any static host.

## The design contract

| | |
|---|---|
| **Direction** | The Grimoire — the career as a restricted manuscript |
| **Palette** | vellum `#EDE0C8` · iron-gall ink `#1F1810` · gold leaf `#C9922F` · rust `#A8391C` |
| **Type** | Fraunces variable (`opsz` / `wght` / `SOFT` / `WONK`) · Archivo variable (`wdth`) |
| **Layout** | Split screen — left pane fixed, right pane scrolls |
| **Hero moment** | The seal wakes: a struck gold rule, then the lamp comes up on a turning Abraxas seal |

### The three techniques, integrated

1. **Real WebGL** (Three.js r169) — the seal is genuine geometry: an engraved
   disc whose bump relief is driven by the seal texture, a metal rim, and three
   counter-rotating armillary rings, lit by a warm key and a rust ember inside a
   painted equirectangular environment. Metal without an environment renders
   black; that env map *is* the lamplight the gold reflects.
2. **Broken editorial grid** — nothing is centered. Chapter numerals and the
   given name hang off the leaf and over the dark table; glosses sit in the
   outer margin; folio marks close each leaf.
3. **Scroll choreography** — one scrubbed timeline drives the seal's rotation,
   the camera dolly, the lamp intensity, the armillary re-keying and the
   per-leaf staged reveals. Each chapter throws its own plate onto the wall
   behind the seal, feathered so it reads as projected rather than pasted.

## Structure

```
index.html      frontispiece, incipit, apocrypha, honours, colophon
app.js          the register (all credits), codex renderer, Three.js scene
styles.css      the codex design system
assets/
  frames/       nine generated chapter plates (WebP)
  seal.webp     the Abraxas seal — albedo + bump map for the 3D disc
  vellum.webp   the leaf texture
  fonts/        self-hosted Fraunces + Archivo variable subsets
vendor/         three.js, lenis
```

## Notes

- Total page weight ≈ 1.3 MB including all nine plates, both variable fonts and
  Three.js. The plates were originally 22 MB of PNG; that starved first paint
  badly enough to delay the opening sequence by several seconds.
- The opening curtain is pure CSS animation, deliberately: it runs on the
  compositor, so it lifts on schedule no matter how long the WebGL context takes
  to warm up.
- Respects `prefers-reduced-motion` — the curtain is skipped and every leaf
  renders in its resting state.
- Content is drawn from public records (IMDb, TMDB, the Television Academy,
  Wikipedia, Simon & Schuster, Goodreads). No photographs of any real person are
  used or synthesized, and no third-party characters appear in the artwork.
