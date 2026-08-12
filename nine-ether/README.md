# Nine Ether — Brandon Auman

A chrome orrery. Nine works set turning on their own orbits; click any body and
it opens into that show's record.

```bash
./serve.command          # or: python3 -m http.server 8901
```

Zero build step. Deployed by GitHub Pages at `/abraxussite/nine-ether/`.

## The design contract

| | |
|---|---|
| **Direction** | Nine Ether — the career as a working model of the heavens |
| **Palette** | void `#0B0A1A` · chrome `#E8ECF5`→`#9AA5C4` · pink `#FF9BE0` · cyan `#7CE7FF` · lavender `#C9A7FF` |
| **Type** | Archivo variable (giant grotesk, `wdth` animated) + Space Mono captions |
| **Layout** | Diagonal / rotated grid — everything off-axis, the orrery included |
| **Hero moment** | A sphere opens: the orb morphs continuously into its full record |

### The three techniques

1. **Magnetic cursor** — a custom cursor that opens and labels itself over
   interactive elements, and orbital bodies that lean toward the pointer, the
   inner ones hardest.
2. **Scroll choreography** — one scrubbed timeline drives the system's rotation,
   the camera descent through the plane, and the instrument rail.
3. **View Transitions** — the clicked dot and the panel's orb share a
   `view-transition-name`, so the browser tweens one into the other as a single
   continuous shape rather than a crossfade. Falls back to a plain open where
   the API is unavailable.

### The thing that makes the chrome work

`metalness: 1` with a *smooth gradient* environment renders as matte plastic —
a mirror with nothing to reflect looks like nothing. The environment is built
procedurally with a hard white horizon line, a hot bloom, and alternating
pastel bands, purely so the spheres have structure to slide across as they
turn. That single texture is the whole look.

## Content

`content/site.json`, `content/spheres.json` and `content/links.json` — same
editable-JSON model as the Abduction Log build. Nothing is hardcoded.

Dates, roles and episode counts are drawn from public records. No photographs of
any real person are used or synthesized, and no third-party characters appear.

## A note on the name

"Nine Ether" here refers to the **classical nine celestial spheres** of the
Ptolemaic and Hermetic orrery tradition. It is a section label in
`content/site.json` and can be changed in one field.
