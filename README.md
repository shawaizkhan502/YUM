# YUM Bakers &amp; Sweets — Website

A premium bakery website built with **HTML5, CSS3 and vanilla JavaScript** only.
Development is intentionally section by section.

## Current stage

- ✅ **Brand intro** — a calm, single-scene welcome built like an invitation card:
  warm paper with soft rose-red accents, a fine frame, the logo as the centrepiece
  and one quiet line of copy.
  No scene cuts. Soft reveal, short hold, then a gentle fade into the page.
- ⏳ **Homepage** — next. `index.html` currently contains a deliberate, minimal
  reveal stage (header + brand line + holding note) that the real homepage will replace.

## Structure

```
Yum/
├── index.html                 — page, intro markup, temporary home stage
├── css/
│   └── style.css              — design tokens + intro + stage styles
├── js/
│   ├── intro-guard.js         — pre-paint navigation/reduced-motion guard
│   └── script.js              — reveal timing, skip, exit, focus handling
├── assets/
│   └── images/
│       └── yum-logo.png       — official YUM logo
├── MEMORY.md                  — project context for future sessions
└── README.md
```

## Run

Open `index.html` directly, or serve the folder with any static server, e.g.:

```
npx serve .
# or
python -m http.server
```

## Intro behaviour

- Single scene; no photo slideshow. Content fades in between ~0.1s and ~1.7s,
  holds briefly, then the overlay fades out over 0.7s (done by ~3.6s).
- Plays on every normal page load and every reload.
- Skipped when returning via the browser's Back/Forward button inside the same session
  (`sessionStorage` key `yum-intro-seen`) — and always for reduced motion.
- `Esc` finishes the intro immediately (no on-screen skip button).
- Hidden entirely when JavaScript is unavailable (`<noscript>`).
- The official logo is shown uncropped and undistorted (`object-fit: contain`).

## Design tokens

All colours, fonts, spacing and easing values are defined once in `:root`
inside `css/style.css`. Palette: `#C92550`, `#A7193D`, `#171717`, `#FFFFFF`,
`#F7F4F1`, `#D9B58C`. Type: Montserrat, Poppins, Lato, Playfair Display.
