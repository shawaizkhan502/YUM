# MEMORY — YUM Bakers & Sweets Website

> **Read this file first on every return visit.** It is the running context for this project.
> Update the Progress Log and Files sections at the end of every working session.
> Last updated: **2026-12-11**

---

## 1. Project

A professional, modern, minimalistic bakery website for **YUM Bakers & Sweets**
(Pakistan, established 1998 — official site: yumbakers.pk).

Built **section by section**. The user reviews each section and decides what comes next.
Never start a new section without explicit instruction. Never redesign a finished section.

- **Folder:** `C:\Users\T490s\OneDrive\Desktop\Projects\Yum`
- **Platform:** Windows (win32) · **Git repo:** No
- **Stack (strict):** HTML5, CSS3, vanilla JavaScript. No frameworks, no Tailwind/Bootstrap, no libraries.
- HTML / CSS / JS stay in separate files. Semantic HTML, accessible, responsive.

### Hard rules
- Don't change the colour or font scheme.
- Don't overwrite or redesign unrelated/completed sections.
- Preserve the intro when building the homepage.
- Use CSS variables, descriptive class names, clean commented code.
- Respect `prefers-reduced-motion`; keep the site usable without JavaScript.
- Explain which files were created/modified after each section.

---

## 2. Visual Identity (locked)

### Colours (CSS variables in `css/style.css` → `:root`)
| Token | Hex | Use |
|---|---|---|
| `--color-primary` | `#C92550` | Primary buttons, highlights, active states, branding |
| `--color-primary-deep` | `#A7193D` | Hover states, darker accents |
| `--color-charcoal` | `#171717` | Headings, body contrast |
| `--color-white` | `#FFFFFF` | Clean backgrounds, contrast |
| `--color-offwhite` | `#F7F4F1` | Warm section / intro backgrounds |
| `--color-beige` | `#D9B58C` | Subtle rules, decorative accents |

### Typography (Google Fonts)
- **Montserrat** — main headings
- **Poppins** — secondary headings / product names
- **Lato** — body, navigation, labels
- **Playfair Display** — elegant / editorial moments
- Logo is the official image, not a font.

### Motion language
Subtle, slow, premium: opacity, gentle translateY, soft fade-through.
`cubic-bezier(0.22, 1, 0.36, 1)` is the main ease. No bounce/glitch/flash.

---

## 3. Current Files

| File | Status | Purpose |
|---|---|---|
| `index.html` | ✅ Built | Intro markup + temporary homepage reveal stage |
| `css/style.css` | ✅ Built | Design tokens, reset, brand intro, responsive, reduced motion |
| `js/intro-guard.js` | ✅ Built | Pre-paint navigation / reduced-motion guard |
| `js/script.js` | ✅ Built | Reveal timing, skip, fade exit, focus/inert |
| `assets/images/yum-logo.png` | ✅ Added | Official YUM logo (470×299, transparent PNG) |
| `README.md` | ✅ Added | Project overview / run instructions |
| `MEMORY.md` | ✅ This file | Running context |

The four old intro photos and their credits file were deleted with the previous
cinematic intro. Only the logo image remains.

### IMPORTANT — logo source
No YUM logo file existed anywhere in the project or the user's folders when the intro
was built. The official logo was downloaded from the live YUM site
(`yumbakers.pk/wp-content/uploads/2024/03/Yum-r-logo-e1711018367787.png`) and saved as
`assets/images/yum-logo.png`.
**If the user supplies their own logo, replace that exact file** — the intro and header
both point to it. Keep its proportions (`object-fit: contain`; no distortion).

### IMPORTANT — homepage is a placeholder
`index.html` currently has a deliberately minimal `.home-stage` (header logo + an `<h1>`
brand line + a small holding note) **only so the intro has something to reveal**. It is NOT
the homepage design. The real homepage will replace `.home-stage` while keeping the intro intact.

---

## 4. Completed Work — Brand Intro

### Design concept
A single-scene **“baker’s invitation card”**, not a cinematic sequence. It is deliberately
quiet and classic so it feels at home for a 25–60 audience:

- Warm paper background: white-to-off-white radial glow over `--color-offwhite`,
  with a soft rose-red wash at the bottom.
- An oversized, very faint rose-tinted `YUM` watermark in Playfair Display as paper texture.
- Rose accents: warm red halo behind the logo, red gradient divider with a solid
  `--color-primary` diamond, deep-red italic headline line and small red note dots.
- A thin inset beige frame with four small corner ticks.
- Centred composition, top to bottom:
  1. `EST. 1998` eyebrow between two short beige rules.
  2. Official logo (contained, never cropped).
  3. A line–diamond–line divider.
  4. Headline: “A tradition of taste,” / *“made for every celebration.”*
  5. Small-caps note: `Bakers · Sweets · Fresh every day`.
- Motion is limited to a staggered fade + 10px rise, the frame drawing in, and an 8px
  upward drift of the content during the fade-out. No slideshow, no image scale, no
  scene cuts, no bounce.

### Timing
| Time | What happens |
|---|---|
| 0.0s | Overlay visible; frame lines begin to draw |
| 0.12–1.68s | Content reveals in sequence (delays 120 / 300 / 600 / 760 / 960ms) |
| 2.9s | Fade-out begins (`.intro.is-leaving`) |
| ~3.6s | Overlay removed, focus moves to `#home` |

Constants at the top of `js/script.js`: `HOLD_MS = 2900`, `EXIT_MS = 700`.
Reveal delays are CSS custom properties (`--delay`) in `css/style.css`; no inline styles.

### Behaviour
- **Skip:** `Esc` only (the on-screen skip button was removed at the user's request).
  It immediately fades the intro out.
- **Replay behaviour:** plays on every normal page load and every reload.
  It is skipped only when returning via the browser's Back/Forward button in the same
  session (key **`yum-intro-seen`**, set at intro start), or when reduced motion is on.
- **Reduced motion:** intro bypassed entirely (guard checks `prefers-reduced-motion`).
- **No JS:** `<noscript>` in `index.html` hides `#intro` and unlocks page scrolling.
- **Focus / a11y:** `role="dialog" aria-modal="true"`, intro receives focus on open,
  shell gets `inert` + `aria-hidden`, focus returns to `#home` after removal.
  `Esc` skips; there is no visible skip control.
- **Exit:** calm opacity fade (`.intro.is-leaving`), no curtain/slide.
- **No layout shift:** page scroll is locked via `html.intro-pending`; the overlay is
  `position: fixed`. `html` is painted off-white to avoid a right-edge strip.

### Files/notes for future edits
- Markup uses BEM-style `.intro__*` classes; the reveal primitive is `.intro-reveal`.
- Intro is hidden via `html.intro-skip #intro { display: none }` (pre-paint guard);
  JS removes the node once finished.
- Responsive: 640px phone query and a `max-height: 560px` landscape query.
- No intro photography remains; the composition is CSS-only apart from the logo.

### Verification done (in-app browser)
- Desktop 1000×700: all reveal elements reach opacity 1; no console errors.
- `Esc` removes the overlay, releases `inert`, unlocks scroll and focuses `#home`;
  `yum-intro-seen` is set.
- Narrow 323×844 and landscape 614×360 (iframe tests): no horizontal overflow,
  note stays on one line, logo stays proportional.
- Reload replays the intro; Back/Forward return and reduced motion are bypassed by the guard.
- Preview caveat: the in-app preview origin can change per reload, so `sessionStorage`
  does not always persist there. Works normally on real HTTP/file origins.

---

## 5. Section Progress

| # | Section | Status | Notes |
|---|---|---|---|
| 1 | Brand intro | ✅ Complete | Single-scene invitation-card design; awaiting user review |
| 2 | Homepage | ⏳ Next | Do not start until instructed |

---

## 6. Open Questions / Pending Inputs

- User review of the new intro (composition, copy, timing, logo sizing).
- Whether the user wants to supply their own logo file to replace `assets/images/yum-logo.png`.
- Homepage structure and first section brief (user decides order).

---

## 7. Progress Log

### 2026-12-11 — Session 1
- Received master brief; created `MEMORY.md`. No code.

### 2026-12-11 — Session 2 (intro)
- Searched the project/user folders; no homepage and no local logo existed.
- Downloaded the official logo from yumbakers.pk; selected two Unsplash photos;
  created 960/1920 WebP variants.
- Built `index.html`, `css/style.css`, `js/intro-guard.js`, `js/script.js`.
- Added temporary `.home-stage` as the reveal target (not the homepage design).
- Tested scenes, skip, session guard logic, focus/inert, responsive metrics at 390×844.
- Added `README.md` and intro image credits.

### 2026-12-11 — Session 3 (intro redesign)
- User rejected the cinematic intro; asked for a new, original, low-animation design.
- Replaced the 4-scene slideshow with a single “invitation card” scene: frame + corner
  ticks, faint YUM watermark, logo, diamond divider, Playfair headline, small-caps note.
- Removed all intro photography and credits; only the logo image remains.
- Rebuilt `css/style.css` from scratch (tokens, reset, base, intro, stage, responsive).
- Simplified `js/script.js` to a single reveal/hold/fade timeline; added intro focus.
- Retained replay-on-reload, Back/Forward + reduced-motion bypass, skip/Esc, inert shell,
  fixed overlay, and the temporary `.home-stage` reveal target.
- Verified desktop/narrow/landscape geometry, skip removal, scroll unlock, focus return,
  and zero console errors.

---

## 8. Change Log

- `2026-12-11` — Created cinematic intro (4 scenes, <5s), skip, sessionStorage, reduced-motion
  bypass, curtain reveal; added logo + intro photography; documented project.
- `2026-12-11` — Fix: intro replays on reload (skips only on Back/Forward); removed the
  15px scrollbar-gutter strip on the right and painted the root background.
- `2026-12-11` — Replaced the cinematic intro with a calm single-scene “invitation card”
  design; deleted old intro photos; rebuilt stylesheet; simplified intro JS; updated docs.
- `2026-12-11` — Added restrained rose-red accents to the intro (bottom glow, rosy
  watermark/halo, red divider diamond, deep-red italic line, red note dots).
- `2026-12-11` — Removed the on-screen “Skip intro” button; `Esc` still skips.
