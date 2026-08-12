# Gated media — plan for private videos and pitch decks

Status: **planned, not built.** This document is the decision record and the
build order. Nothing in it is live yet.

## The requirement

Brandon uploads videos and pitch decks. They are shown inside the site, styled
like the rest of it, and only people he has given access to can see them.

## The constraint that decides everything

The site is static, served by GitHub Pages. There is no server, so there is
nothing that can *check* a password before deciding whether to hand over a file.

That means the obvious implementation — a password screen in JavaScript that
reveals a `<video src="...">` when the password matches — **does not protect
anything**. The file already sits at a public URL. Anyone can:

- open dev tools and read the URL out of the page source,
- guess or scrape the path,
- find it through the repository itself, which is public.

For a sizzle reel this is a shrug. For an unreleased pitch deck going to
financiers, a leak is a real professional harm, and a password screen that
*implies* protection it does not provide is worse than no screen at all — it
invites Brandon to upload things he would otherwise be careful with.

**Decision (confirmed with Marcus): the gate must be genuine.** Files must not be
publicly fetchable, which means something with a server has to sit in front of
them.

## Recommended architecture

Two moving parts, each doing one job.

### 1. Video → a video host that issues signed playback URLs

Do not put video files in the repository. Repos are the wrong shape for video
(size limits, no adaptive bitrate, no analytics), and Pages will happily serve
them to anyone.

| Option | Gating mechanism | Notes |
|---|---|---|
| **Vimeo Pro** (recommended to start) | Private-to-domain embeds; the player refuses to play off `brandon-auman.com` | Cheapest path, no code, good player, per-video privacy. Domain-locking is solid against casual sharing but not against a determined re-host. |
| **Mux** | Signed playback tokens, expiring | Strongest. Each viewer gets a short-lived JWT-signed URL. Needs the token-signing step in part 2. |
| **Cloudflare Stream** | Signed URLs, expiring | Equivalent to Mux; pairs naturally if the rest moves to Cloudflare. |

### 2. Decks and the page itself → host-level access control

The pitch-deck PDFs and the gated pages need an authenticating layer.

| Option | How access works | Cost |
|---|---|---|
| **Cloudflare Access** in front of a Cloudflare Pages deploy (recommended) | Brandon adds emails or a shared PIN; visitors get a one-time code by email. The origin refuses unauthenticated requests entirely. | Free tier covers up to 50 users |
| **Netlify** password protection / Identity | Site-wide or per-path password, enforced at the edge | Paid tier for password protection |
| **A tiny serverless function** (Worker) validating a shared password, returning signed URLs | Full control, works alongside GitHub Pages | Free tier; most code to maintain |

### The consequence worth stating plainly

Genuine gating means **the gated part of the site cannot live on GitHub Pages.**
The public site can stay exactly where it is. The recommended split:

```
brandon-auman.com            → GitHub Pages (public site, unchanged)
private.brandon-auman.com    → Cloudflare Pages + Cloudflare Access (gated)
```

Moving the whole site to Cloudflare Pages is also reasonable and slightly
simpler — one host, one deploy, and Access applied to `/private/*` only. It
keeps the same repo and the same build (there is no build), and costs nothing
on the free tier. The only loss is the `github.io` URL, which a custom domain
replaces anyway.

## Build order

1. **Decide the host split** — Cloudflare Pages for everything is the
   recommendation; confirm before any code moves.
2. **Register the domain** and point it at the chosen host. Nothing below is
   worth doing against a `github.io` URL.
3. **Stand up Cloudflare Access** on the private path with Brandon plus one test
   address on the allow-list. Verify a logged-out browser gets a 403 on the raw
   asset URL, not just on the page. *This test is the whole point — if the raw
   URL serves the file, stop and fix it before going further.*
4. **Pick the video host** and upload one real asset. Confirm the embed refuses
   to play from an unauthorised origin.
5. **Add `content/private.json`** — same editing model as the rest of the site,
   listing each item: title, kind (`video` | `deck`), provider id, date,
   description, and who it is for.
6. **Build the private screening room** — a page in the site's visual language:
   the plate-and-caption treatment already used for the log entries works
   directly for a video wall.
7. **Extend the editor** with a Private tab. Uploads go to the video host's
   dashboard or a Worker-backed upload endpoint; the editor stores only ids and
   metadata, never the media itself.
8. **Add an access log** if Brandon wants to know who opened a deck and when —
   Cloudflare Access provides this without extra code, and it is genuinely
   useful when a deck is out with several buyers at once.

## What is deliberately excluded

- **Client-side password checks.** Covered above; they do not work.
- **Media files committed to the repository.** Public by definition, and git is
  a poor store for large binaries.
- **Obscure-URL-only sharing.** Fine for a sizzle reel Brandon does not mind
  leaking, and honest about what it is — but it is not the gate that was asked
  for, so it is not the plan.

## Rough effort

| Step | Effort |
|---|---|
| Host split + domain + Access | Half a day, mostly waiting on DNS |
| Video host setup + first upload | 1–2 hours |
| Screening room page + `private.json` | Half a day |
| Editor Private tab | Half a day |

Roughly two days of work, gated on one decision (the host) and one purchase
(the domain, plus a video plan if Vimeo/Mux is chosen).
