# CLAUDE.md — OptiPhys Website

> **First-read this file for any new session.** All design decisions, file structure, and patterns are documented here so you can pick up where you left off.

---

## Project Overview

**OptiPhys** is a Business Automation Agency website. Built with **React 18 + Vite + Tailwind CSS**.

- **Theme**: Light **Gemstech-style** theme, copied from the sister project at `Desktop/Gemstech cluade/apps/web` (its `globals.css` + `components/site/*`) — warm paper background, frosted white glass panels, ink text, black pill buttons, amber accents (highlighter marker, eyebrow rules, badges), Archivo + IBM Plex Mono
- **Node**: ESM (`"type": "module"` in package.json)
- **Port**: Dev server runs on port 3000
- **Background**: Scroll-driven canvas 2D lead-pipeline animation (`ScrollPipelineCanvas`, no Three.js)
- **Dependencies**: `react`, `react-dom`, `react-icons` (WhatsApp icon only); icons elsewhere use Material Symbols via CDN
- **Hosting**: Cloudflare (Workers static assets) — `wrangler.jsonc` serves `./dist` with SPA fallback
- **Scope**: This repo is the **marketing website only**. `OPTIPHYS_SOFTWARE_REQUIREMENTS.md` and `OptiPhys_SaaS_SDD.docx` describe a separate, planned SaaS platform (customer portal + admin console) that is not implemented here

---

## File Structure

```
website/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx       # Sticky nav, mobile menu, scroll detection
│   │   │   └── Footer.jsx       # 4-col grid, smooth hash nav
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx       # Title, subtitle, CTAs
│   │   │   ├── ProblemSection.jsx    # 6 pain-point bento cards
│   │   │   ├── AutomateSection.jsx   # Premium single-service carousel with smooth transitions
│   │   │   ├── HowItWorksSection.jsx # 3-step process with connectors
│   │   │   ├── SolutionsSection.jsx  # 4 solution cards with metrics
│   │   │   ├── ContactSection.jsx    # LEGACY — unused, not imported anywhere (safe to delete)
│   │   │   └── ContactPage.jsx       # Full-page contact form (SPA route) → Google Sheets
│   │   ├── three/
│   │   │   └── ScrollPipelineCanvas.jsx  # Scroll-driven canvas lead-pipeline animation
│   │   ├── ui/
│   │   │   ├── Button.jsx       # primary / secondary / ghost + sizes sm/md/lg
│   │   │   ├── Card.jsx         # Glass-panel wrapper with hover border
│   │   │   ├── Icon.jsx         # Material Symbols Outlined wrapper
│   │   │   ├── Logo.jsx         # Ink logo mark + "OptiPhys" wordmark
│   │   │   ├── Eyebrow.jsx      # Uppercase label with amber rule (Gemstech)
│   │   │   ├── SectionHead.jsx  # Eyebrow + big title left, intro right (Gemstech)
│   │   │   └── WhatsAppButton.jsx  # Floating wa.me click-to-chat button
│   │   └── effects/
│   │       └── BackgroundEffects.jsx  # Light radial wash + blueprint grid + amber glow
│   ├── context/
│   │   └── ServiceContext.jsx   # Carousel activeIndex + navigation (goToNext/goToPrev)
│   ├── config/
│   │   ├── constants.js         # Design tokens + WhatsApp number/pre-filled message
│   │   ├── automations.js       # 7 automation categories + 3-step process
│   │   ├── solutions.js         # 4 industry solution cards + metrics
│   │   └── footer.js            # Nav links, legal
│   ├── hooks/
│   │   ├── useSmoothScroll.js   # scrollToId() utility
│   │   ├── useScrollReveal.js   # IntersectionObserver hook
│   │   ├── useScrollProgress.js # Scroll position + mouse + active section
│   │   └── RevealSection.jsx    # Scroll-fade-in wrapper component
│   ├── styles/
│   │   └── index.css            # Tailwind + .glass / .glass-strong / .glass-bar / .card-solid / .text-halo / .text-haze / .marker / .site-grid / .rule-line + animations
│   ├── App.jsx                  # Root — lazy-loads ScrollPipelineCanvas, renders all sections
│   └── main.jsx                 # React entry
├── tailwind.config.js           # Custom colors, fonts, spacing
├── postcss.config.js
├── vite.config.js
├── public/                      # favicon.svg, optiphys-mark-ink.png (used), optiphys-mark.png (white original), optiphys-logo.png, logo.jpg
├── index.html                   # HTML template with SEO meta tags + Google Fonts CDN
├── wrangler.jsonc               # Cloudflare deploy config (serves dist/, SPA fallback)
├── .env.example                 # VITE_GOOGLE_APPS_SCRIPT_URL template (copy to .env)
├── package.json
├── OPTIPHYS_SOFTWARE_REQUIREMENTS.md  # Spec for the future SaaS platform (not this site)
├── OptiPhys_SaaS_SDD.docx       # Design doc for the future SaaS platform
├── TODO.md                      # Task list
└── automation-background-upgrade.md, landing page.html.txt  # Historical design notes / original mockup
```

---

## Design Tokens

### Colors (Tailwind class names) — Gemstech light theme
Same values as Gemstech's `globals.css`. Defined in `tailwind.config.js`, mirrored in `src/config/constants.js` → `colors` (for inline SVG / `Icon color` values).

| Token | Hex | Use |
|-------|-----|-----|
| `bg-paper` | `#f6f5f2` | Page background (warm off-white) |
| `bg-surface` | `#ffffff` | Solid white |
| `text-ink` / `bg-ink` | `#17191e` | Primary text, icons, **dark pill buttons**, active carousel dot |
| `text-ink-2` | `#4a4f59` | Secondary text |
| `text-ink-3` | `#7c828d` | Muted text, footer headings, placeholders |
| `border-line` / `border-line-strong` | `#e2e0da` / `#cfccc4` | Borders (also `border-black/[0.06–0.1]`) |
| `bg-amber` | `#f5b301` | Accent: eyebrow rules, numbered badges, bullet dots, icon tiles, marker |
| `bg-amber-soft` | `#fdf3d0` | Soft amber fill |
| `text-danger` / `bg-danger-soft` | `#b42318` / `#fbe9e7` | Form errors |
| `brand` | `#b42318` | Signal red — focus outline only |

**Rules:** amber is never used for text (fails contrast on white) — only fills, rules and dots with ink on top. Emphasis in headings = `<span className="marker">…</span>` (amber highlighter). WhatsApp green (`#25D366`) is the only off-palette color.

### Typography
- **Archivo** (everything): `font-sans` (also aliased as `font-headline`/`font-body`/`font-label`). Headings are semibold with tight tracking, e.g. `text-3xl md:text-[2.75rem] font-semibold leading-[1.1] tracking-tight`; hero h1 `text-[2.75rem] sm:text-6xl lg:text-[4.5rem]`
- **IBM Plex Mono**: `font-mono` — numbers (metrics, phone, step badges, card indexes, carousel counter, "FLOW")
- **Sora 600** (logo wordmark only): `font-wordmark`
- All loaded from Google Fonts in `index.html`

### Spacing
- `px-margin-mobile` = 20px / `px-margin-desktop` = 48px
- `max-w-container-max` = 1152px; sections use `relative mx-auto max-w-6xl px-4 md:px-6` like Gemstech
- `gap-gutter` = 24px / `pt-stack-lg` = 32px

### Custom CSS Classes (in `index.css`)
Panels are deliberately **see-through** so the scroll animation shows behind the content. The blur is only there to soften the animation's small labels so they never compete with the text on top: don't push it back up to 18px+ or the background disappears, and don't go below ~6px or canvas text shows through sharp.
- `.glass` — 46% white + blur 7px + inset highlight + soft shadow: cards, chips, secondary buttons
- `.glass-strong` — 58% white + blur 9px: footer, carousel card, feature panels, forms, hero diagram
- `.glass-bar` — 66% white + blur 18px: the sticky header bars (landing + contact). Page text scrolls under these, so they keep the heavy blur
- `.card-solid` — 76% white, no blur, for the 3D flip cards (`backdrop-filter` breaks inside `preserve-3d`). Use `<Card solid>`
- `.text-halo` — paper-coloured text-shadow for text sitting **directly on the background** (hero text block, `SectionHead`); turned off inside buttons and glass
- `.text-haze` — edgeless paper haze (blurred `::before` rect) behind small loose paragraphs (hero subtitle, `SectionHead` intro) so moving dots never cross the words. Use it on any new body text that isn't inside a panel
- `.marker` — amber highlighter stroke under a phrase in a heading
- `.site-grid` — faint 56px blueprint grid with a radial fade mask
- `.rule-line` — 1px `rgba(23,25,30,0.08)` hairline
- `::selection` amber; `:focus-visible` 2px signal-red outline

**Nested glass gotcha:** a `backdrop-filter` element inside another one doesn't blur (e.g. a dropdown inside the glass header) — use solid `bg-white` there.

---

## Navigation

All links use `href="#section-id"` with `scrollToId()` for smooth scrolling. No react-router needed — single-page site.

| Link | ID | Section |
|------|----|---------|
| Header nav links | `#what-we-automate`, `#how-it-works`, `#solutions` | Section anchors |
| Header "Contact Us" button | routes to `ContactPage` | Separate page (SPA route) |
| "Explore Workflows" (Hero) | `#what-we-automate` | Automation section |
| Footer nav | same anchors | Same sections |

### Page Routing
`App.jsx` manages page state with `useState('landing' | 'contact')`. The `ContactPage` is a full-page component with its own header. No react-router — pure React state.

---

## Buttons

Pill buttons, same as Gemstech's `pill()` helper (`rounded-full`, lift `-translate-y-0.5` on hover):
- **Primary** — `bg-ink` white text + soft dark shadow
- **Secondary** — `.glass` ink text
- **Amber** — `bg-amber` ink text + amber shadow
- **Ghost** — text only

Sizes: `sm` (h-9) / `md` (h-11, default) / `lg` (h-12). Icons go inside as children, e.g. `Explore Workflows <Icon name="arrow_forward" size={18} />`.

All buttons use the `onClick` prop. No `<a>` tags for CTAs — use `<Button onClick={...}>` unless navigating to a new URL.

---

## Logo

**OptiPhys** uses an image logo with the wordmark "OptiPhys" rendered as text with a vertical cut through the "O". See `src/components/ui/Logo.jsx`.

**Image:** `public/optiphys-mark-ink.png` — the company mark recoloured to ink `#17191e` (generated from the white `optiphys-mark.png`, same alpha) so it shows on the light theme

**Props:**
- `size` (number, default 64) — logo mark size in px
- `cutColor` (string, default `#fbfbfa`) — colour of the cut line through the "O"; must match what is behind the logo (the white glass bars)
- `className` (string) — extra wrapper classes

**Vertical cut in "O":** A 2px vertical line spans the full height of the "O" in `cutColor` (matches the white glass header/footer), creating a clean split effect.

**Usage:**
```jsx
<Logo size={48} /> {/* Header + Contact page header (h-16 glass bar, max-w-4xl — narrower than the page) */}
<Logo size={52} /> {/* Footer */}
```

The favicon at `public/favicon.svg` is a static SVG snapshot for browser tab display.

---

## Background System — Scroll Pipeline Canvas

### ScrollPipelineCanvas.jsx (Layer 1: fixed, -z-10)
`src/components/three/ScrollPipelineCanvas.jsx` — a scroll-driven **canvas 2D** animation of the lead pipeline (no Three.js / WebGL / GSAP). Lazy-loaded in `App.jsx` on both the landing and contact pages. ~4.6 kB gzipped.

**Story (left → right, the camera pans with page scroll):**
| Stage | World x | Content |
|-------|---------|---------|
| 01 Social media inbound leads | 240 | LinkedIn, Meta, Instagram/Facebook, WhatsApp, X cards |
| 02 OptiPhys AI agent | 820 | Rotating rings + node matrix, "Segregated: N leads" counter |
| 03 Automated CRM sync | 1380 | 3 tiers (High-Intent / Mid-Market / Nurture) with live progress bars |
| 04 Profit & ROI engine | 1930 | Bar chart, running revenue total, floating `+$` tags |

40 lead particles travel the Bézier pipes, get re-tiered at the AI agent, and add revenue when they reach the profit engine. The stage in focus is full opacity; others dim to ~0.45.

**Smoothness rules (keep these if you edit it):**
- Scroll progress is read from `window.scrollY` **inside the rAF loop**: no scroll listener, no React state, no re-renders while scrolling. All mutable state lives in a local object in the effect.
- Camera easing is time-based: `smooth += (target - smooth) * (1 - exp(-5.3 * dt))`; particle/tag motion is multiplied by `dt * 60`, so speed is identical at 60/120/144 Hz. `dt` is clamped to 50 ms, so switching tabs doesn't cause a jump.
- DPR is capped at 2; layout arrays (`SOCIAL_NODES`, `CRM_NODES`, `SEG0/1/2`, `MATRIX`) are computed once at module load.
- Measured: ~0.6 ms draw per frame; full-page scroll held refresh rate (1 slow frame in 239).

**Theme:** the canvas is **transparent** (`clearRect`), so `BackgroundEffects` (paper wash, blueprint grid, amber glow) shows through. Neutrals use site tokens (ink / ink-2 / ink-3 / line / paper), fonts are Archivo + IBM Plex Mono. The original design's emerald (`#059669`) and gold (`#D97706`) accents are kept for the pipeline colour-coding.

**Readability:** canvas text is drawn in light greys (`TEXT_1/2/3` = `#80858e` / `#9a9ea6` / `#b0b4ba`), lighter than any page text, so it reads as decoration. Plus a paper gradient wash over the canvas (55% → 38% → 55%), an extra `bg-paper/40` on phones (`md:hidden`), and an `intro` wash drawn on the canvas (40% at `scrollY = 0`, fading out over the first 60% of a screen) so the hero headline reads first.

**Accessibility:** `aria-hidden="true"`, `pointer-events-none`; `prefers-reduced-motion` freezes rings, dashes and particles and makes the camera follow scroll without easing (listens for live changes).

### BackgroundEffects.jsx (Layer 0: -z-20, below the animation)
`src/components/effects/BackgroundEffects.jsx` — same backdrop as Gemstech's `HelmetBackground`: white → cool-grey radial wash, `.site-grid` blueprint grid, amber radial glow top-right.

---

## Accessibility

- **Skip link** — "Skip to main content" link appears on keyboard focus (top-left, ink pill)
- **Skip target** — `id="hero"` on the HeroSection for skip link destination
- **Main landmark** — `<main id="main-content" role="main">` wraps all content sections
- **`aria-hidden`** — ScrollPipelineCanvas and BackgroundEffects are hidden from screen readers
- **`prefers-reduced-motion`** — All animations (ScrollPipelineCanvas motion, carousel, Logo pulse if used) disable when the user has this preference set
- **Keyboard navigation** — All interactive elements (nav links, buttons, form inputs) are focusable and have visible focus states

---

## SEO / Meta Tags

All managed in `index.html`:
- `<title>`, `<meta name="description">`, `<meta name="robots">`
- Open Graph tags: `og:type`, `og:url`, `og:title`, `og:description`, `og:image`, `og:site_name`
- Twitter Card tags: `twitter:card`, `twitter:url`, `twitter:title`, `twitter:description`, `twitter:image`
- `theme-color` for mobile browser chrome

**Note:** Replace `/og-image.png` with a real Open Graph image (1200×630px recommended) before deploying.

---

## Scroll Tracking

**`useScrollProgress`** (in `src/hooks/useScrollProgress.js`) — Used by `RevealSection` for fade-in animations. Returns `{ activeSection, sectionProgress, totalProgress, mouse }`.

**ScrollPipelineCanvas internal tracker** — reads `scrollY / (scrollHeight - innerHeight)` inside its own `requestAnimationFrame` loop and eases toward it with time-based smoothing. Does not use the hook or any scroll listener, so scrolling never re-renders React.

---

## Service Carousel (AutomateSection)

`src/components/sections/AutomateSection.jsx` — Premium single-service carousel. Shows one large service card at a time with smooth left/right slide transitions.

**Architecture:**
- **`ServiceContext`** provides `{ activeIndex, total, goToNext, goToPrev }` — infinite loop via modular arithmetic.
- **State machine** — `phase: 'idle' | 'next' | 'prev'`. When the user clicks an arrow, `activeIndex` changes; the `useEffect` computes direction from `(activeIndex - outIndex + total) % total`, sets `phase`, then resets to `'idle'` after `TRANSITION_MS = 380`.
- **Two cards stacked** — `outgoing` and `active` cards are both rendered; their classes flip based on `phase`:
  - `card-slide-in-from-left` / `card-slide-in-from-right` — incoming card animates in via CSS keyframes
  - `card-slide-out-right` / `card-slide-out-left` — outgoing card animates out
  - `card-in-center` / `card-hidden` — settled states
- **CSS keyframes** (`slideInFromLeft`, `slideInFromRight`, `slideOutLeft`, `slideOutRight`) drive the GPU-accelerated `transform: translateX` + `opacity` transition. `will-change: transform, opacity` promotes each card to its own compositor layer for 60fps.
- **Layout rule** — The card lives in the same flex row as the chevron buttons (no counter below), so the buttons center against exactly the card height. The counter is rendered as a separate sibling block below the flex row.
- **Keyboard navigation** — ArrowLeft/ArrowRight step through services (ignored when typing in form fields or when modifier keys are held).
- **Touch swipe** — `touchstart`/`touchend` swipe gestures trigger `goToPrev`/`goToNext` on horizontal delta > 40px.

---

## Contact Form

### ContactPage (Full-page route)
`src/components/sections/ContactPage.jsx` — Replaces the old `ContactSection` (removed from landing). Two-column layout:
- **Left:** Company details (logo, email `contact.optiphys@gmail.com`, phone `+91 78423 63232`, location "Hyderabad, Telangana, India")
- **Right:** Validated form with fields: name, email, phone, company, service (dropdown of all 7 services)
- Submit: "Book a Service With Us" button → real `POST` to a **Google Apps Script** web app → success state with "Back to Home" and "Book Another Service" actions

### Form submission (Google Sheets)
- Endpoint comes from `import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL` (see `.env.example`; real value lives in `.env`, which is gitignored). Must also be set as a build-time env var wherever the site is built for Cloudflare.
- Apps Script must be deployed as a Web App with "Execute as: Me" and "Who has access: Anyone"; use the `/exec` URL.
- Sent as JSON `{ name, email, phone, company, service }` with `mode: 'no-cors'`. The response is opaque, so **any request that doesn't throw is treated as success** — a misconfigured script will still show the success screen.
- **Formula-injection guard:** values starting with `=`, `+`, `-`, `@` are prefixed with `'` before sending, so the Sheet stores them as text.
- On network error, an inline message tells the user to email `contact.optiphys@gmail.com` directly.

## WhatsApp Button

`src/components/ui/WhatsAppButton.jsx` — Fixed bottom-right green button (`z-[1030]`) rendered on both the landing and contact pages. Opens `https://wa.me/<whatsappNumber>?text=<whatsappMessage>` in a new tab; both values live in `src/config/constants.js`. Uses `FaWhatsapp` from `react-icons`.

### Form validation pattern
Validate in `handleSubmit`, clear errors on `handleChange`. Error messages render inline below each field with `text-error`.

---

## Animations

| Name | Usage |
|------|-------|
| `animate-fadeInUp` | Card entrance on scroll |
| `card-slide-in-from-left` / `card-slide-in-from-right` | Carousel incoming card (CSS keyframes, GPU-accelerated) |
| `card-slide-out-left` / `card-slide-out-right` | Carousel outgoing card (CSS keyframes, GPU-accelerated) |
| `.opacity-0 translate-y-8` → `.opacity-100 translate-y-0` | `RevealSection` wrapper |
| `transition-colors` | Hover states on nav, cards, buttons |
| `active:scale-95` | Button press feedback |

---

## Build & Run

```bash
npm install          # Install dependencies
npm run dev          # Dev server — http://localhost:3000
npm run build        # Production build → dist/
npm run preview      # Preview production build
```

**Bundle size** (measured 2026-12-05):
- Main bundle: ~191 kB (61 kB gzip)
- CSS: ~28 kB (6.3 kB gzip)
- **ScrollPipelineCanvas chunk (lazy): ~11.4 kB (4.6 kB gzip)**

### Deploy (Cloudflare)
`wrangler.jsonc` (project name `optiphys`) serves the built `./dist` folder as static assets with `not_found_handling: "single-page-application"`. Run `npm run build` first, with `VITE_GOOGLE_APPS_SCRIPT_URL` set, since Vite inlines it at build time.

---

## Common Patterns

### Adding a new section
1. Create `src/components/sections/NewSection.jsx`
2. Add data to `src/config/` if applicable
3. Import into `App.jsx` and wrap with `<RevealSection id="section-id">`
4. Add `id="section-id"` to the inner section element (so scroll detection finds it)
5. Add navigation link in `src/config/footer.js` → `navigation` array

### Adding a new icon
Use Material Symbols Outlined names: `<Icon name="bolt" size={24} color="#17191e" />` (icons are ink; use `colors.ink` from `constants.js`)

### Styling with Tailwind
- Use design-token classes (`bg-surface`, `text-on-surface`) instead of arbitrary hex
- `<Card>` gives a `.glass` rounded-3xl card; `<Card solid>` for flip cards
- Section headings: use `<SectionHead eyebrow title intro />` with a `marker` span in the title
- `.rule-line` creates hairline separator lines

### Form validation
Check `ContactPage.jsx` for the pattern — validate in `handleSubmit`, clear errors on `handleChange`.

---

## Project Status

| Phase | Status |
|-------|--------|
| Core landing page (Hero, Problem, Footer) | ✅ Done |
| What We Automate section (7 categories) | ✅ Done |
| How It Works section (3-step process) | ✅ Done |
| Solutions section (4 cards with metrics) | ✅ Done |
| Premium single-service carousel with smooth slide transitions | ✅ Done |
| Contact page (full-page form with 7-service dropdown) | ✅ Done |
| "Let's Talk" landing section removed (replaced by Contact page) | ✅ Done |
| Header right-aligned "Contact Us" button (single CTA) | ✅ Done |
| Hero CTA reduced to "Explore Workflows" only | ✅ Done |
| Smooth scroll navigation | ✅ Done |
| Mobile menu | ✅ Done |
| Scroll-reveal animations | ✅ Done |
| **Scroll-driven canvas lead-pipeline animation** (`ScrollPipelineCanvas`, replaced the SVG `CinematicAnimation`) | ✅ Done |
| Hero float intro + outro fade-in | ✅ Done |
| Accessibility (skip link, ARIA, reduced motion) | ✅ Done |
| SEO meta tags (Open Graph, Twitter Cards) | ✅ Done |
| Logo with company brand image + vertical-cut wordmark | ✅ Done |
| Social links removed from footer | ✅ Done |
| Contact form → Google Sheets via Apps Script | ✅ Done |
| Floating WhatsApp click-to-chat button | ✅ Done |
| Real phone number on Contact page (+91 78423 63232) | ✅ Done |
| Cloudflare deploy config (`wrangler.jsonc`) | ✅ Done |
| Gemstech-style light theme (glass panels, pill buttons, amber marker, Archivo) | ✅ Done |
| Hero slogan "Work smarter. / Let automation handle the rest." — centred, two lines, marker on line 2 | ✅ Done |
| Narrower header bar (max-w-4xl, normal h-16 height); hazard tape stripe removed | ✅ Done |
| CLAUDE.md documentation | ✅ Done |

### Legacy files removed
- ~~Three.js / React Three Fiber / Drei~~ — removed from dependencies
- ~~`src/components/three/Scene3D.jsx`~~ — deleted
- ~~`src/components/three/CinematicAnimation.jsx`~~ — deleted (replaced by `ScrollPipelineCanvas.jsx`)
- ~~`src/components/three/ecosystem/`~~ — deleted
- ~~`src/config/scene3d.js`~~ — deleted
- ~~Dead 3D geometry props~~ (`geometry`, `position`, `scale`, `glow`) removed from `automations.js`
- `src/components/sections/ContactSection.jsx` — **still in the repo but unused** (replaced by full-page `ContactPage.jsx`); can be deleted
- ~~"Book a Free Consultation" header button~~ — replaced by "Contact Us"
- ~~"Get Started Today" hero CTA~~ — removed; "Explore Workflows" only

### Possible next steps
- [ ] Replace `/og-image.png` with real Open Graph image
- [ ] Add testimonial section
- [ ] Add pricing / plans section
- [ ] Add case study / portfolio section
- [ ] Delete unused `ContactSection.jsx`
- [ ] Dark/light mode toggle