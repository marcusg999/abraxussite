# The Grimoire — Abraxas Productions, Inc.

The website for Abraxas Productions, Inc. (Brandon Auman, showrunner, writer and
executive producer). It's built as an illuminated codex: a fixed, lamp-lit
reading table on the left and a vellum leaf that turns on the right.

## Hosting

The site *is* this repository's root: there's no build step and no subfolder.

- **Netlify:** `netlify.toml` publishes `.` with no build command, so a
  site connected to this repo serves it as-is.
- **GitHub Pages:** it also serves from `main` / root, at
  <https://marcusg999.github.io/abraxussite/>.

The editor lives at **`/admin/`** on whichever address you use. It saves
straight to this repository, and both hosts redeploy on every save.

The earlier `brandon/` and `nine-ether/` sites were removed from `main` when the
Grimoire moved to the root. They're still in the git history, at commit
`1764507` and earlier.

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

## The logo

Brandon's mark is traced to vectors (`assets/logo/`), so it has no background and
stays sharp at any size. It appears in two places:

- **Opening page:** the full lockup at 125%, centred between the ornament above and
  the roles line below. Emblem and wordmark always stay side by side; on narrow
  screens the mark is as large as fits on one line. The oval ring is engraved round in one sweep,
  the Greek inscription is rubricated letter by letter, the figure inks in, and
  ABRAXAS / PRODUCTIONS is set one letter at a time. At rest a sheen passes over
  the gold, and on a desktop the seal leans toward the pointer.
- **Colophon:** a smaller impression with the same reveal.

To use the two name lines as plain type instead, untick **Logo** in the editor's
*Book copy*. Reduced-motion visitors see the mark at rest straight away.

## The passage

Behind the seal is a flight through deep space. Scrolling carries you forward:
stars stream past, and nebulae (rose, teal, amber) and two galaxies swell out of
the dark and slide by, with the Milky Way far off. A slow drift keeps it moving
at rest. Reduced-motion visitors get it still, moving only with the scroll. The
artwork is in `assets/cosmos/`, photographed on black and blended in, so it has
no edges. The nebulae run at 60% strength (`NEBULA_LEVEL` in `app.js`) so their colour
doesn't compete with the gold seal.
Only space shows behind the seal; the chapter pictures appear on the page itself.

## On phones

Below 1000 px wide, the reading table stays fixed behind the page and the vellum
is a translucent sheet (`--vellum-opacity`, 0.85), so the turning seal shows
through the text as you scroll. The seal starts in the top window and glides to
the centre as the leaf slides over it.

## Editing (no code)

Open **`admin/`** on the live site and sign in with email and password. It has two tabs:

- **Book copy:** the frontispiece, mission (incipit), printed works, honours and
  colophon. The *Selected Television* leaf is there too; it's hidden by default,
  per Brandon's notes, and the **Show** toggle brings it back.
- **Chapters & trailers:** one chapter per project, in order. Delete a chapter
  or untick **Published** to hide it. Each chapter has a plate (upload a new one
  or keep the current one) and a trailer.

**Trailers.** Set *Trailer → src* to a YouTube link, a Vimeo link (unlisted links
work too) or an uploaded video file (50 MB maximum). Until a trailer is set, the
plate shows *Trailer coming soon*. If *comingSoon* is blank too, the plate shows
no badge at all.

**First time only:** the editor asks for a GitHub fine-grained token for this
repository with *Contents: Read and write*, and for the first email and password.
The token is encrypted in `admin/vault.json` (PBKDF2-SHA256 600k → AES-256-GCM),
and emails are stored only as hashes. More logins can be added under **Logins**.
This vault is separate from every other site's.

**Forgotten password.** There's no email server, so a reset works one of three ways:

1. **Recovery code.** Each login gets a one-time code like
   `K7Q2M-9XAD4-…`, shown once when the login is made. On the sign-in page, choose
   *Forgot your password?* and enter email + code + new password. The code is used
   up and a new one is shown. You can make a fresh code any time under
   **Logins → My recovery code**.
2. **Another login.** Anyone signed in can use **Logins → Reset password** to
   set a temporary password for someone else.
3. **A new GitHub token.** This is the last resort, under *No recovery code?*. A fresh
   token starts the logins over, and every other login has to be added again.

## Structure

```
index.html        the reading table and an empty codex
app.js            renders the codex from content/, runs the Three.js scene
styles.css        the codex design system
content/
  site.json       book copy        ← edited by admin/
  slate.json      chapters         ← edited by admin/
lib/              trailer player, safe markdown
admin/            the editor and its encrypted vault
assets/
  frames/         chapter plates (WebP)
  logo/           Brandon's mark, vectorised: emblem.svg + wordmark.svg
  seal.webp       the turning 3D seal — albedo + bump map for the disc
  icon.png, og.jpg  browser icon and link-preview image, from the mark
  vellum.webp     the leaf texture
  fonts/          self-hosted Fraunces + Archivo variable subsets
  uploads/        files uploaded from the editor
vendor/           three.js, lenis
```

## Notes

- Page weight stays near 1 MB, including the plates, both variable fonts and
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
