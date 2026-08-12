# abraxussite

Two distinct sites live in this repository. They are deliberately *not* the same
design — one belongs to the company, one belongs to the man.

## Live

Served by GitHub Pages from `main`:

| | |
|---|---|
| **Brandon Auman** | <https://marcusg999.github.io/abraxussite/brandon/> |
| **Abraxas Productions** | <https://marcusg999.github.io/abraxussite/abraxas-llc/> |

The repository root redirects to Brandon's site. To make Abraxas the front door
instead, change the two `./brandon/` references in the root `index.html`.

`.nojekyll` is present so Pages publishes the tree verbatim rather than running
it through Jekyll — without it the root URL serves this README in a stock theme,
and Jekyll silently drops any path beginning with an underscore.

## `abraxas-llc/` — "The Grimoire"

**Earmarked for Abraxas Productions, Inc.** The company site.

The career as an illuminated codex: a fixed, lamp-lit reading table on the left
carrying a real 3D Abraxas seal, a vellum leaf that turns on the right. Vellum,
iron-gall ink, gold leaf and rust; Fraunces and Archivo variable; nine chapters
of credits set as manuscript.

```bash
cd abraxas-llc && ./serve.command
```

Full design contract and build notes: [`abraxas-llc/README.md`](abraxas-llc/README.md).

## `brandon/` — Brandon Auman

**The personal site.** A different animal entirely: science, sacred geometry,
mysticism, the occult, UAP and the cosmic unexplained.

```bash
cd brandon && ./serve.command
```

---

Both are zero-build — plain HTML, CSS and ES modules, servable from any static host.
